/* Site content. Edit this file to add or change projects, design work and credentials. */
window.SITE = {
  roles: ["Front-End Developer", "Web and Mobile Developer", "UI Designer", "BSIT Student"],

  /* size: "xl" | "wide" | "mid" | "sm" controls the bento tile. cats drive the filter buttons. */
  projects: [
    {
      id: "lookarin", title: "LOOKARIN", size: "xl", cats: ["Web", "Design"],
      img: "assets/projects/lookarin.webp", w: 1500, h: 1350,
      desc: "A food discovery and group dining app demo that helps a tropa settle on where to eat in about two minutes. Groups decide together on one shared phone with Pasa-Phone, or from different places through a KAINvite link, then browse sample deals from nearby restaurants.",
      tags: ["App demo", "Food discovery", "Group dining"],
      link: "https://lookarin-demo.vercel.app/", action: "View live"
    },
    {
      id: "ai", title: "AI Portfolio", size: "wide", cats: ["Web", "AI"],
      img: "assets/projects/ai-portfolio.webp", w: 1400, h: 875,
      desc: "Level Up! A Prompting Adventure, an interactive pixel-art portfolio for PDC10. Visitors explore a world map of seven AI and prompt engineering quests, open bonus side quests, and compare a first prompt with the strongest one.",
      tags: ["Prompt engineering", "Interactive", "PDC10"],
      link: "https://pdc10aiportfolio.vercel.app/", action: "View live"
    },
    {
      id: "photobooth", title: "Honor Society Photobooth", size: "wide", cats: ["Web"],
      img: "assets/projects/honsoc-photobooth.webp", w: 1400, h: 875,
      desc: "A browser photobooth for the AUF CCS Honor Society. Guests capture four poses, review and retake any shot, then seal them in a themed frame and scan a QR code to take the photo home.",
      tags: ["Web app", "Camera", "QR code"],
      link: "https://hon-soc-photobooth.vercel.app/", action: "View live"
    },
    {
      id: "saup", title: "SAUP Chatbot", size: "wide", cats: ["Web", "AI"],
      img: "assets/projects/saup.webp", w: 1400, h: 788,
      desc: "A dental booking chatbot for a rural health unit, where residents reserve free slots and check them with a Reference ID. It answers in English or Tagalog from staff-approved facts and stores no names or contact details. Team project: I was client coordinator and project manager.",
      tags: ["Botpress", "GPT-4.1 mini", "Apps Script", "Google Sheets"],
      link: "https://canva.link/id1ajlxmsb8h794", action: "View deck"
    },
    {
      id: "butfirst", title: "But First, System", size: "lg", cats: ["Web"],
      img: "assets/projects/but-first-system.webp", w: 1400, h: 788,
      desc: "Inventory, employee scheduling, and payroll for a coffee shop, rebuilt as a responsive PHP web app. It runs on But First Framework, a small MVC framework assembled with Bramus Router, Mustache, and Eloquent, with role-based access, a JSON API, and PHPUnit tests.",
      tags: ["PHP", "Custom MVC framework", "Eloquent", "JSON API"]
    },
    {
      id: "sari", title: "SARI E-commerce", size: "wide", cats: ["Web", "AI"],
      img: "assets/projects/sari.webp", w: 971, h: 562,
      desc: "A full-stack e-commerce platform built for local Filipino clothing brands, with AI-powered product comparison and an admin system for products, brands, categories, and marketplace content.",
      tags: ["PHP", "Next.js", "Tailwind CSS", "AI comparison"]
    },
    {
      id: "furcare", title: "FurCare", size: "sm", cats: ["Design"],
      img: "assets/projects/furcare.webp", w: 756, h: 590,
      desc: "A pet care management app design with health tracking, appointment scheduling, and care reminders.",
      tags: ["Figma", "Mobile"],
      link: "https://drive.google.com/file/d/1jZI0vffFfb3wWgngMCYE0AxzPCI9XRK7/view?usp=sharing", action: "View PDF"
    },
    {
      id: "shaufee", title: "shAUFee", size: "mid", cats: ["Desktop"],
      img: "assets/projects/shaufee.webp", w: 756, h: 590,
      desc: "AUF Bookstore and merchandise management with payment tracking and receipts.",
      tags: ["C#", "Windows Forms"]
    },
    {
      id: "squid", title: "SquidSweeper", size: "wide", cats: ["Desktop"],
      img: "assets/projects/squidsweeper.webp", w: 756, h: 590,
      desc: "A modern take on classic Minesweeper with a Squid Game theme and advanced gameplay mechanics.",
      tags: ["Java", "Game"]
    },
    {
      id: "contact-book", title: "Contact Book", size: "lg", cats: ["Desktop"],
      img: "assets/projects/contact-book.webp", w: 967, h: 656,
      desc: "A desktop contact manager with a searchable inventory for finding, adding, and organizing records quickly. The preview uses sample data.",
      tags: ["C#", "Windows Forms"]
    }
  ],

  design: [
    { f: "agyu", full: "assets/multimedia/agyu.webp", cat: "Logos", t: "AGYU Logo", d: "Brand mark for AGYU, a mobile productivity and digital well-being app for university students." },
    { f: "batch-logo", cat: "Logos", t: "Aghimuan Batch Logo", d: "Custom batch logo designed for AUF CCS BSIT Batch 28', featuring a sleek chrome finish and futuristic visual effects." },
    { f: "furcare-logo", cat: "Logos", t: "FurCare App Logo", d: "Clean visual identity and custom icon for an integrated pet care application, combining a friendly aesthetic with a modern and cohesive look." },
    { f: "sali-logo", cat: "Logos", t: "Sali Tech Solutions Logo", d: "Modern logo for a development team, combining a tech-inspired aesthetic with a clear e-commerce-focused identity." },
    { f: "sari-logo", cat: "Logos", t: "SARI App Logo", d: "Modern, localized logo inspired by the traditional bayong, created to represent and support local Kapampangan clothing brands." },
    { f: "pampanga", cat: "Posters", t: "Pampanga Day Poster", d: "Cultural publication design celebrating Pampanga Day, featuring the Provincial Capitol and the iconic Kapampangan Christmas parols." },
    { f: "announcement", cat: "Posters", t: "SHS Siuala Announcement Poster", d: "Announcement template featuring hand-drawn character illustrations, clear typographic hierarchy, and focal graphics." },
    { f: "labor", cat: "Posters", t: "Labor Day Pubmat Tribute", d: "Commemorative graphic artwork highlighting workforce appreciation and worker rights." },
    { f: "mabalacat", cat: "Posters", t: "Mabalacat Cityhood Anniversary Poster", d: "Anniversary poster featuring Mabalacat's city hall architecture, paired with clean typography and a modern commemorative layout." },
    { f: "infographic", cat: "Posters", t: "Digital Literacy Infographic", d: "Infographic raising awareness of the challenges of digital literacy through clear visuals, structured information, and accessible content." },
    { f: "mmw", cat: "Posters", t: "Math in the Modern World Poster", d: "Poster with students positioned using the golden ratio, highlighting AUF's core values and the architecture of AUF's main campus hall." },
    { f: "digital-painting", cat: "Illustration", t: "Digital Transcreation Painting", d: "Hand-drawn digital artwork inspired by the song Rise, reinterpreting its themes of resilience, hope, and overcoming challenges." },
    { f: "tote", cat: "Illustration", t: "STS Tote Bag Illustration", d: "CCS mascots reimagined in my personal art style and designed as a tote bag print for an STS course requirement." },
    { f: "independence", cat: "Illustration", t: "Independence Day Illustration", d: "Minimalist character illustrations inspired by Fernando Amorsolo's The Making of the Philippine Flag, a tribute to Philippine Independence Day 2024." },
    { f: "bosco", cat: "Illustration", t: "Don Bosco's Birthday Illustration", d: "Commemorative illustration for St. John Bosco's birthday, with a cartoon version of the school building in a cute, modern, playful aesthetic." },
    { f: "nstp", cat: "Illustration", t: "NSTP Digital Poster", d: "Digital poster exploring the Christian vocation to love through Filipino cultural values and AUF's core values." }
  ],

  /* badge and cert are file names in assets/credentials/ (without .webp) */
  credentials: [
    { t: "AWS Academy Graduate: Cloud Foundations", by: "Amazon Web Services", on: "Oct 2026", id: "aws-cloud-foundations", pdf: "AWS_CLF-certificate.pdf", verify: "https://www.credly.com/go/bsiGZ5rE" },
    { t: "Discovering Entrepreneurship", by: "Cisco Networking Academy", on: "Nov 2026", id: "discovering-entrepreneurship", pdf: "Discovering_Entrepreneurship_certificate.pdf" },
    { t: "Claude 101", by: "Claude Academy, Anthropic", on: "Oct 2026", id: "claude-101" },
    { t: "Introduction to Cybersecurity", by: "Cisco Networking Academy", on: "Sep 2026", id: "intro-cybersecurity", pdf: "Introduction_to_Cybersecurity_certificate.pdf" },
    { t: "Ethical Hacker", by: "Cisco Networking Academy", on: "Jul 2026", id: "ethical-hacker" },
    { t: "Introduction to Modern AI", by: "Cisco Networking Academy", on: "Jun 2026", id: "modern-ai" },
    { t: "CompTIA Tech+", by: "CompTIA", on: "Apr 2026", id: "comptia-tech-plus" },
    { t: "CCNA: Switching, Routing, and Wireless Essentials", by: "Cisco Networking Academy", on: "Dec 2025", id: "ccna-srwe" },
    { t: "Python Essentials 1", by: "Cisco Networking Academy", on: "Nov 2025", id: "python-essentials-1" },
    { t: "CCNA: Introduction to Networks", by: "Cisco Networking Academy", on: "Jun 2025", id: "ccna-itn" }
  ],

  awards: [
    { t: "University Scholar", by: "Angeles University Foundation", on: "2nd Semester, AY 2025-2026", img: "university-scholar" },
    { t: "Rank 4, BSIT 2", by: "AUF CCS Honor Society", on: "1st Semester, AY 2025-2026", img: "rank-4" },
    { t: "College Scholar", by: "Angeles University Foundation", on: "2nd Semester, AY 2024-2025", img: "college-scholar" }
  ]
};
