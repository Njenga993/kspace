// Choose the design here, then save:
//   'home'    the original dark and orange look, cleaned up, with light mode
//   'pro'     clean and professional, led by UwanjaOS
//   'street'  the illustrated street with the matatu
// The untouched first version is kept in main.previous.js and index.previous.html.
const design = 'home'

if (design === 'home') import('./home/main.js')
else if (design === 'pro') import('./pro/main.js')
else import('./street/main.js')
