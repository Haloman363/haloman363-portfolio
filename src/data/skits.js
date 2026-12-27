// Little scenes the Mii (m) and the Spartan (s) play when they're both free. They're already
// standing face to face; `beat(ms)` waits, and throws to end the scene if one is picked up.
export const SKITS = {
  async highFive({ m, s, beat }) {
    m.say('Up high!', 1300); m.act('highFive')
    await beat(700)
    s.act('highFive')
    await beat(900)
    m.act('cheer'); s.act('cheer'); s.say('Nice work, Marine.', 1800)
    await beat(1900)
  },
  async poke({ m, s, beat }) {
    m.act('swat'); m.say('Boop!', 1200)
    await beat(1400)
    m.act('swat'); m.say('Boop!', 1200)
    await beat(1000)
    s.act('crossArms'); s.say('Do you mind?', 2000)
    await beat(2100)
    m.act('shrug'); m.say('Not really!', 1600)
    await beat(1700)
  },
  async teabag({ m, s, beat }) {
    s.act('teabag')
    await beat(1100)
    m.act('shrug'); m.react('frustrated', 2400); m.say('Hey! Not cool!', 1800)
    await beat(1900)
    s.act('guard'); s.say('It is tradition.', 2000)
    await beat(2100)
  },
  async guard({ m, s, beat }) {
    s.act('guard', 5500); s.say('Stay behind me.', 1700)
    await beat(1800)
    m.act('lookAround'); m.say('From what?', 1500)
    await beat(1700)
    s.say('...The footer.', 1900)
    await beat(2000)
  },
  async workout({ m, s, beat }) {
    m.act('jack', 3600); m.say('Forty eight... forty nine...', 1900)
    await beat(2000)
    s.act('crossArms'); s.say('That was four.', 1900)
    await beat(2000)
  },
  async danceOff({ m, s, beat }) {
    m.act('dance'); m.say('Dance off!', 1500)
    await beat(1800)
    s.act('dance'); s.say('Watch and learn.', 1900)
    await beat(3200)
    m.act('clap'); m.say('Okay, you win.', 1700)
    await beat(1800)
  },
}
