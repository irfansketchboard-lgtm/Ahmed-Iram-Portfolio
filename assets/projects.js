/* =========================================================================
   EDIT THIS FILE to change your name, contact links and projects.
   Everything on the site is generated from the data below.
   ========================================================================= */

window.SITE = {
  name: "Ahmed Iram",                  // ← your name as it should appear on the site
  title: "Visual Storyteller",
  location: "Dhaka, Bangladesh",
  photo: "media/about.jpg",                // your portrait in the About section

  // Contact. Leave any of these "" (empty) and it won't be shown.
  email: "colorbyiram@icloud.com",
  phone: "",                           // e.g. "+880 1XXX-XXXXXX"
  links: [
    { label: "Instagram", url: "https://www.instagram.com/resonate.color/" },
    // { label: "LinkedIn",  url: "https://linkedin.com/in/yourhandle" },
    // { label: "YouTube",   url: "https://youtube.com/@yourhandle" },
    // { label: "Behance",   url: "https://behance.net/yourhandle" },
  ],

  // the short line under "Hello! I'm …" on the opening screen
  intro: "I'm a visual storyteller from Dhaka. I edit, grade, design sound and direct for commercials, documentaries and music videos, and I keep shaping the film until the story lands.",

  about: [
    "I'm a visual storyteller. I find the story inside the footage, then shape it with the cut, the colour and the sound until it lands.",
    "My work moves between brand commercials, behind-the-scenes documentaries, music videos, festival aftermovies and corporate films. Sometimes I'm in the edit suite from the first assembly to the final mix, sometimes I'm on set as an assistant director or directing it myself.",
  ],
  skills: ["Storytelling", "Editing", "Colour Grading", "Sound Design", "Creative Direction", "Directing"],

  // "What I offer" in the About section
  offer: [
    { title: "Editing", text: "From first assembly to final cut: commercials, documentaries, music videos and aftermovies, paced so the story lands." },
    { title: "Colour grading", text: "A look built for the story, kept consistent shot to shot and finished for web, social or broadcast." },
    { title: "Sound design", text: "Atmospheres, effects and a clean mix that give the cut its weight and rhythm." },
    { title: "Creative direction & directing", text: "Concept, treatment and on-set direction, with an editor's eye for what the film will need later." },
    { title: "Assistant directing", text: "Running the floor and the schedule so the shoot stays calm and the day gets made." },
  ],
};

/* -------------------------------------------------------------------------
   PROJECTS
   - youtube: paste ONLY the video id (the part after "v=" or after "youtu.be/").
              e.g. https://youtu.be/dQw4w9WgXcQ  →  youtube: "dQw4w9WgXcQ"
   - vimeo:   or a Vimeo id instead, e.g. "123456789"
   - If both are empty, the project page plays the full film from media/films/ (film: "...").
   - If there is no film either, it plays the short preview clip.
   - stills:  how many stills are in media/stills/<slug>/ (01.jpg, 02.jpg …), plus hero.jpg for the top image.
   - category must be one of the FILTERS below.
   ------------------------------------------------------------------------- */

window.FILTERS = ["All", "Commercial", "Documentary", "Music Video", "Corporate"];

window.PROJECTS = [
  {
    slug: "borno",
    title: "Borno AI",
    subtitle: "Online Video Commercial",
    client: "Borno",
    category: "Commercial",
    year: "",
    duration: "1:05",
    format: "4K · 2.39:1 scope",
    letterbox: true,
    roles: ["Chief Assistant Director", "Editor", "Colorist", "Sound Designer"],
    description:
      "A family-living-room commercial that turns a kid's homework fight into a football hero moment. I worked on set as Chief Assistant Director, then took it through the edit, the grade and the sound design: bright, warm interiors, comic timing in the cut, and a stadium payoff to close.",
    poster: "media/posters/borno.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/borno.mp4",
    film: "media/films/borno.mp4",
    youtube: "DVUJ2iu3uQk",
    vimeo: "",
  },
  {
    slug: "cfc",
    title: "Campus Futsal Champ",
    subtitle: "Commercial Music Video",
    client: "CFC · Campus Futsal Champ, Season 01",
    category: "Music Video",
    year: "2025",
    duration: "2:36",
    format: "4K · 2.39:1 scope",
    letterbox: true,
    roles: ["Creative Director", "Editor", "Colorist"],
    description:
      "The anthem film for a campus futsal tournament: a live band on one side, street football and match-day energy on the other, cut together on the beat. I led the creative direction, then edited and graded it. The look uses cool stage blues against sunlit pitch greens.",
    poster: "media/posters/cfc.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/cfc.mp4",
    film: "",                        // add a YouTube id below when uploaded
    youtube: "",
    vimeo: "",
  },
  {
    slug: "nobo",
    title: "NOBO: Be Here Now",
    subtitle: "BHN x Nobo Winter · Aftermovie",
    client: "BHN (BAT Bangladesh)",
    category: "Documentary",
    year: "2025",
    duration: "6:09",
    format: "HD · 16:9",
    roles: ["Editor"],
    description:
      "An aftermovie-documentary for NOBO, a music festival in Bangladesh supported by BHN, BAT's arts and culture platform. Artist and organiser interviews are woven through DJ sets, sound-healing sessions and a crowd that won't stop moving, so it plays as a story of the weekend and not just a highlight reel.",
    poster: "media/posters/nobo.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/nobo.mp4",
    film: "media/films/nobo.mp4",
    youtube: "iwYW1Hy-X6U",
    vimeo: "",
  },
  {
    slug: "coke-studio",
    title: "Coke Studio Bangla: Jadu",
    subtitle: "Behind the Scenes Documentary",
    client: "Coke Studio Bangla · Runout Films",
    category: "Documentary",
    year: "2024",
    duration: "11:35",
    format: "HD · 16:9",
    roles: ["Editor"],
    description:
      "The making of \"Jadu\" for Coke Studio Bangla: a carnival-red stage lit with marquee bulbs, the band and singers in rehearsal, and the producer, DP and lighting team explaining how it all came together. I cut the interviews and on-set footage into a behind-the-scenes film that moves with the music.",
    poster: "media/posters/coke-studio.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/coke-studio.mp4",
    film: "",
    youtube: "3f59g6HSwNk",
    vimeo: "",
  },
  {
    slug: "kishwar-tea",
    title: "Kishwar Chowdhury × BHN: Tea",
    subtitle: "Documentary Series · Episode 1",
    client: "BHN · Be Here Now (BAT Bangladesh)",
    category: "Documentary",
    year: "",
    duration: "22:03",
    format: "HD · 16:9",
    roles: ["Assistant Editor", "Animator", "Colorist"],
    description:
      "The first film in a three-part documentary series for BHN with Kishwar Chowdhury, the Bangladeshi-born MasterChef Australia winner. Kishwar travels to remote corners of Bangladesh to explore one ingredient and turn it into a dish that tells the story of the place. Here it's Silver Needle white tea, from rain-soaked tea estates and the hands that pluck each bud to a chawanmushi served at the end. I was assistant editor and animator on the project, then colour-finished the film.",
    poster: "media/posters/kishwar-tea.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/kishwar-tea.mp4",
    film: "",
    youtube: "",
    vimeo: "",
  },
  {
    slug: "teacher-missing",
    title: "Teacher Missing",
    subtitle: "Promo · HSC 26 Batch",
    client: "10 Minute School",
    category: "Commercial",
    year: "",
    duration: "0:37",
    format: "Vertical · 9:16",
    vertical: true,
    roles: ["Director", "Editor", "Sound Designer"],
    description:
      "A short vertical thriller-style promo for 10 Minute School's HSC 26 batch: a student, a cancelled live class and three missing teachers. I directed it, then edited and sound-designed it for the feed, with tension built from close-ups, phone UI and punchy Bangla typography.",
    poster: "media/posters/teacher-missing.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/teacher-missing.mp4",
    film: "",                        // add a YouTube id below when uploaded
    youtube: "",
    vimeo: "",
  },
  {
    slug: "gp-bts",
    title: "Shopno Jabe Bari",
    subtitle: "Behind the Scenes Documentary",
    client: "Grameenphone",
    category: "Documentary",
    year: "",
    duration: "2:39",
    format: "HD · 4:3",
    roles: ["Editor"],
    description:
      "A behind-the-scenes documentary of the \"Shopno Jabe Bari\" OVC: monsoon rain, a riverside town, an old wooden house and the crew and cast who brought it to life. I cut the interviews and on-set moments into a quiet, honest portrait of the making.",
    poster: "media/posters/gp-bts.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/gp-bts.mp4",
    film: "media/films/gp-bts.mp4",
    youtube: "l5OP6ALIMq8",
    vimeo: "",
  },
  {
    slug: "lakh-takar",
    title: "Lakh Takar Campaign",
    subtitle: "Campaign Announcement · Teaser",
    client: "ACS Future School",
    category: "Commercial",
    year: "2025",
    duration: "0:57",
    format: "4K · 16:9",
    roles: ["Editor", "Colorist", "Sound Designer"],
    description:
      "A heist-style teaser announcing ACS Future School's SSC 26 campaign. Macro details, a locked safe and a slow reveal build suspense before the title cards drop. I edited, graded and sound-designed it: cold, desaturated tones and a sound bed that keeps tightening.",
    poster: "media/posters/lakh-takar.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/lakh-takar.mp4",
    film: "media/films/lakh-takar.mp4",
    youtube: "xQw92tljyPE",
    vimeo: "",
  },
  {
    slug: "coca-cola",
    title: "CCI Bangladesh: Year in Review",
    subtitle: "Internal Case Study",
    client: "Coca-Cola İçecek Bangladesh",
    category: "Corporate",
    year: "2026",
    duration: "4:18",
    format: "HD · 16:9",
    roles: ["Editor", "Colorist", "Sound Designer"],
    description:
      "An internal case-study film for CCI Bangladesh, telling a year of resilience through market footage, motion graphics, factory floors and the people behind the numbers. I edited, coloured and sound-designed it to stay human and clear across a lot of information.",
    poster: "media/posters/coca-cola.jpg",
    stills: 6,                       // media/stills/<slug>/hero.jpg + 01.jpg … 06.jpg
    preview: "media/previews/coca-cola.mp4",
    film: "media/films/coca-cola.mp4",
    youtube: "KXTvQMOv48Y",
    vimeo: "",
  },
];
