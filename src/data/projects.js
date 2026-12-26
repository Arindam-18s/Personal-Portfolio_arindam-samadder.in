import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiSupabase,
  SiC, SiLinux, SiMysql, SiPython, SiCplusplus, SiJupyter,
} from '@icons-pack/react-simple-icons';

/*
  HOW TO FILL THIS IN
  - featuredProjects: the three main projects. Each has an "engineering" list and "metrics" for the deep dive.
  - otherWorks: smaller repos, filterable by tag. Still placeholders.
  - thumb.from / thumb.to: two colours, unique per project.
  - thumb.pattern: 'grid' | 'dots' | 'diagonal' | 'rings'.
  - image: optional path to a screenshot in /public (replaces the generated thumbnail).
  - liveUrl: null if there is no demo.
*/

export const featuredProjects = [
  {
    id: 'shondhazz',
    title: "শহরে`র Shondhazz",
    summary: 'শহরে`র Shondhazz — Local Discovery, Social Feed & AI Route Mapper that plots itineraries on a live map for Kolkata.',
    description:
      'Users share geo-tagged posts, list local businesses, and chat with an AI guide. Suggested places and multi-stop walking or driving routes are drawn on an interactive map.',
    tags: ['Web', 'AI/ML'],
    category: 'Web Platform · AI', dateCode: '2K26',
    stack: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express 5', icon: SiExpress, color: '#ffffff' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Leaflet', color: '#199900' },
    ],
    liveUrl: 'https://shohorer-shondhaz.onrender.com',
    repoUrl: 'https://github.com/Arindam-18s/Shohorer-Shondhazz-v1',
    thumb: { from: '#f59e0b', to: '#7c2d12', pattern: 'dots', icon: SiNodedotjs, url: 'shohorer-shondhaz.onrender.com' },
    image: "public/shohorer-shondhaz.png",
    architecture: ['Browser · Leaflet + EJS', 'Express 5 API', 'MongoDB Atlas'],
    engineering: [
      {
        title: 'AI-to-map pipeline',
        text: 'LLM replies are parsed for place names and geocoded onto the map. Numbered itineraries become multi-waypoint OSRM road routes, rendered client-side with no extra database writes.',
      },
      {
        title: 'Graceful routing fallback',
        text: 'If the OSRM routing server times out, the frontend switches to dashed geodesic polylines so the map never breaks.',
      },
      {
        title: 'Auth and XSS hardening',
        text: 'Salted password hashing, httpOnly JWT cookies, and marked + DOMPurify to sanitise AI-generated Markdown before it is rendered.',
      },
      {
        title: 'Production setup',
        text: 'Fail-fast environment validation at startup, a /healthz endpoint, and a render.yaml blueprint for infrastructure as code.',
      },
      {
        title: 'Known limits',
        text: 'Uploads are written to local disk, so they reset on each redeploy. Next steps are Cloudinary or S3 for media, and Redis for rate limiting.',
      },
    ],
    metrics: [
      { value: '8+', label: 'core features' },
      { value: '3+', label: 'external services' },
      { value: '/healthz', label: 'health endpoint' },
    ],
  },
  {
    id: 'altius',
    title: 'Altius',
    summary: 'Anonymous mental-wellness platform for college students, with clinical screening, multilingual AI chat, and counselor video sessions.',
    description:
      'Students check in under a generated anonymous ID. They take PHQ-9 and GAD-7 assessments, track mood, play stress-relief games, post in a peer community, and book counselor sessions. Built as a team project for an MCA course at Techno India University.',
    tags: ['Web', 'AI/ML'],
    category: 'Mental Wellness Platform', dateCode: '2K26', highlight: true,
    stack: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', icon: SiExpress, color: '#ffffff' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
    ],
    liveUrl: 'https://altius-ai.vercel.app', // TODO: add the live URL if it is deployed
    repoUrl: 'https://github.com/Arindam-18s/Altius.ai.git', // TODO: real repo URL
    thumb: { from: '#0d9488', to: '#134e4a', pattern: 'rings', icon: SiReact, url: 'altius.app' },
    image: "public/altius.png",
    architecture: ['React frontend', 'Express REST API', 'Supabase (Postgres + Auth)'],
    engineering: [
      {
        title: 'Anonymous by design',
        text: 'Students get generated IDs (ALTIUS-2026-XXXX) instead of names, so no real identity is stored or shown.',
      },
      {
        title: 'Clinical screening',
        text: 'PHQ-9 and GAD-7 scoring with Mild, Moderate, and Severe bands, followed by personalised recommendations.',
      },
      {
        title: 'Crisis detection',
        text: 'The AI chat watches for signs of distress and surfaces a support screen that points the student to a counselor.',
      },
      {
        title: 'Role-based access',
        text: 'Auth middleware separates student, counselor, and admin routes. Admins get a campus-wide analytics view.',
      },
      {
        title: 'Known limits',
        text: 'Counselor chat is AI-only for now. Real-time human chat and push notifications are on the roadmap.',
      },
    ],
    metrics: [
      { value: '3', label: 'roles' },
      { value: '3', label: 'languages' },
      { value: 'PHQ-9 · GAD-7', label: 'clinical screens' },
    ],
  },
  {
    id: 'kestrel',
    title: 'KESTREL',
    summary: 'A small container runtime written in C that builds isolated, resource-limited sandboxes from raw Linux primitives.',
    description:
      'Creates disposable MySQL, Python, and Node.js sandboxes, each with its own namespaces, filesystem, memory and CPU limits, bandwidth caps, and expiry. Managed through a Node API, a CLI, and a React dashboard. Built to learn how containers work at the kernel level, not as a production runtime.',
    tags: ['Systems', 'C'],
    category: 'Systems · Container Runtime', dateCode: '2K26',
    stack: [
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
    liveUrl: 'https://github.com/Arindam-18s/KESTREL.git',
    repoUrl: 'https://github.com/Arindam-18s/KESTREL.git', // TODO: real repo URL
    thumb: { from: '#1e3a8a', to: '#020617', pattern: 'grid', icon: SiLinux, url: 'kestrel.local' },
    image: "public/kestrel.png",
    architecture: ['React dashboard', 'Node.js API', 'Root helper (sudo)', 'C runtime → Linux kernel'],
    engineering: [
      {
        title: 'Isolation',
        text: 'Each sandbox gets its own PID, hostname, mount, and network namespace, so processes and networks cannot see each other.',
      },
      {
        title: 'Shared images',
        text: 'Many sandboxes run from one image through overlayfs. Each one stores only its own writes.',
      },
      {
        title: 'Enforced limits',
        text: 'Memory, CPU, and process count are set with cgroups v2 and can be changed on a running sandbox.',
      },
      {
        title: 'Bandwidth shaping',
        text: 'Per-sandbox download and upload caps use tc token-bucket shaping. TCP slows down instead of stalling.',
      },
      {
        title: 'Right-sizing and expiry',
        text: 'Limits drop to measured use plus 20% headroom. Sandboxes auto-stop between 5 minutes and 4 hours.',
      },
      {
        title: 'Least privilege',
        text: 'Only a small helper runs as root. The backend runs as your normal user.',
      },
      {
        title: 'Known limits',
        text: 'No persistence, not secure against hostile code, and single-machine only. Built to learn, not for production.',
      },
    ],
    metrics: [
      { value: '8/8', label: 'isolation and cleanup checks' },
      { value: '292 → 239 KB/s', label: 'uncapped → 2 Mbit/s cap' },
      { value: '10+', label: 'engines' },
    ],
  },
];

export const otherWorks = [
  {
    id: 'other-1',
    title: 'Other Work One', // TODO
    summary: 'One-line description.', // TODO
    tags: ['AI/ML', 'Python'],
    stack: [{ name: 'Python', icon: SiPython, color: '#3776AB' }],
    liveUrl: null,
    repoUrl: 'https://github.com/Arindam-18s/other-repo-1', // TODO
    thumb: { from: '#0891b2', to: '#164e63', pattern: 'diagonal', icon: SiPython, url: 'other-1.py' },
    image: null,
  },
  {
    id: 'other-2',
    title: 'Other Work Two', // TODO
    summary: 'One-line description.', // TODO
    tags: ['Games', 'C++'],
    stack: [{ name: 'C++', icon: SiCplusplus, color: '#00599C' }],
    liveUrl: null,
    repoUrl: 'https://github.com/Arindam-18s/other-repo-2', // TODO
    thumb: { from: '#65a30d', to: '#1a2e05', pattern: 'grid', icon: SiCplusplus, url: 'other-2.exe' },
    image: null,
  },
  {
    id: 'other-3',
    title: 'Other Work Three', // TODO
    summary: 'One-line description.', // TODO
    tags: ['AI/ML', 'Python'],
    stack: [{ name: 'Jupyter', icon: SiJupyter, color: '#F37626' }],
    liveUrl: null,
    repoUrl: 'https://github.com/Arindam-18s/other-repo-3', // TODO
    thumb: { from: '#e11d48', to: '#4c0519', pattern: 'dots', icon: SiJupyter, url: 'other-3.ipynb' },
    image: null,
  },
  {
    id: 'other-4',
    title: 'Other Work Four', // TODO
    summary: 'One-line description.', // TODO
    tags: ['Web'],
    stack: [{ name: 'React', icon: SiReact, color: '#61DAFB' }],
    liveUrl: 'https://your-demo-url-4.example', // TODO
    repoUrl: 'https://github.com/Arindam-18s/other-repo-4', // TODO
    thumb: { from: '#facc15', to: '#713f12', pattern: 'diagonal', icon: SiReact, url: 'other-4.app' },
    image: null,
  },
];