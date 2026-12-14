# PinkOwl website (text only)
Open index.html (or VS Code Live Server).
- index.html text | style.css colours/fonts | script.js mode switch, filter, sticky hero | assets/ logos
- Work tiles (.wt) link to #contact for now: replace href with each video link. data-cat = filter category.
- Social icons in the contact block need real links.
- .only-ad / .only-film show content in one mode only.

## Photos (auto-detected, no code changes)
Founders (their own sections): assets/bts/ishita/ and assets/bts/varun/
Crew directory: assets/crew/<name-slug>/  (e.g. assets/crew/aanya-kapoor/)
Name photos 1.jpg, 2.jpg, 3.jpg ... in order (jpg, jpeg, png, webp). Whatever you add shows up: 2 photos = 2 shown.
Photo 1 is also the card portrait in the Directory. Numbers must be consecutive.
Edit names and roles in the CREW list at the bottom of script.js. Folder name = lowercase name with dashes.

Every gallery shows at least 4 frames (owl placeholders for missing photos). Change MIN_SLOTS in script.js to 0 to show only real photos.

## Work thumbnails
assets/work/ads/1.jpg .. 10.jpg  and  assets/work/film/1.jpg .. 7.jpg  (number = tile number on the site).
Or in index.html add data-yt="VIDEO_ID" (YouTube) or data-thumb="path-or-url" to a tile. Missing = plain tile.
