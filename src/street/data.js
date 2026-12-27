// Everything the street says lives in this file.
// To add a shop: add an entry to `shops`, drop its screenshot in ./img, done.
import sellsync from './img/sellsync.webp'
import nyakazi from './img/nyakazi.webp'
import seedsavers from './img/seedsavers.webp'
import conference from './img/conference.webp'
import agrodakk from './img/agrodakk.webp'
import elixir from './img/elixir.webp'
import greania from './img/greania.webp'
import inofo from './img/inofo.webp'
import mary from './img/mary.webp'
import village from './img/village.webp'
import bounty from './img/bounty.webp'

export const contact = {
  email: 'kamaukelvin077@gmail.com',
  phone: '+254 703 642 280',
  tel: '+254703642280',
  whatsapp: '254792533935',
  // Both numbers take calls and WhatsApp
  phones: [{ show: '0792 533 935', tel: '+254792533935', wa: '254792533935' }, { show: '0703 642 280', tel: '+254703642280', wa: '254703642280' }],
  github: 'https://github.com/Njenga993',
  linkedin: 'https://www.linkedin.com/in/kelvin-kamau-788160277/',
  x: 'https://x.com/kamau_nje',
  resume: `${import.meta.env.BASE_URL}Kamau%20_Kelvin%20_Resume.pdf`,
}

// look: wall/dado/trim are the paint, roof is flat | gable | step | curve | shed | tent
export const shops = [
  {
    id: 'sellsync', name: 'SellSync POS', short: 'SellSync', line: 'Point of sale for shops', image: sellsync, year: '2026',
    summary: 'A point-of-sale system that many businesses share, each with its own private data. It handles sales, stock, branches and staff.',
    problem: 'Small Kenyan retailers lose money to stock that does not match the books, and owners with several branches cannot see sales as they happen.',
    built: ['Stock goes down with every sale, with low-stock alerts', 'Separate access for owners, branch managers and cashiers', 'Sales and stock reports for each branch', 'Receipts that carry the shop’s own branding'],
    tools: ['Laravel', 'PHP', 'PostgreSQL', 'Vue.js', 'Tailwind CSS'],
    code: 'https://github.com/Njenga993/sellsync-pos', note: 'The live demo is offline at the moment.',
    look: { wall: '#24598a', dado: '#143a5e', trim: '#f3f6f4', roof: 'step', sign: '#f2b92b', ink: '#143a5e', font: 'Bungee', size: 50, awning: ['#f2b92b', '#f3f6f4'], door: '#c8452d', prop: 'crates' },
  },
  {
    id: 'nyakazi', name: 'Nyakazi Organics', short: 'Nyakazi', line: 'Dried indigenous vegetables', image: nyakazi, year: '2024',
    summary: 'An online shop for solar-dried managu, saaga, terere and more, where customers finish their order on WhatsApp.',
    problem: 'People in town want indigenous vegetables, but there was no easy, modern way to buy them from rural growers.',
    built: ['A product catalogue with search and categories', 'A basket that turns into a ready-to-send WhatsApp order', 'Pages set up so searches for Kenyan vegetables find the shop', 'A layout tested on low-cost Android phones'],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    live: 'https://nyakaziorganics.org/', code: 'https://github.com/Njenga993/nyakazi-ecommerce-',
    quote: { text: 'Kelvin delivered an exceptional platform that exceeded our expectations. His understanding of our market and how Kenyan customers actually shop made all the difference.', by: 'Julia, CEO' },
    look: { wall: '#8fb84a', dado: '#2b6b36', trim: '#f3f6f4', roof: 'gable', sign: '#f3f6f4', ink: '#2b6b36', font: 'Shrikhand', size: 46, awning: ['#2b6b36', '#f3f6f4'], door: '#7a4a2b', prop: 'greens' },
  },
  {
    id: 'seedsavers', name: 'Seed Savers Network', short: 'Seed Savers', line: 'My seeds, my food, my future', image: seedsavers, year: '2026',
    summary: 'The main website for an NGO that protects indigenous seed varieties with farmers across Kenya. Redesigned in December 2026.',
    problem: 'Farmers, researchers, partners and donors all needed different things, and there was no single place to find them.',
    built: ['Pages for every programme, from seed banks to Seed School', 'Donations and course registration, one click from the homepage', 'A blog, news and a library of guides and policy papers', 'A lighter build that opens quickly on slow connections'],
    tools: ['React', 'TypeScript', 'Vite'],
    live: 'https://seedsaverskenya.org/', code: 'https://github.com/Njenga993/SeedSavers',
    quote: { text: 'Working with Kelvin was seamless. He understood our requirements and delivered a platform that has significantly improved how we serve our farmer network.', by: 'Tabby, Project Manager' },
    look: { wall: '#d9973a', dado: '#6d3a20', trim: '#f3f6f4', roof: 'curve', sign: '#2f4a2a', ink: '#f6d26b', font: 'Bowlby One', size: 36, awning: null, door: '#2f4a2a', prop: 'jars' },
  },
  {
    id: 'village', name: 'Indigenous Seeds Village', short: 'Seeds Village', line: 'Sleep beside a seed bank', image: village, year: '2026',
    summary: 'A website for a guest village in Gilgil, where people stay, eat and learn next to a working seed bank.',
    problem: 'Rooms, meals, farm visits and conferences all had to sell themselves, without the visitor losing the way to a booking.',
    built: ['A slider that moves the sun through a day at the village', 'Rooms and prices that are easy to compare', 'Bookings that go straight to WhatsApp', 'Pages for the restaurant, experiences and agritourism'],
    tools: ['React', 'TypeScript', 'Vite'],
    live: 'https://seedfoodculturetourism.org/', code: 'https://github.com/Njenga993/indigenous-seeds-village',
    look: { wall: '#dbe8d6', dado: '#2b5a3f', trim: '#f3f6f4', roof: 'gable', sign: '#2b5a3f', ink: '#f3f6f4', font: 'Bowlby One', size: 34, awning: null, door: '#eebc5a', prop: 'jars' },
  },
  {
    id: 'bounty', name: 'Native Bounty', short: 'Native Bounty', line: 'Rooted in tradition, delivered fresh', image: bounty, year: '2026',
    summary: 'A website for a business that packs indigenous vegetables, fruit and herbs into baskets and delivers them.',
    problem: 'Customers had to understand the baskets, choose one and say how often they want it, without a long phone call.',
    built: ['An order bar for basket, how often and where', 'Orders finished on WhatsApp', 'Baskets for homes and for institutions', 'Pages set up for search engines'],
    tools: ['React', 'TypeScript', 'Framer Motion'],
    live: 'https://www.nativebounty.co.ke/', code: 'https://github.com/Njenga993/native-bounty-frontend',
    look: { wall: '#1a7a45', dado: '#123f2a', trim: '#f3f6f4', roof: 'flat', sign: '#f2b32b', ink: '#123f2a', font: 'Alfa Slab One', size: 36, awning: ['#f2b32b', '#f3f6f4'], door: '#f2b32b', prop: 'greens' },
  },
  {
    id: 'conference', name: 'Indigenous Seed Conference', short: 'Seed Conference', line: 'EA-ISC, Nairobi, 17–20 November 2026', image: conference, year: '2026',
    summary: 'Website and online registration for the 1st Eastern Africa Indigenous Seed Conference.',
    problem: 'Registrations, abstracts, exhibitors and announcements usually end up in separate tools, with the organisers copying between them.',
    built: ['Online registration for delegates', 'A call for abstracts', 'Pages for exhibitors, sponsors and side events', 'Venue, programme and travel information'],
    tools: ['React', 'TypeScript', 'Tailwind CSS'],
    live: 'https://eaindigenousseedconference.org/', note: 'The picture shows the new design, which is not live yet.',
    look: { wall: '#f3f6f4', dado: '#c8452d', trim: '#c8452d', roof: 'tent', sign: '#c8452d', ink: '#f3f6f4', font: 'Passion One', size: 47, awning: null, door: '#143a5e', prop: 'flags' },
  },
  {
    id: 'agrodakk', name: 'Agrodakk Foods', short: 'Agrodakk', line: 'From farm to global markets', image: agrodakk, year: '2026',
    summary: 'An online shop for dried vegetables and chilli products, for buyers in Kenya and abroad.',
    problem: 'The old site did not show what the products were worth, and gave customers no simple way to buy them.',
    built: ['A product catalogue with a basket', 'Ordering over WhatsApp', 'Quote requests for bulk and export buyers', 'A gallery and blog that show the work behind each pack'],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    live: 'https://agrodakk.com/',
    look: { wall: '#2b7a4b', dado: '#123f2a', trim: '#f3f6f4', roof: 'flat', sign: '#123f2a', ink: '#f3f6f4', font: 'Alfa Slab One', size: 44, awning: ['#c8452d', '#f3f6f4'], door: '#f2b92b', prop: 'crates' },
  },
  {
    id: 'elixir', name: 'Elixir Biotech', short: 'Elixir', line: 'Cleaner cooking fuel from waste', image: elixir,
    summary: 'A website for a Nairobi clean-energy company that turns organic waste into bioethanol gel fuel.',
    problem: 'The product was strong, but the old site did not make the case for it to buyers and investors.',
    built: ['A full redesign that explains the product in one screen', 'Orders over WhatsApp', 'Pages that show how the gel is made and used', 'Structured data so search engines read it properly'],
    tools: ['React', 'TypeScript', 'Vite', 'Framer Motion'],
    live: 'https://elixirbiotech.co.ke/',
    look: { wall: '#dfe8e4', dado: '#17324d', trim: '#17324d', roof: 'shed', sign: '#a4c639', ink: '#17324d', font: 'Bungee', size: 44, awning: null, door: '#a4c639', prop: 'drums' },
  },
  {
    id: 'greania', name: 'Greania Build', short: 'Greania', line: 'Building strong foundations', image: greania, year: '2025',
    summary: 'A website for a construction company that builds with earth, stone and timber, led by photos of its finished projects.',
    problem: 'A builder is judged on past work, so the site had to show it well and make asking for a quote easy.',
    built: ['A homepage that points out how each building is made', 'Project and service pages', 'Quote requests from every page', 'Calls and WhatsApp within reach on phones'],
    tools: ['React', 'Vite'],
    live: 'https://greaniabuild.co.ke/', note: 'The picture shows the new design, which is not live yet.',
    quote: { text: 'Professional, technically sharp, and always on time. The website has received outstanding feedback from clients and partners.', by: 'Eng. Johanna, Director' },
    look: { wall: '#f2b92b', dado: '#0f4a45', trim: '#0f4a45', roof: 'flat', sign: '#0f4a45', ink: '#f2b92b', font: 'Alfa Slab One', size: 48, awning: null, door: '#0f4a45', prop: 'scaffold' },
  },
  {
    id: 'inofo', name: 'INOFO Africa', short: 'INOFO', line: 'Organic farmers of Africa', image: inofo, year: '2025',
    summary: 'A website for a pan-African network of organic farmers, covering its programmes, membership and impact.',
    problem: 'The network speaks to farmers and partners in many countries, so its story had to be clear to all of them.',
    built: ['Membership applications in English, French and Portuguese', 'Pages for the network’s work, leaders and governance', 'A language picker for visitors across Africa', 'News and resources in one place'],
    tools: ['React', 'TypeScript', 'Framer Motion'],
    live: 'https://www.inofoafrica.org/',
    look: { wall: '#b5533a', dado: '#4a6b2a', trim: '#f3f6f4', roof: 'gable', sign: '#f6d26b', ink: '#4a6b2a', font: 'Bowlby One', size: 46, awning: ['#4a6b2a', '#f6d26b'], door: '#4a6b2a', prop: 'maize' },
  },
  {
    id: 'mary', name: 'Mary Kamau', short: 'Mary Kamau', line: 'Child protection and training', image: mary, year: '2026',
    summary: 'A personal website for a child-protection and vocational-training leader with more than 12 years of work behind her.',
    problem: 'Her work was spread across institutions and documents. She needed one place that tells the whole story.',
    built: ['Case studies of her main projects', 'A gallery of events and publications', 'A friendly look that suits work with children', 'Contact pages for new clients'],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://www.marykamau.org/',
    look: { wall: '#6fa8c9', dado: '#17324d', trim: '#f3f6f4', roof: 'curve', sign: '#f3f6f4', ink: '#a8480f', font: 'Shrikhand', size: 48, awning: null, door: '#d9692b', prop: 'bench' },
  },
]

export const route = [
  { place: 'KNLS and Immigration Department', role: 'ICT intern', when: '2021 to 2022', text: 'I supported more than 50 staff, documented the networks, and automated manual work that was taking over 15 hours a week.', tools: ['Technical support', 'Networks', 'Data migration'] },
  { place: 'Techlungs Technology', role: 'Frontend developer', when: '2022 to 2023', text: 'I built more than 20 landing pages and marketing sites, cut the CSS we shipped by 45%, and made a component library the team reused.', tools: ['HTML', 'CSS', 'JavaScript', 'GSAP'] },
  { place: 'Desiderata Consultancy', role: 'Junior developer', when: '2023 to 2024', text: 'I moved to the back end: Laravel dashboards and APIs for client projects, with page load times down by 60%.', tools: ['Laravel', 'PHP', 'MySQL', 'Chart.js'] },
  { place: 'Nyakazi Organics', role: 'Developer and digital manager', when: '2024 to early 2026', text: 'I ran everything digital for an organic food company, including its shop, its branding and a point-of-sale system that cut checkout time by 40%.', tools: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Figma'] },
  { place: 'Independent', role: 'Developer', when: '2026 to now', text: 'I build and redesign websites for clients, support companies remotely, and build UwanjaOS.', tools: ['React', 'TypeScript', 'Django', 'PostgreSQL'] },
]

export const alsoUse = ['Python', 'Django', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'SQLite', 'Figma', 'Photoshop', 'Illustrator', 'Git', 'Docker']

export const menu = [
  { id: 'site', label: 'Business website' },
  { id: 'shop', label: 'Online shop' },
  { id: 'pos', label: 'POS and stock system' },
  { id: 'event', label: 'Event registration' },
  { id: 'dash', label: 'Dashboard and reports' },
  { id: 'brand', label: 'Branding and design' },
  { id: 'fix', label: 'Fix or redesign a site' },
  { id: 'job', label: 'A job or a contract' },
]
export const extras = ['WhatsApp ordering', 'M-Pesa payments', 'Admin panel', 'Search visibility']
export const timing = ['As soon as possible', 'In the next few months', 'Just asking for now']
