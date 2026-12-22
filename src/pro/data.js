// Text for the professional design. The eight client projects come from the
// shared list in ../street/data.js, so an edit there updates both designs.
import { contact, route, shops } from '../street/data.js'
import home from './img/uwanja-home.webp'
import table from './img/uwanja-table.webp'
import team from './img/uwanja-team.webp'
import match from './img/uwanja-match.webp'

export { contact }
export const work = shops
export const jobs = [...route].reverse()
export const quotes = shops.filter(s => s.quote).map(s => ({ ...s.quote, at: s.name }))

export const uwanja = {
  code: 'https://github.com/Njenga993/uwanjaos',
  does: [
    ['One system for every level', 'Leagues sit under their region, county and sub-county, and each office manages only its own area.'],
    ['Honest player registration', 'Clubs register players online. Duplicate registrations are caught, and approved players get a card.'],
    ['Fixtures in one click', 'Leagues, knockout cups and group stages are drawn and scheduled for the organiser.'],
    ['Every match on record', 'Goals, cards and line-ups build the score, the table and a public match report.'],
    ['Match officials assigned', 'Referees and commissioners get their matches each week and record events themselves.'],
    ['Entry fees by M-Pesa', 'Clubs pay from the phone. Companies can run their own tournaments on the same platform.'],
  ],
  screens: [
    { id: 'table', label: 'League table', image: table, alt: 'UwanjaOS league table with points, goal difference and recent form' },
    { id: 'match', label: 'Match report', image: match, alt: 'UwanjaOS match report with goals, cards and line-ups on a pitch' },
    { id: 'team', label: 'Team analytics', image: team, alt: 'UwanjaOS team page with statistics and a points chart' },
    { id: 'home', label: 'Public home page', image: home, alt: 'UwanjaOS public home page' },
  ],
}

// Demo league: made-up clubs from the UwanjaOS test data, eight rounds played.
// [home, away, home goals, away goals]
export const league = {
  teams: { 1: 'Gilgil Town FC', 2: 'Kekopey United', 3: 'Elementaita Rangers', 4: 'Mbaruk Warriors', 5: 'Karunga Stars', 6: 'Eburru Strikers', 7: 'Gilgil Rovers', 8: 'Murindat Athletic' },
  played: [[1,8,2,0],[7,2,3,0],[3,6,2,0],[5,4,2,0],[7,1,1,1],[8,6,3,1],[5,2,1,3],[3,4,2,0],[1,6,1,1],[5,7,0,1],[8,4,1,1],[3,2,3,1],[5,1,2,1],[6,4,1,1],[3,7,2,2],[8,2,0,2],[1,4,3,0],[3,5,1,0],[6,2,2,2],[8,7,0,0],[3,1,0,2],[4,2,1,2],[8,5,1,1],[6,7,0,2],[1,2,3,1],[8,3,1,1],[4,7,2,4],[6,5,2,1],[8,1,0,1],[2,7,2,2],[6,3,0,1],[4,5,2,1]],
  next: [[1, 7], [4, 3], [2, 5], [6, 8]],
}

export const skills = [
  ['Front end', ['Vue.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS']],
  ['Back end', ['Laravel', 'Django', 'Node.js', 'Express', 'REST APIs']],
  ['Data', ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB']],
  ['Design and delivery', ['Figma', 'Photoshop', 'Git', 'Docker', 'Railway']],
]
