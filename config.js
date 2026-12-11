// The only file Stepan edits after deploy. No guest data here: this repo is public.
window.RSVP_CONFIG = {
  // Paste the Apps Script web app URL (ends in /exec). See DEPLOY.md step 1.8.
  // While this placeholder is here, the page shows "Prijave še niso odprte" on submit.
  apiUrl: 'https://script.google.com/macros/s/AKfycbzZ8Xp4YXgKZye3j4zKiDFBulJJjzkyDQuLX2_P-sWnb9iMUdoVGYsBOZXJUHeJTI5EkQ/exec',

  // The page's public address, with the closing slash. Used for the link preview (og:url, og:image) and canonical.
  // After changing it run: python -X utf8 tools/set_site_url.py   (DEPLOY.md part 4). The page itself works at any address.
  siteUrl: 'https://tivoli.kaval.group/',

  // Top picture. Empty = the hand-drawn castle (assets/hero-drawing.svg).
  // Photo instead: put it at site/assets/hero-photo.jpg (or run: python -X utf8 tools/set_hero_photo.py <photo>) and write 'assets/hero-photo.jpg' here.
  heroPhoto: ''
};
