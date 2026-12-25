export const projectTypes = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "webApp", label: "Web apps" },
  { id: "mobile", label: "Mobile apps" },
];

export const typeLabel = {
  web: "Web page",
  webApp: "Web app",
  mobile: "Mobile app",
};

export const typeBadge = {
  web: {
    label: "Web page",
    className: "border-green-400/60 bg-green-300/10 text-green-500",
  },
  webApp: {
    label: "Web app",
    className: "border-sky-400/60 bg-sky-300/10 text-sky-500",
  },
  mobile: {
    label: "Mobile app",
    className: "border-[#FC2207]/60 bg-[#FC2207]/10 text-[#ff755f]",
  },
};

export const slidesData = [
  {
    slug: "photo",
    type: "web",
    title: "Photo studio",
    subTitle:
      "Personal photography studio portfolio with innovative design, animations, galleries, and video.",
    img: "/pictures/photoMain.webp",
    align: "left",
    theme: "dark",
    live: "https://photo-sand.vercel.app/",
    git: "https://github.com/Krejzy23/photo",
    tech: [
      "react.svg",
      "vite.svg",
      "javascript.svg",
      "gsap.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "steakhouse-restaurant",
    type: "web",
    title: "Steakhouse Restaurant",
    subTitle:
      "A modern website for a family restaurant with an emphasis on clarity and a simple user experience, complemented by eye-catching animations.",
    img: "/pictures/steakMain.webp",
    align: "left",
    theme: "dark",
    live: "https://steakhouse-gold.vercel.app/",
    git: "https://github.com/Krejzy23/steakhouse",
    tech: [
      "react.svg",
      "vite.svg",
      "javascript.svg",
      "gsap.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "meteomind",
    type: "web",
    title: "MeteoMind page",
    subTitle:
      "Promo landing page for MeteoMind, a mobile app for people who want to understand how atmospheric pressure and weather changes may relate to their symptoms.",
    img: "/pictures/meteoMain.webp",
    align: "center",
    theme: "dark",
    live: "https://meteo-mind.vercel.app/",
    git: "https://github.com/Krejzy23/MeteoMind",
    tech: ["react.svg", "vite.svg", "gsap.svg", "tailwind.svg"],
  },
  {
    slug: "metaverse",
    type: "web",
    title: "Metaverse showcase",
    subTitle:
      "A metaverse showcase page featuring an innovative design, engaging visuals, and lightweight animations.",
    img: "/pictures/metaMain.webp",
    align: "right",
    theme: "dark",
    live: "https://krejzy-verse.vercel.app/",
    git: "https://github.com/Krejzy23/KrejzyVerse",
    tech: ["react.svg", "vite.svg","javascript.svg", "gsap.svg", "tailwind.svg"],
  },
  {
    slug: "brainwave",
    type: "web",
    title: "Brainwave promo",
    subTitle:
      "A brainwave showcase page featuring an innovative design, engaging visuals, and lightweight animations.",
    img: "/pictures/brainMain.webp",
    align: "right",
    theme: "dark",
    live: "https://brainwave-ui-uix.vercel.app/",
    git: "https://github.com/Krejzy23/Brainwave_UI_UIX",
    tech: ["react.svg","vite.svg", "javascript.svg", "motion.svg", "tailwind.svg"],
  },
  {
    slug: "personal-photograph",
    type: "web",
    title: "Personal Photograph",
    subTitle:
      "My very first responsive design photography portfolio project with a jQuery gallery and pop-up navigation bar.",
    img: "/pictures/photoProjects.webp",
    align: "split",
    theme: "image-heavy",
    live: "https://photographer-portfolio-nine.vercel.app/",
    git: "https://github.com/Krejzy23/Photographer_portfolio",
    tech: ["html.svg", "css.svg", "javascript.svg", "jquery.svg"],
  },
];

export const slidesAppData = [
  {
    slug: "appsec-scanner",
    type: "webApp",
    title: "APPSEC SCANNER",
    subTitle:
      "Security workspace for authorized local and GitHub projects. Runs dependency audits (npm/OSV), Semgrep, Gitleaks, and Trivy checks with live progress, persistent findings, optional AI review, and report exports.",
    img: "/pictures/scanMain.webp",
    align: "left",
    theme: "dark",
    live: "",
    git: "https://github.com/Krejzy23/security-ai-agent",
    tech: [
      "react.svg",
      "vite.svg",
      "typescripts.svg",
      "python.svg",
      "ollama.svg",
      "express.svg",
      "sql.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "mern-blog",
    type: "webApp",
    title: "M.E.R.N. Blog",
    subTitle:
      "My personal blog written in M.E.R.N. stack with Firebase authentication, full admin dashboard with an interesting neo cyber design.",
    img: "/pictures/mernProjects.webp",
    align: "left",
    theme: "dark",
    live: "https://m-e-r-n-blog.onrender.com/",
    git: "https://github.com/Krejzy23/M.E.R.N-blog",
    tech: [
      "react.svg",
      "vite.svg",
      "mongodb.svg",
      "express.svg",
      "redux.svg",
      "firebase.svg",
      "nodejs.svg",
      "gsap.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "image-ai-application",
    type: "webApp",
    title: "Image AI application",
    subTitle:
      "SaaS platform build for image processing.Offer secure payment integration by Stripe,multiple AI-powered features and user authentication handled by Clerk and database is connect to MongoDB",
    img: "/pictures/imageAiProjects.webp",
    align: "left",
    theme: "dark",
    live: "https://image-ai-nu.vercel.app/",
    git: "https://github.com/Krejzy23/Image-Ai",
    tech: [
      "next.svg",
      "typescripts.svg",
      "clerk.svg",
      "mongodb.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "anime-list",
    type: "webApp",
    title: "Anime List",
    subTitle:
      "My very first responsive design photography portfolio project with a jQuery gallery and pop-up navigation bar.",
    img: "/pictures/animeMain.webp",
    align: "left",
    theme: "dark",
    live: "https://anime-list-beige.vercel.app/",
    git: "https://github.com/Krejzy23/Anime_List",
    tech: [
      "next.svg", 
      "typescripts.svg",
      "motion.svg", 
      "tailwind.svg"
    ],
  },
  {
    slug: "ai-summarizer",
    type: "webApp",
    title: "AI Summarizer",
    subTitle:
      "Sumz is an open-source summarizer powered by Google Gemini. Paste a link and get three short paragraphs.",
    img: "/pictures/sumzMain.webp",
    align: "left",
    theme: "dark",
    live: "https://summarizer-ai-psi.vercel.app/",
    git: "https://github.com/Krejzy23/Summarizer_Ai",
    tech: [
      "react.svg", 
      "vite.svg", 
      "gemini.svg",
      "javascript.svg",
      "tailwind.svg"
    ],
  },
  {
    slug: "live-text",
    type: "webApp",
    title: "Live-Text",
    subTitle:
      "Real-time collaborative text editor built with Next.js, Liveblocks, Lexical and Clerk.",
    img: "/pictures/textMain.webp",
    align: "left",
    theme: "dark",
    live: "https://live-text-three.vercel.app/",
    git: "https://github.com/Krejzy23/live_text",
    tech: [
      "react.svg", 
      "next.svg", 
      "typescripts.svg",
      "clerk.svg",
      "liveblocks.svg",
      "tailwind.svg"
    ],
  },
];



export const mobileProjects = [
  {
    slug: "pwnagotchi-control-center",
    type: "mobile",
    isReady: true,
    title: "Pwnagotchi Control Center",
    subTitle:
      "An Android control center for Pwnagotchi. Monitor live telemetry, estimate battery runtime, diagnose Bluetooth connections, browse and check validity on saved captures, and manage your Pwnagotchi through a built-in SSH terminal. Connect locally over Bluetooth tethering.",
    img: "/pictures/pwnagotchiMain.webp",
    live: "",
    git: "https://github.com/Krejzy23/Pwnagotchi-ControlCenter-MobileApp",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "tailwind.svg",
      "python.svg",
    ],
  },
  {
    slug: "curro",
    type: "mobile",
    isReady: true,
    title: "Curro",
    subTitle:
      "CURRO combines distance, time, and pace tracking with clear statistics, weekly goals, and a community feed to keep you moving.",
    languages: ["cs", "en"],
    img: "/pictures/cuuroMain.webp",
    live: "https://curro-eight.vercel.app/",
    git: "",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "CarCare",
    type: "mobile",
    isReady: true,
    title: "CarCare",
    subTitle:
      "CarCare helps drivers track maintenance, fuel usage, mileage, reminders and real ownership costs across a private mobile garage.",
    languages: ["cs", "en"],
    img: "/pictures/carcareMain.webp",
    live: "https://play.google.com/store/apps/details?id=com.aleskrejzl.vehiclehealth",
    git: "https://car-care-simple-landing-page.vercel.app/",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "CookBook",
    type: "mobile",
    isReady: true,
    title: "CookBook",
    subTitle:
      "My Cookbook is a mobile app for organizing and sharing recipes, exploring dishes from other cooks, and turning ingredients into a smart shopping list that combines matching items.",
    languages: ["cs", "en"],
    img: "/pictures/cookbookMain.webp",
    live: "",
    git: "",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "river-diary",
    type: "mobile",
    isReady: true,
    title: "River Diary",
    subTitle:
      "Log the river, section, river kilometer, crew, boat type, difficulty, and your own notes. You can also save the route and water level for each trip, making it easy to return to later.",
    img: "/pictures/riverMain.webp",
    live: "https://play.google.com/store/apps/details?id=com.aleskrejzl.riverdiary",
    git: "https://github.com/Krejzy23/River_Diary",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "api.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "MeteoMind",
    type: "mobile",
    isReady: true,
    title: "MeteoMind",
    subTitle:
      "MeteoMind is a smart health tracker that helps you log symptoms, monitor atmospheric pressure, and predict migraines based on real meteorological data.",
    img: "/pictures/meteomindMain.webp",
    live: "https://play.google.com/store/apps/details?id=com.krejzy23.meteoapp",
    git: "https://github.com/Krejzy23/MeteoMind_App",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "api.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "Gardener",
    type: "mobile",
    isReady: true,
    title: "Gardener",
    subTitle:
      "Simple plant journal with a care plan, calendar, and local reminders.",
    languages: ["cs", "en"],
    img: "/pictures/gardenerMain.webp",
    live: "https://gardener-landing-page.vercel.app/",
    git: "https://github.com/Krejzy23/Gardener",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
  {
    slug: "egg-tracker",
    type: "mobile",
    isReady: true,
    title: "Egg Tracker",
    subTitle:
      "Egg Laying Tracker is a simple and powerful app for tracking your chickens' egg production.",
    languages: ["cs", "en"],
    img: "/pictures/eggMain.webp",
    live: "https://play.google.com/store/apps/details?id=com.aleskrejzl.eggtracker",
    git: "https://github.com/Krejzy23/Egg_tracker",
    tech: [
      "react.svg",
      "expo.svg",
      "typescripts.svg",
      "firebase.svg",
      "tailwind.svg",
    ],
  },
];

export const items = [
  {
    text: "Typography",
    number: "01",
    description:
      "Type gives a page its voice. I use it to establish hierarchy, rhythm and personality before adding decoration.",
    style: "font-playfair tracking-wide",
  },
  {
    text: "Motion",
    number: "02",
    description:
      "Animation should guide attention, create momentum and make every interaction feel intentional.",
    style: "font-roboto italic tracking-tight",
  },
  {
    text: "Interaction",
    number: "03",
    description:
      "Small responses to touch, cursor and scroll turn a static layout into an experience people can feel.",
    style: "font-cormorant italic",
  },
  {
    text: "Visual systems",
    number: "04",
    description:
      "Color, spacing and components work best as one system — consistent enough to be clear, flexible enough to stay expressive.",
    style: "font-roboto font-bold tracking-tight",
  },
  {
    text: "Performance",
    number: "05",
    description:
      "The most beautiful interaction still has to load quickly, react instantly and work on every screen.",
    style: "font-roboto font-light tracking-wide",
  },
  {
    text: "Feeling",
    number: "06",
    description:
      "The final layer is emotional: a clear interface with a distinct atmosphere that makes the work memorable.",
    style: "font-roboto font-bold tracking-wide",
  },
];

export const posts = [
  {
    id: 1,
    slug: "steakhouse-restaurant",
    title: "Steakhouse",
    image: "/pictures/menu.webp",
    tags: ["React", "Javascript", "Tailwind", "GSAP", "RestAPIs"],
  },
  {
    id: 2,
    slug: "meteomind",
    title: "MeteoMind page",
    image: "/pictures/meteo.webp",
    tags: ["React","Javascript", "GSAP", "Tailwind"],
  },
  {
    id: 3,
    slug: "metaverse",
    title: "Metaverse ",
    image: "/pictures/meta.webp",
    tags: ["Next", "Javascript" ,"Framer-Motion", "Tailwind"],
  },
  {
    id: 4,
    slug: "brainwave",
    title: "Brainwave",
    image: "/pictures/brain.webp",
    tags: ["React", "Javascript" ,"Framer-Motion", "Tailwind"],
  },
];
export const postsApp = [
  {
    id: 1,
    slug: "image-ai-application",
    title: "IMAGE AI SAAS ",
    image: "/pictures/imageAI.webp",
    tags: ["Next", "Typescript", "Clerk", "MongoDB", "Tailwind"],
  },
  {
    id: 2,
    slug: "mern-blog",
    title: "M.E.R.N Blog",
    image: "/pictures/mern.webp",
    tags: ["React", "Javascript", "Express", "Firebase", "Gsap", "Tailwind"],
  },
  {
    id: 3,
    slug: "ai-summarizer",
    title: "AI Summarizer",
    image: "/pictures/sumz.webp",
    tags: ["React", "Javascript", "Tailwind", "RestAPIs"],
  },
  {
    id: 4,
    slug: "anime-list",
    title: "Anime list",
    image: "/pictures/anime.webp",
    tags: ["Next", "Typescript", "Framer-Motion", "Tailwind"],
  },
];

export const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const footerSocials = [
  {
    label: "WhatsApp",
    href: "https://wa.me/420777936810",
    icon: "/icons/whatsapp.svg",
  },
  {
    label: "Email",
    href: "mailto:ales.krejzl@gmail.com",
    icon: "/icons/mail.svg",
  },
  {
    label: "GitHub",
    href: "https://github.com/Krejzy23",
    icon: "/icons/github1.svg",
  },
  {
    label: "Vercel",
    href: "https://vercel.com/krejzy23s-projects",
    icon: "/icons/vercel.svg",
  },
  {
    label: "TryHackMe",
    href: "https://tryhackme.com/p/AlKr",
    icon: "/icons/tryhackme.svg",
  },
];
