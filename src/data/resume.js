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
    'and moved firewalls from pfSense to OPNsense and about 3,100 Windows workstations from KACE to NinjaOne. Automates with ' +
    'Ansible, PowerShell and Python, including nightly certificate deployment to about 125 servers, and builds AI tooling ' +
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
      'Led the replacement of a 14-server OpenVPN fleet with a self-hosted NetBird VPN (Duo SSO, group-based access; about 3,200 devices on the primary of 4 clusters); policy in Git with a daily drift check and ring patching.',
      'Moved about 11 sites (13 firewalls) from pfSense to OPNsense; added Duo MFA to admin logins and an Ansible sync.',
      'Moved about 3,100 Windows workstations from KACE to NinjaOne, including 120+ built or ported NinjaOne scripts, a 62-app self-service tray and NinjaKit, a USB laptop build kit.',
      'Automated certificate deployment to about 125 Linux and Windows servers with Ansible, Semaphore and Let\'s Encrypt.',
      'Rebuilt PagerDuty on-call and put 22 services on one escalation policy; run Zabbix monitoring for certificates, VPN health and firewalls.',
      'Built MCP servers and Claude Code skills giving AI agents read access to infrastructure.',
      'Led incident response for a 2026 OpenVPN certificate expiry and a company-wide DNS outage (fixed, monitoring added); renewed 2,726 OpenVPN client certificates with 0 failures.',
      'Retired WebTitan for self-hosted Technitium DNS (cutover December 2026).',
      'Moved the acquired RES company (71 users) into Google Workspace; ran a PCI cardholder-data sweep for the auditor; closed about 360 tickets and tasks in 2026.',
      'Administer 6,500 Google Workspace accounts serving about 5,200 users (about 198 million messages a month; Proofpoint filters about 7 million external), and maintain the team\'s admin console (Electron, TypeScript).',
      'Manage about 65 Ubiquiti access points across 6 sites.',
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
  { name: 'Associate Google Workspace Administrator Certification', issuer: 'Google', date: 'Dec 2026', url: 'https://www.credly.com/badges/2899b617-a0c1-4e3b-bb2f-991bc4612a1f' },
  { name: 'Configure Service Accounts and IAM Roles for Google Cloud Skill Badge', issuer: 'Google', date: 'Dec 2026', url: 'https://www.credly.com/badges/7c882c19-3f71-446a-a60e-6574d4f1ee6d' },
  { name: 'AI Fluency Framework & Foundations', issuer: 'Anthropic', date: 'Nov 2026', url: 'https://academy.claude.com/verify/beb8eac57b43aa6e29b8f38622ef79b3' },
  { name: 'Claude Platform 101', issuer: 'Anthropic', date: 'Nov 2026', url: 'https://academy.claude.com/verify/3317cd0126c3ff318f7fc14264572d98' },
  { name: 'Google Workspace Administrator Professional Certificate', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/specialization/MCJ418KZK476' },
  { name: 'Google Workspace Core Services', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/2TIJTTI6MXPA' },
  { name: 'Google Workspace User and Resource Management', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/QHL10K62YHJ6' },
  { name: 'Google Workspace Data Governance', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/77YYWJSGMBSN' },
  { name: 'Google Workspace Security', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/U73MVBZ9E2GV' },
  { name: 'Google Workspace Troubleshooting', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/YLMD9NC6WCNZ' },
  { name: 'Google AI Professional Certificate', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/specialization/UFNA50KDJHNN' },
  { name: 'AI Fundamentals', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/2PTXTC7BXPO9' },
  { name: 'AI for App Building', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/J9CPS6WOZ1J5' },
  { name: 'AI for App Deployment', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/TQHPQ4I1Q7O4' },
  { name: 'AI for Brainstorming and Planning', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/4HEGYOOUDK4W' },
  { name: 'AI for Content Creation', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/031Z27V43KDR' },
  { name: 'AI for Data Analysis', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/8AFPQEFN6U5I' },
  { name: 'AI for Research and Insights', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/S18OTEHI14YP' },
  { name: 'AI for Writing and Communicating', issuer: 'Google', date: 'Oct 2026', url: 'https://www.coursera.org/account/accomplishments/verify/HFU3NVDUPCY9' },
  { name: 'Claude Academy: Model Context Protocol: Advanced topics', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://academy.claude.com/verify/4c033c598deaeab95b901193d93073c7' },
  { name: 'Claude Code 101', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://academy.claude.com/verify/938f18fddd221fa39287c28403ef4214' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://academy.claude.com/verify/8579780eb1a755eebf242460e266268d' },
  { name: 'Introduction to Model Context Protocol', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://academy.claude.com/verify/12ea278d90874dc179152ab4a7d1e5ff' },
  { name: 'Introduction to Claude Cowork', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://academy.claude.com/verify/639d8c4657178b7a8b6bde075eca3327' },
  { name: 'Claude 101', issuer: 'Anthropic', date: 'Oct 2026', url: 'https://academy.claude.com/verify/d24bf0253d1c1e82160d6941bd9363c4' },
  { name: 'Introduction to Subagents', issuer: 'Anthropic', date: 'Mar 2026', url: 'https://verify.skilljar.com/c/aayzh4z7xu6n' },
  { name: 'Introduction to Agent Skills', issuer: 'Anthropic', date: 'Mar 2026', url: 'https://verify.skilljar.com/c/toq3p9dkgmso' },
  { name: 'TestOut Network Pro', issuer: 'TestOut Corporation', date: 'Apr 2020' },
  { name: 'TestOut Client Pro', issuer: 'TestOut Corporation', date: 'Jul 2019' },
]

export const INTERESTS = [
  { title: 'Homelab / Self-Hosting', items: ['Proxmox', 'pfSense', 'TrueNAS', 'Plex', 'Nextcloud', 'VPN', 'Ansible', 'LXC', 'Ubiquiti', 'TP-Link Omada', 'OPNsense'] },
  { title: 'Gaming', items: ['LAN Parties', 'PC Building', 'Game Server Hosting', 'VR', 'Streaming', 'Local Tournaments'] },
  { title: 'Maker Hobbies', items: ['3D Printing', 'Soldering', 'Home Projects', '3D Modeling', 'Cosplay', 'Programming', 'Custom Keyboards'] },
]
