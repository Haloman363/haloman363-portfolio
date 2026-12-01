// Single source of truth for the Resume channel and the downloadable PDF.
// After editing, regenerate the PDF with `npm run resume:pdf` and commit both.
// Certifications: mirror https://www.linkedin.com/in/jaymes-bunce/details/certifications/
// (newest first). `url` is the credential verification link, when there is one.

export const PROFILE = {
  name: 'Jaymes Bunce',
  headline: 'Systems Administrator | Ansible, Linux, Windows, Networking, AI',
  location: 'Logan, UT',
  linkedin: 'https://www.linkedin.com/in/jaymes-bunce',
  site: 'https://www.jaymesbunce.com',
  summary:
    'Systems administrator with 6+ years at Conservice. In 2026 led the move from OpenVPN to a self-hosted NetBird VPN, ' +
    'and moved firewalls from pfSense to OPNsense and about 2,900 workstations from KACE to NinjaOne. Automates with ' +
    'Ansible, PowerShell and Python, including nightly certificate deployment to about 120 servers, and builds AI tooling ' +
    'for operations.',
}

export const EDUCATION = [
  { school: 'Brigham Young University - Idaho', degree: 'B.S. in Computer Information Technology', date: 'Graduated 2021' },
]

export const EXPERIENCE = [
  {
    company: 'Conservice', location: 'Logan, Utah', role: 'System Administrator II',
    dates: 'June 2022 - Present',
    bullets: [
      'Led the replacement of a 14-server OpenVPN fleet with a self-hosted NetBird VPN (Duo SSO, group-based access); policy in Git with a daily drift check and ring patching.',
      'Moved site firewalls from pfSense to OPNsense; added Duo MFA to admin logins and an Ansible sync.',
      'Moved about 2,900 workstations from KACE to NinjaOne, including 50+ ported scripts, a 62-app self-service tray and NinjaKit, a USB laptop build kit.',
      'Automated certificate deployment to about 120 Linux and Windows servers with Ansible, Semaphore and Let\'s Encrypt.',
      'Rebuilt PagerDuty on-call and moved 21 services onto one escalation policy; run Zabbix monitoring for certificates, VPN health and firewalls.',
      'Built MCP servers and Claude Code skills that give AI agents read access to infrastructure.',
      'Administer Google Workspace for 6,400+ accounts, with Proofpoint filtering about 198 million inbound messages a month, and maintain the team\'s admin console (Electron, TypeScript).',
      'Manage 30+ Ubiquiti access points across 4 buildings.',
    ],
  },
  {
    company: 'Conservice', location: 'Logan, Utah', role: 'IT Help Desk',
    dates: 'January 2022 - June 2022',
    bullets: [
      'Provided Tier 1-2 support for about 5,000 employees on Windows, macOS and Google Workspace, resolving issues within 1 hour.',
      'Built a Wiki.js knowledge base for the help desk team.',
      'Wrote a PowerShell toolkit of common fixes that grew into the team\'s admin console.',
    ],
  },
  {
    company: 'Conservice', location: 'Logan, Utah', role: 'Electronic Data Exchange: Processor, Manager, Setup Specialist',
    dates: 'January 2020 - January 2022',
    bullets: [
      'Processed and set up electronic utility data for about 170 clients, adding 150-200 properties a month.',
      'Covered other specialists\' portfolios during absences and trained my replacement before moving to IT.',
    ],
  },
]

export const SKILLS = [
  { group: 'Systems', items: ['Linux (Ubuntu, Debian)', 'Windows Server', 'Active Directory', 'Proxmox', 'VMware vSphere', 'Docker'] },
  { group: 'Networking', items: ['OPNsense', 'pfSense', 'NetBird', 'WireGuard', 'OpenVPN', 'IPsec', 'DNS', 'DHCP (Kea)', 'VLANs', 'Ubiquiti', 'UniFi'] },
  { group: 'Automation', items: ['Ansible (Semaphore)', 'PowerShell', 'Python', 'Bash', 'Git', 'Let\'s Encrypt (certbot)'] },
  { group: 'Endpoint', items: ['NinjaOne', 'KACE', 'Jamf', 'WinPE and DISM imaging', 'PDQ Deploy'] },
  { group: 'Identity and email', items: ['Google Workspace (GAM, Vault)', 'Microsoft 365', 'Entra ID', 'Microsoft Graph', 'Duo SSO and MFA', 'Proofpoint'] },
  { group: 'Monitoring', items: ['Zabbix', 'Uptime Kuma', 'PagerDuty', 'Graylog', 'Grafana', 'Prometheus'] },
  { group: 'Development and AI', items: ['TypeScript', 'Electron', 'Claude Code', 'MCP servers'] },
]

export const CERTIFICATIONS = [
  { name: 'Google Workspace Administrator Professional Certificate', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Google Workspace Core Services', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Google Workspace User and Resource Management', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Google Workspace Data Governance', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Google Workspace Security', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Google Workspace Troubleshooting', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Google AI Professional Certificate', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI Fundamentals', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for App Building', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for App Deployment', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for Brainstorming and Planning', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for Content Creation', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for Data Analysis', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for Research and Insights', issuer: 'Google', date: 'Oct 2026' },
  { name: 'AI for Writing and Communicating', issuer: 'Google', date: 'Oct 2026' },
  { name: 'Claude Academy: Model Context Protocol: Advanced topics', issuer: 'Anthropic', date: 'Oct 2026' },
  { name: 'Claude Code 101', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://verify.skilljar.com/c/do4dkpwjbmpd' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://verify.skilljar.com/c/5sbap7ksu58n' },
  { name: 'Introduction to Model Context Protocol', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://verify.skilljar.com/c/7xtej59i384j' },
  { name: 'Introduction to Claude Cowork', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://verify.skilljar.com/c/eyag8zq6gquv' },
  { name: 'Claude 101', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://verify.skilljar.com/c/pdnukygkecin' },
  { name: 'Claude Platform 101', issuer: 'Anthropic', date: 'Sep 2026', url: 'https://verify.skilljar.com/c/qiqc89rgfg8x' },
  { name: 'Introduction to Subagents', issuer: 'Anthropic', date: 'Mar 2026', url: 'https://verify.skilljar.com/c/aayzh4z7xu6n' },
  { name: 'AI Fluency Framework & Foundations', issuer: 'Anthropic', date: 'Mar 2026', url: 'https://verify.skilljar.com/c/xaxixvbnqhhx' },
  { name: 'Introduction to Agent Skills', issuer: 'Anthropic', date: 'Mar 2026', url: 'https://verify.skilljar.com/c/toq3p9dkgmso' },
  { name: 'TestOut Network Pro', issuer: 'TestOut Corporation', date: 'Apr 2020' },
  { name: 'TestOut Client Pro', issuer: 'TestOut Corporation', date: 'Jul 2019' },
]

export const INTERESTS = [
  { title: 'Homelab / Self-Hosting', items: ['Proxmox', 'pfSense', 'TrueNAS', 'Plex', 'Nextcloud', 'VPN', 'Ansible', 'LXC', 'Ubiquiti', 'TP-Link Omada', 'OPNsense'] },
  { title: 'Gaming', items: ['LAN Parties', 'PC Building', 'Game Server Hosting', 'VR', 'Streaming', 'Local Tournaments'] },
  { title: 'Maker Hobbies', items: ['3D Printing', 'Soldering', 'Home Projects', '3D Modeling', 'Cosplay', 'Programming', 'Custom Keyboards'] },
]
