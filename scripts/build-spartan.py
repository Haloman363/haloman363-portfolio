#!/usr/bin/env python3
"""Merge a spartan-bundle.json (Halo Archive armor pieces) into one small rigged .glb.

  python3 -I scripts/build-spartan.py <bundle.json> public/wii/models/spartan.glb [primary] [secondary] [visor]

Colours are hex armour colours (e.g. '#7a1f1f'), baked into the textures through the pieces'
colour masks (red = primary, green = secondary). Needs ImageMagick. The meshes
are Halo assets, see the disclaimer in README.md; the source bundle stays out of git.
Afterwards compress the result (1.1 MB -> 360 KB) with the gltf-transform command in README.md.
"""
import base64, json, re, struct, subprocess, sys, tempfile
from pathlib import Path

CLIPS = {'unarmed': 'idle', 'armscrossed': 'crossArms', 'guard2': 'guard',
         'crouch': 'crouch', 'cheer': 'cheer'}  # theirs: ours
TEX = 512
ROOT = '/armor/v3/'
PIECES = ['techsuit-gen1', 'chest-base', 'chest-hayabusa', 'helmet-hayabusa', 'shoulder-hayabusa-l',
          'shoulder-hayabusa-r', 'arms-base', 'legs-mark-vi', 'back-accessory-katana']
SKIP = {'aw_mc_emblem', 'aw_mp_personal_decals'}  # untextured decal quads

src, out, *colours = sys.argv[1:]
primary, secondary, visor = (colours + ['#ffffff', '#ffffff', '#ffffff'][len(colours):])
for c in (primary, secondary, visor):
    assert re.fullmatch(r'#[0-9a-fA-F]{6}', c), f'bad colour {c}'
files = {k: base64.b64decode(v.split(',', 1)[1]) for k, v in json.load(open(src)).items()}
manifest = json.loads(files[ROOT + 'manifest.json'])['materials']

blob, views, accessors = bytearray(), [], []


def add_view(data):
    blob.extend(b'\0' * (-len(blob) % 4))
    views.append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': len(data)})
    blob.extend(data)
    return len(views) - 1


SIZE = {5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4}
WIDTH = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def raw(g, binary, i):
    a = g['accessors'][i]
    v = g['bufferViews'][a['bufferView']]
    assert 'sparse' not in a and 'byteStride' not in v
    n = SIZE[a['componentType']] * WIDTH[a['type']]
    at = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    return a, binary[at:at + n * a['count']], n


def copy(g, binary, i, first_only=False):
    a, data, n = raw(g, binary, i)
    a = {k: v for k, v in a.items() if k != 'byteOffset'}
    if first_only:
        data, a['count'] = data[:n], 1
        if 'min' in a: a['max'] = a['min']
    a['bufferView'] = add_view(data)
    accessors.append(a)
    return len(accessors) - 1


def bake(tex, mat):
    """Texture `tex` with the armour colours multiplied in where its mask says so -> PNG/JPEG bytes."""
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        (d / 'base.webp').write_bytes(files[ROOT + 'pieces/' + tex])
        cmd = ['magick', f'{d}/base.webp', '-alpha', 'off', '-resize', f'{TEX}x{TEX}!']
        if mat.get('visor'):
            cmd += ['(', '+clone', '-fill', visor, '-colorize', '100', ')', '-compose', 'multiply', '-composite']
        elif mat.get('cc'):
            (d / 'cc.webp').write_bytes(files[ROOT + 'tex/' + mat['cc']])
            for chan, colour in (('R', primary), ('G', secondary)):
                cmd += ['(', '-clone', '0', '(', '+clone', '-fill', colour, '-colorize', '100', ')', '-compose', 'multiply', '-composite', ')',
                        '(', f'{d}/cc.webp', '-alpha', 'off', '-resize', f'{TEX}x{TEX}!', '-channel', chan, '-separate', '+channel', ')',
                        '-compose', 'over', '-composite']
        subprocess.run(cmd + ['-quality', '88', f'{d}/out.jpg'], check=True)
        return (d / 'out.jpg').read_bytes()


nodes = skin = None
materials, textures, images, by_name, meshes = [], [], [], {}, []
for piece in PIECES:
    g = json.loads(files[f'{ROOT}pieces/{piece}.gltf'])
    binary = files[f'{ROOT}pieces/{piece}.bin']
    if nodes is None:
        nodes = g['nodes'][:51]
        s = g['skins'][0]
        skin = {'joints': s['joints'], 'inverseBindMatrices': copy(g, binary, s['inverseBindMatrices'])}
    assert [n['name'] for n in g['nodes'][:51]] == [n['name'] for n in nodes], piece
    assert g['skins'][0]['joints'] == skin['joints'], piece
    prims = []
    for p in g['meshes'][0]['primitives']:
        m = g['materials'][p['material']]
        name = m['name']
        if name in SKIP: continue
        if name not in by_name:
            pbr = {'metallicFactor': 0, 'roughnessFactor': 0.55}
            new = {'name': name, 'doubleSided': True, 'pbrMetallicRoughness': pbr}
            t = m['pbrMetallicRoughness'].get('baseColorTexture')
            if t:
                tex = g['textures'][t['index']]
                img = g['images'][tex['extensions']['EXT_texture_webp']['source']]['uri']
                images.append({'mimeType': 'image/jpeg', 'bufferView': add_view(bake(img, manifest.get(name, {})))})
                textures.append({'source': len(images) - 1, 'sampler': 0})
                pbr['baseColorTexture'] = {'index': len(textures) - 1}
            else:  # aw_lights
                pbr['baseColorFactor'] = [0.7, 0.95, 1, 1]
                new['emissiveFactor'] = [0.4, 0.7, 0.8]
            by_name[name] = len(materials)
            materials.append(new)
        prims.append({'attributes': {k: copy(g, binary, i) for k, i in p['attributes'].items()},
                      'indices': copy(g, binary, p['indices']), 'material': by_name[name]})
    meshes.append({'name': piece, 'primitives': prims})

# The clips we play; channels that never change keep a single key.
glb = files[ROOT + 'anims.glb']
n = struct.unpack('<I', glb[12:16])[0]
g, binary = json.loads(glb[20:20 + n]), glb[28 + n:]
bone = {x['name']: i for i, x in enumerate(nodes)}
animations = []
for theirs, ours in CLIPS.items():
    clip = next(a for a in g['animations'] if a['name'] == theirs)
    samplers, channels, cache = [], [], {}
    for c in clip['channels']:
        name, path = g['nodes'][c['target']['node']].get('name'), c['target']['path']
        if name not in bone or path == 'scale': continue
        s = clip['samplers'][c['sampler']]
        _, data, w = raw(g, binary, s['output'])
        still = all(abs(a - b) < 1e-4 for i in range(0, len(data), w)
                    for a, b in zip(struct.unpack(f'<{w // 4}f', data[i:i + w]), struct.unpack(f'<{w // 4}f', data[:w])))
        key = (s['input'], still)
        if key not in cache: cache[key] = copy(g, binary, s['input'], still)
        samplers.append({'input': cache[key], 'output': copy(g, binary, s['output'], still), 'interpolation': s.get('interpolation', 'LINEAR')})
        channels.append({'sampler': len(samplers) - 1, 'target': {'node': bone[name], 'path': path}})
    animations.append({'name': ours, 'samplers': samplers, 'channels': channels})

first = len(nodes)
nodes += [{'name': m['name'], 'mesh': i, 'skin': 0} for i, m in enumerate(meshes)]
nodes.append({'name': 'spartan', 'children': [bone['pelvis'], *range(first, first + len(meshes))]})
blob.extend(b'\0' * (-len(blob) % 4))
doc = json.dumps({
    'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': [len(nodes) - 1]}], 'nodes': nodes, 'skins': [skin],
    'meshes': meshes, 'materials': materials, 'textures': textures, 'images': images,
    'samplers': [{'wrapS': 10497, 'wrapT': 10497, 'magFilter': 9729, 'minFilter': 9987}],
    'animations': animations,
    'accessors': accessors, 'bufferViews': views, 'buffers': [{'byteLength': len(blob)}],
}, separators=(',', ':')).encode()
doc += b' ' * (-len(doc) % 4)
Path(out).write_bytes(struct.pack('<4sII', b'glTF', 2, 28 + len(doc) + len(blob)) + struct.pack('<I4s', len(doc), b'JSON') + doc
                      + struct.pack('<I4s', len(blob), b'BIN\0') + bytes(blob))
print(f'{out}: {Path(out).stat().st_size // 1024} KB, {len(meshes)} pieces, {len(animations)} clips')
