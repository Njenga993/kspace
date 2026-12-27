// All the text for the main design. Client projects come from ../street/data.js,
// so every design in this folder shares one list.
import { contact, shops } from '../street/data.js'
import table from '../pro/img/uwanja-table.webp'

export { contact }

export const projects = [
  {
    id: 'uwanjaos', name: 'UwanjaOS', line: 'Football leagues, run properly', image: table, status: 'In development',
    summary: 'One platform where Kenyan leagues, clubs, referees and fans share the same record of every match.',
    problem: 'Leagues, clubs and referees often keep separate records, so fixtures, results and player registrations can disagree.',
    built: ['Fixtures, results and tables for leagues, cups and group stages', 'Club and player registration that catches duplicates', 'Match reports with goals, cards and line-ups', 'Entry fees paid by M-Pesa'],
    tools: ['Django', 'React', 'PostgreSQL'], code: 'https://github.com/Njenga993/uwanjaos', note: 'The screenshot shows test data.',
  },
  ...shops,
]

export const nav = [['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'], ['contact', 'Contact']]

// The three menus in the navbar. `tint` is the colour of the moving card (red, green, blue, from 0 to 1).
// `open` shows that project's story; `href` is a normal link.
export const menus = [
  { id: 'projects', name: 'Projects', tint: [1, 0.4, 0.08], more: ['See all projects', '#projects'],
    items: [
      { icon: 'till', name: 'SellSync POS', text: 'Sales and stock for shops.', open: 'sellsync' },
      { icon: 'leaf', name: 'Nyakazi Organics', text: 'A shop that sells on WhatsApp.', open: 'nyakazi' },
      { icon: 'bed', name: 'Seeds Village', text: 'Farm stays, booked on WhatsApp.', open: 'village' },
      { icon: 'people', name: 'Seed Savers Network', text: 'A home for farmers and donors.', open: 'seedsavers' },
    ],
    card: { icon: 'ball', name: 'UwanjaOS', text: 'Football leagues, run properly. In development now.', open: 'uwanjaos' } },
  { id: 'about', name: 'About', tint: [0.3, 0.46, 1], more: ['More about me', '#about'],
    items: [
      { icon: 'page', name: 'Résumé', text: 'Work history, skills and projects.', href: contact.resume, out: true },
      { icon: 'code', name: 'GitHub', text: 'Read the code itself.', href: contact.github, out: true },
      { icon: 'people', name: 'LinkedIn', text: 'Work history and contacts.', href: contact.linkedin, out: true },
      { icon: 'chat', name: 'X', text: 'Short posts and updates.', href: contact.x, out: true },
    ],
    card: { icon: 'person', name: 'Kelvin Kamau', text: 'Full-stack developer, based in Nairobi.', href: '#about' } },
  { id: 'contact', name: 'Contact', tint: [0.12, 0.76, 0.46], more: ['Write me a message', '#contact'],
    items: [
      ...contact.phones.map(phone => ({ icon: 'phone', name: phone.show, phone })),
      { icon: 'mail', name: 'Email', text: contact.email, href: `mailto:${contact.email}` },
      { icon: 'people', name: 'LinkedIn', text: 'Message me there.', href: contact.linkedin, out: true },
    ],
    card: { icon: 'tick', name: 'Tick, and it’s written', text: 'Answer three quick questions and your message writes itself.', href: '#contact' } },
]

// Level sets the ring: 3 is closest to the centre
export const skills = [
  { name: 'Front end', text: 'Interfaces that stay fast and clear on any phone.', items: [['Vue.js', 3], ['JavaScript', 3], ['HTML', 3], ['CSS', 3], ['React', 2], ['Next.js', 2], ['TypeScript', 2], ['Tailwind CSS', 2]] },
  { name: 'Back end', text: 'The logic, accounts and payments behind the screen.', items: [['Laravel', 3], ['Django', 2], ['Python', 2], ['Node.js', 2], ['Express', 1]] },
  { name: 'Data', text: 'Storage that keeps every sale and record in order.', items: [['PostgreSQL', 3], ['MySQL', 2], ['SQLite', 2], ['MongoDB', 1]] },
  { name: 'Design', text: 'Layouts, branding and graphics, from sketch to screen.', items: [['Figma', 3], ['Canva', 2], ['Photoshop', 1], ['Illustrator', 1]] },
  { name: 'Delivery', text: 'Getting it live and keeping it running.', items: [['Git', 3], ['Docker', 1], ['AWS', 1]] },
]

export const jobs = [
  { role: 'Independent developer', place: 'Kspace', when: '2026 to now', text: 'I build and redesign websites for clients, give companies remote support job by job, and build UwanjaOS, my own platform for football leagues.', did: ['Redesigned seven client websites and put them live', 'Set up automatic deployment, so a push to GitHub updates the live site', 'Built UwanjaOS with more than 500 automated tests behind it'], tools: 'React, TypeScript, Django, PostgreSQL, GitHub Actions' },
  { role: 'Business development and customer success', place: 'Kagoo Inc.', when: '2026, three months', text: 'I took a business software platform to companies in Kenya, and looked after the ones that came on board.', did: ['Won the company’s first paying customer in Kenya, a pharmacy', 'Ran demos, and trained new teams to use the platform', 'Opened talks with Kenyan software firms as partners'], tools: 'Sales demos, onboarding, training, weekly reporting' },
  { role: 'Developer and digital manager', place: 'Nyakazi Organics', when: '2024 to early 2026', text: 'I ran everything digital for an organic food company: its online shop, its branding and the point-of-sale system the team sold with.', did: ['Built a POS system that cut checkout time by 40%', 'Brought the site’s Lighthouse performance score above 95', 'Tripled social media engagement with one consistent brand'], tools: 'React, TypeScript, Django, PostgreSQL, Figma' },
  { role: 'Full stack developer', place: 'Desiderata Consultancy and Techlungs Technology', when: '2023 to 2024', text: 'I built dashboards, APIs and marketing sites for the clients of both firms, and learned to keep a codebase tidy.', did: ['Worked on more than 15 client projects', 'Cut page load times by 60%', 'Built more than 20 landing pages and a component library the whole team reused'], tools: 'Laravel, PHP, Vue.js, MySQL, PostgreSQL' },
  { role: 'ICT intern', place: 'Directorate of Immigration, Nyayo House', when: '2022 to 2023', text: 'I supported the people and systems in a busy government department.', did: ['Wrote Python scripts that took over repetitive data handling', 'Supported databases and network security checks', 'Fixed day-to-day technical problems for staff'], tools: 'Python, databases, networks, technical support' },
  { role: 'ICT intern', place: 'Kenya National Library Service, Nakuru', when: '2021 to 2022', text: 'My first commit: putting a public library’s digital resources in order.', did: ['Catalogued and indexed digital resources', 'Trained library users on the online services', 'Kept workstations and services running'], tools: 'Library systems, user training, technical support' },
]
