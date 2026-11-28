/**
 * Yui Kaminari's Garage — downloads catalog
 *
 * Add a new game or app by appending an object to GAMES, then drop a
 * thumbnail into /assets (webp or jpg, ~16:9, under ~400 KB).
 *
 * Fields
 * ------
 * id          Unique slug (used as a key, keep it stable)
 * title       Card heading
 * type        "game" or "app"
 * platform    e.g. "Windows / Linux", "Web", "Android"
 * version     e.g. "1.0.2" or "TBA". Shown as "Ver. 1.0.2"
 * versionText Optional label that replaces the "Ver." line, e.g. "Demo v0.3.1"
 * size        Optional download size, e.g. "about 65 MB"
 * description One or two short sentences
 * thumbnail   Path to the card image (relative to index.html)
 * download    URL to the full build, itch.io page, or GitHub Release
 *             Use null while the full build is not ready
 * downloadLabel Optional full-build button text. Default is "Download"
 * demo        Optional playable demo: { url, label }. label defaults to "Demo"
 * note        Optional short note under the description
 * badge       Optional status pill. Defaults to "Demo available" when a demo
 *             exists and the full game is still coming soon, otherwise
 *             "Coming soon" when there is no full download
 * comingSoon  true keeps the full release marked coming soon. A demo still
 *             shows its own button
 * aiAssisted  Shows an "AI-assisted" tag. Defaults to true when omitted;
 *             set false for a project made without AI tools
 * screenshots Optional promo stills: [{ src, caption }, ...]. Shown as a
 *             strip under the card; captions are the image alt text and
 *             the lightbox label
 *
 * Host large binaries on itch.io or GitHub Releases. GitHub Pages has a
 * 100 MB file limit and is meant for the site itself, not big installers.
 */
const GAMES = [
  {
    id: "mecha-savior",
    title: "Mecha Savior",
    type: "game",
    platform: "Windows 11 (PC)",
    version: "0.6.0",
    versionText: "Demo v0.6.0",
    size: "about 99 MB",
    description:
      "A horror visual novel with mechs. Level up your pilots RPG-style and survive turn-based mech battles. Full game coming soon.",
    thumbnail: "assets/thumb-mecha-savior.webp",
    download: null,
    demo: {
      label: "Windows Demo",
      url: "https://github.com/realyuikaminari/realyuikaminari.github.io/releases/download/mecha_savior_demo_2/Mecha.Savior.0.6.0.exe",
    },
    note:
      "Portable .exe — no install needed. Windows SmartScreen may show “Windows protected your PC” because it’s from an indie developer. Click More info, then Run anyway.",
    badge: "Demo available",
    comingSoon: true,
    aiAssisted: true,
    screenshots: [
      { src: "assets/screens/mecha_1_title.webp", caption: "Title screen" },
      {
        src: "assets/screens/mecha_2_president.webp",
        caption: "President 88's arriving in Hangar 7",
      },
      {
        src: "assets/screens/mecha_3_hover.webp",
        caption: "Three mechs hovering over the city",
      },
      {
        src: "assets/screens/mecha_4_skymother.webp",
        caption: "Skymother boss battle",
      },
    ],
  },
  {
    id: "fomx-gang",
    title: "Fomx Gang Rides Again",
    type: "game",
    platform: "Windows 11 (PC)",
    version: "1.12.0",
    size: "about 65 MB",
    description:
      "An 1890s outlaw romp. Grab the loot, outrun the law, and don’t leave the pack behind.",
    thumbnail: "assets/thumb-fomx-gang.webp",
    download:
      "https://github.com/realyuikaminari/realyuikaminari.github.io/releases/download/fomx-gang/FomxGangRidesAgain-1.12.0-portable.exe",
    downloadLabel: "Download for Windows",
    note:
      "Portable .exe — no install needed. Windows SmartScreen may show “Windows protected your PC” because it’s from an indie developer. Click More info, then Run anyway.",
    comingSoon: false,
    aiAssisted: true,
    screenshots: [
      { src: "assets/screens/fomx_1_title.webp", caption: "Title screen" },
      { src: "assets/screens/fomx_2_select.webp", caption: "Choose Your Outlaw" },
      {
        src: "assets/screens/fomx_3_canyon.webp",
        caption: "88's in Red Mesa Canyon",
      },
      {
        src: "assets/screens/fomx_4_boss.webp",
        caption: "Federale boss, Mexico bonus",
      },
    ],
  },
  {
    id: "fomx-gang-most-wanted",
    title: "Fomx Gang Most Wanted",
    type: "game",
    platform: "Windows 11 (PC)",
    version: "1.0.0",
    size: "about 73 MB",
    description:
      "The sequel to Fomx Gang Rides Again: a retro first-person western shooter. Ride with the Fomx Gang through San Isidro del Mar, hop aboard a moving train, and chase down a prison wagon and its marshal escort, with Fox-Fire and Kitsune Rage on your side.",
    thumbnail: "assets/thumb-fomx-most-wanted.webp",
    download:
      "https://github.com/realyuikaminari/realyuikaminari.github.io/releases/download/FomxGangMostWanted/FOMXGangMostWanted-1.0.0-portable.exe",
    downloadLabel: "Download for Windows",
    note:
      "Portable .exe — no install needed. Windows SmartScreen may show “Windows protected your PC” because it’s from an indie developer. Click More info, then Run anyway.",
    badge: "New",
    comingSoon: false,
    aiAssisted: true,
    screenshots: [
      {
        src: "assets/screens/mw_1_town.webp",
        caption: "Shootout in San Isidro del Mar",
      },
      {
        src: "assets/screens/mw_2_train.webp",
        caption: "Catching the caboose",
      },
      {
        src: "assets/screens/mw_3_wagon.webp",
        caption: "Chasing the prison wagon",
      },
    ],
  },
  {
    id: "sakura-walk",
    title: "Sakura Walk",
    type: "game",
    platform: "Windows 11 (PC)",
    version: "1.0.0",
    versionText: "Tech demo v1.0.0",
    size: "about 65 MB",
    description:
      "A short PSX-style horror game test with a boss fight. It's not a long game: I made it as a tech demo to see if this retro PS1 look was buildable with Grok Bot.",
    thumbnail: "assets/thumb-sakura-walk.webp",
    download:
      "https://github.com/realyuikaminari/realyuikaminari.github.io/releases/download/sakura_walk_tech_demo/Sakura.Walk.1.0.0.exe",
    downloadLabel: "Download tech demo",
    note:
      "Portable .exe — no install needed. Windows SmartScreen may show “Windows protected your PC” because it’s from an indie developer. Click More info, then Run anyway.",
    badge: "Tech demo",
    comingSoon: false,
    aiAssisted: true,
    screenshots: [
      {
        src: "assets/screens/sakura_1_torii.webp",
        caption: "Cherry-blossom path to the torii",
      },
      {
        src: "assets/screens/sakura_2_campfire.webp",
        caption: "A priest by the campfire at night",
      },
      {
        src: "assets/screens/sakura_3_shrine.webp",
        caption: "The shrine maiden sees you off",
      },
    ],
  },
];

// Older browsers / no-module setup: also hang it on window.
window.GAMES = GAMES;
