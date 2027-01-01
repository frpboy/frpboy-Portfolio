export type ProjectCategory = "independent" | "client" | "tool" | "creative";

export type ProjectStatus =
  | "Active development"
  | "Pre-release"
  | "Prototype"
  | "Live deployment"
  | "Retired"
  | "Public source available"
  | "Legacy experience"
  | "Not verified";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tech: string[];
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  impact: string;
  architecture: string;
  highlight: string;
  screenshots?: ProjectScreenshot[];
  screenshotLayout?: "rail";
  /** Short public-facing badge for a private enterprise case study. */
  badge?: string;
  /** Confidentiality note shown only inside the project detail modal. */
  privateNote?: string;
  links?: {
    github?: string;
    live?: string;
    documentation?: string;
    liveLabel?: "Live website" | "Open app" | "Live demo";
    pullRequest?: string;
  };
}

/**
 * Public-facing registry. Keep links and technical claims grounded in public
 * repository metadata or a destination that has actually been verified.
 * Keep public-facing project records grounded in verifiable project information.
 */
export const projects: Project[] = [
  {
    id: "scrobblix",
    title: "Scrobblix",
    subtitle: "A privacy-first Windows listening companion",
    role: "Creator",
    category: "independent",
    status: "Pre-release",
    tech: ["C#", ".NET 10", "WinUI 3", "TypeScript WebExtension", "SQLite"],
    screenshots: [
      { src: "https://scrobblix.frpboy.in/perf-2053594d417b.webp", alt: "Scrobblix Windows listening screen", width: 1066, height: 773 },
    ],
    description: "A Windows listening companion designed to identify playback, maintain local listening history, explain scrobble outcomes, and queue submissions when connectivity is unavailable.",
    problem: "Listening history and failed submissions can be difficult to understand when playback signals or network access are unreliable.",
    solution: "Combine playback discovery, local history, clear submission outcomes, and a safe retry queue in a desktop-first workflow.",
    contribution: "Public project source includes the desktop application and browser companion work.",
    impact: "Latest published builds are Windows v0.1.0-beta.11 (unsigned development preview, 11 Nov 2026) and Android v0.1.0-alpha.2 (early development alpha, 10 Nov 2026); neither is a stable production release.",
    architecture: "Windows desktop application with a TypeScript browser extension, local SQLite storage, and a native messaging boundary.",
    highlight: "Transparent scrobble outcomes with local-first history.",
    links: { github: "https://github.com/frpboy/Scrobblix" },
  },
  {
    id: "seali",
    title: "Seali",
    subtitle: "Video and audio downloader for Android",
    role: "Fork maintainer",
    category: "independent",
    status: "Pre-release",
    tech: ["Kotlin", "Jetpack Compose", "yt-dlp", "FFmpeg", "Android"],
    screenshots: [
      { src: "https://seali.frpboy.in/perf-29758478c5c0.webp", alt: "Seali alpha.6 empty download queue", width: 784, height: 1599 },
      { src: "https://seali.frpboy.in/perf-6f0915b42f67.webp", alt: "Seali alpha.6 video options", width: 784, height: 1024 },
    ],
    description: "An Android app for downloading video and audio from supported sites, built on the yt-dlp engine and based on the open-source Seal project.",
    problem: "Saving media for offline use often means ad-heavy websites or desktop-only tools.",
    solution: "Provide a native Android download workflow powered by yt-dlp, with format and quality selection.",
    contribution: "Maintains this public fork and its releases; upstream authorship belongs to the original Seal project by JunkFood02.",
    impact: "The latest published functional downloader APKs are v2.0.0-alpha.5 (6 Nov 2026). A separate UI-only preview published 10 Nov 2026 uses sample data and is not a working downloader; current main source targets alpha.6, which has not been published.",
    architecture: "Native Android application in Kotlin, embedding yt-dlp with FFmpeg for media processing.",
    highlight: "A native, open-source download experience for Android.",
    links: { github: "https://github.com/frpboy/Seali" },
  },

  {
    id: "nah-thats-fake",
    title: "Nah That's Fake",
    subtitle: "Deepfake and scam-signal checks in Telegram",
    role: "Creator",
    category: "independent",
    status: "Active development",
    tech: ["Node.js", "TypeScript", "Grammy", "Supabase", "Telegram Mini App"],
    description: "A Telegram bot and Mini App for image analysis and suspicious-link checks, bringing multiple detection services into a single user flow.",
    problem: "People often encounter suspicious images and links inside messaging apps without an easy way to assess available signals.",
    solution: "Provide a Telegram-native entry point for image analysis and multi-provider URL checks.",
    contribution: "The public repository contains bot, Mini App, shared code, database schema, and migrations.",
    impact: "Results depend on external detection services; the interface should not treat a single signal as definitive proof.",
    architecture: "Node.js and TypeScript bot, browser-based Telegram Mini App, Supabase/PostgreSQL, and external analysis APIs.",
    highlight: "A single Telegram workflow for image and URL checks.",
    links: { github: "https://github.com/frpboy/NahThatsFake", live: "https://nahthatsfake.vercel.app/", liveLabel: "Live demo" },
  },
  {
    id: "adblocker-test-lab",
    title: "AdBlocker Test Lab",
    subtitle: "Evidence-led browser protection diagnostics",
    role: "Creator",
    category: "tool",
    status: "Prototype",
    tech: ["JavaScript", "React", "TypeScript", "Browser APIs"],
    description: "A browser-based lab exploring ad-resource blocking, tracking protection, cosmetic filtering, popup containment, and observable resource-loading behavior.",
    problem: "A blocked request alone does not prove which browser feature, extension, or network control caused it.",
    solution: "Separate direct observations from inference and leave ambiguous outcomes inconclusive.",
    contribution: "The public repository documents the prototype and its measurement limitations.",
    impact: "Tests and scores are explicitly a work in progress until verified in target browsers.",
    architecture: "A browser-facing test interface with controlled fixtures and exploratory resource probes.",
    highlight: "Never confuse an observation with an unsupported conclusion.",
    links: { github: "https://github.com/frpboy/adblocker-test-lab", live: "https://lab.frpboy.in/", liveLabel: "Live demo" },
  },

  {
    id: "autoreadme",
    title: "AutoReadMe",
    subtitle: "Repository-aware documentation generation",
    role: "Creator",
    category: "tool",
    status: "Public source available",
    tech: ["Node.js", "TypeScript", "Handlebars", "GitHub Actions"],
    description: "A CLI tool that inspects repository structure and project metadata to generate consistently organised README documentation.",
    problem: "Project documentation becomes stale or inconsistent when setup steps, scripts, and structure change.",
    solution: "Discover project type and common metadata, then generate a structured README from templates.",
    contribution: "The public source includes the CLI, templates, and automation-oriented workflows.",
    impact: "Designed to reduce repetitive documentation maintenance; no measured time-saving claim is made.",
    architecture: "Node.js CLI, TypeScript modules, Handlebars templates, and optional GitHub Actions integration.",
    highlight: "Documentation generation built around repository context.",
    links: { github: "https://github.com/frpboy/autoreadme" },
  },
  {
    id: "repo-verse",
    title: "RepoVerse",
    subtitle: "Fork-based animated GitHub repository visualisation",
    role: "Fork maintainer",
    category: "tool",
    status: "Public source available",
    tech: ["TypeScript", "SVG", "GitHub Actions"],
    description: "A fork-based adaptation of a GitHub profile visualisation that renders public repositories as planets in an animated SVG scene.",
    problem: "A plain repository list offers limited visual hierarchy for exploring the projects on a GitHub profile.",
    solution: "Generate an animated SVG overview with repository metadata and a cycling heads-up display.",
    contribution: "Maintains a public fork of the upstream RepoVerse project. The original implementation is not claimed as sole authorship.",
    impact: "Provides a visual summary of public repository metadata; no profile-growth or audience metric is claimed.",
    architecture: "TypeScript SVG-generation modules and a GitHub Actions workflow for refreshing generated artwork.",
    highlight: "An animated, repository-aware profile visualisation.",
    links: { github: "https://github.com/frpboy/repo-verse" }
  },
  {
    id: "reddit-sniper",
    title: "Reddit Sniper",
    subtitle: "Monitor public conversations for relevant signals",
    role: "Project creator",
    category: "independent",
    status: "Retired",
    tech: ["RSS", "Redis", "Web application", "Notifications"],
    description: "A monitoring service for tracking relevant Reddit conversations and routing matching signals into notification workflows. Retired in November 2026.",
    problem: "Finding relevant conversations by checking multiple communities manually can be repetitive.",
    solution: "Monitor configured sources and surface matches through a central workflow.",
    contribution: "Portfolio entry for the retired service; source code is not linked because a public repository was not available to this audit.",
    impact: "Retired around 15 November 2026: wound down because official Reddit API access was not available and RSS was not reliable. No API-cost savings, revenue, or reliability metric is claimed.",
    architecture: "Was a hosted web service with feed monitoring, deduplication, and notification integrations. The service is no longer live.",
    highlight: "Conversation monitoring organised around user-defined signals — now retired.",
  },
  {
    id: "ashique-digital",
    title: "Ashique Digital",
    subtitle: "Brand strategy and lead-generation website",
    role: "Web developer",
    category: "client",
    status: "Live deployment",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity"],
    description: "A marketing website presenting brand strategy and lead-generation services with an emphasis on clear positioning and conversion-oriented content.",
    problem: "Service businesses need their positioning, offers, and next steps to be easy to understand online.",
    solution: "Bring service messaging, proof points, and contact paths into a cohesive responsive website.",
    contribution: "The public source repository and live branded website are available for inspection.",
    impact: "The live website was reachable during this audit; no conversion or revenue outcome is claimed.",
    architecture: "Next.js App Router, responsive UI, animation components, and content/analytics integrations described by the public repository.",
    highlight: "A live client-facing website with a publicly inspectable codebase.",
    links: {
      github: "https://github.com/frpboy/ashique-digital",
      live: "https://www.ashique.digital/", liveLabel: "Live website",
    },
  },


  {
    id: "metly",
    title: "Metly",
    subtitle: "Gold and silver price-tracking app concept",
    role: "Creator",
    category: "independent",
    status: "Prototype",
    tech: ["Flutter", "Dart", "Firebase", "Dio", "Shared Preferences", "OpenRouter API"],
    screenshots: [
      { src: "https://metly.frpboy.in/perf-9a5a12ca8767.webp", alt: "Metly gold and silver price dashboard prototype", width: 390, height: 844 },
    ],
    description: "A mobile app concept for gold and silver price tracking, explanatory insights, and buy-or-wait signals.",
    problem: "Price information is more useful when the interface also explains the reasoning behind a signal.",
    solution: "Combine a compact precious-metal dashboard with configurable AI-assisted explanations.",
    contribution: "The public repository describes the current prototype and its planned work.",
    impact: "The repository says displayed prices are currently mocked; live market data is not claimed.",
    architecture: "Flutter/Dart client with Dio networking, local preferences, and an OpenRouter integration.",
    highlight: "A prototype whose live-price integration remains an explicit next step.",
    links: { github: "https://github.com/frpboy/Metly", live: "https://metly-gold.vercel.app/", liveLabel: "Live demo" },
  },
  {
    id: "henna-by-chippy",
    title: "Henna by Chippy",
    subtitle: "Digital storefront and portfolio for a henna brand",
    role: "Web developer",
    category: "client",
    status: "Public source available",
    tech: ["Next.js", "TypeScript", "Sanity CMS", "Gemini AI", "Pinecone", "Tailwind CSS", "Framer Motion"],
    description: "A branded storefront and artist portfolio for a local henna business, connecting gallery-led presentation, CMS-managed stories, and a WhatsApp-based order path.",
    problem: "The brand needed one destination to present its work, answer common henna questions, and guide customers to a familiar ordering channel.",
    solution: "Combine an image-forward portfolio, CMS-managed content, AI-assisted stain guidance, and WhatsApp checkout.",
    contribution: "Implemented the responsive web experience, gallery and content surfaces, product journeys, and AI-assisted support experience.",
    impact: "The repository documents WhatsApp-based ordering rather than an online payment gateway; no sales or booking outcome is claimed.",
    architecture: "Next.js App Router, Sanity CMS, Gemini API with Pinecone retrieval, Tailwind CSS, and Framer Motion.",
    highlight: "A practical brand website connecting creative work to enquiries and orders.",
    links: { github: "https://github.com/frpboy/Henna-by-Chippy", live: "https://henna-by-chippy.vercel.app/", liveLabel: "Live website" }
  },




  {
    id: "silicon-soul",
    title: "Hardware Diagnostics",
    subtitle: "The practical foundation behind the software work",
    role: "Hardware technician",
    category: "tool",
    status: "Legacy experience",
    tech: ["Device diagnostics", "Circuit troubleshooting", "Firmware tooling"],
    description: "Hands-on troubleshooting of mobile hardware and device software, which shaped a systematic approach to diagnosing problems.",
    problem: "A visible device failure can originate from different hardware, firmware, or configuration causes.",
    solution: "Trace symptoms to likely causes through structured checks rather than guesswork.",
    contribution: "This is professional background, not a software repository.",
    impact: "The experience informs an evidence-led debugging and repair mindset.",
    architecture: "Physical device systems and software diagnostics.",
    highlight: "Start with evidence, isolate the fault, then verify the fix.",
  },
  {
    id: "portfolio-os",
    title: "Portfolio OS",
    subtitle: "A searchable portfolio for software, systems, and automation",
    role: "Creator",
    category: "independent",
    status: "Live deployment",
    tech: ["Next.js","React","TypeScript","Tailwind CSS","Framer Motion","GSAP","Lenis"],
    description: "A dark, terminal-inspired portfolio that presents professional work through a cinematic timeline and a searchable, evidence-led project registry.",
    problem: "A portfolio can become a flat list of project names without enough context about roles, implementation, status, or what can be verified.",
    solution: "Use a single typed project registry, category filters, search, and accessible project detail windows with separate source and live links.",
    contribution: "Created the site, project registry, category filtering, project detail views, and portfolio presentation.",
    impact: "The site provides a centralized overview of selected public work; no audience, conversion, or business metric is claimed.",
    architecture: "Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Lenis.",
    highlight: "An evidence-led portfolio with explicit project status and source-link visibility.",
    links: { github: "https://github.com/frpboy/frpboy-Portfolio", live: "https://frpboy.in/", liveLabel: "Live website" }
  },
  {
    id: "threadly",
    title: "Threadly",
    subtitle: "A daily clue-based connection puzzle",
    role: "Creator",
    category: "creative",
    status: "Live deployment",
    tech: ["Next.js","React","TypeScript","PostgreSQL","Prisma","NextAuth"],
    description: "A short daily puzzle game in which players infer a hidden connection from progressively revealed clues, submit guesses, build streaks, and share spoiler-free results.",
    problem: "Daily puzzle games need a simple, repeatable play loop with clear feedback and lightweight sharing.",
    solution: "Present a daily connection puzzle with progressive clues, scored guesses, streak tracking, and a shareable result card.",
    contribution: "The public repository contains the game interface, puzzle and clue routes, scoring-related flows, data model, and supporting documentation.",
    impact: "A production Vercel deployment is marked ready; gameplay engagement or retention metrics are not claimed.",
    architecture: "Next.js App Router application with Prisma-backed data, authentication dependencies, and API routes for daily puzzles, clues, guesses, archive, and leaderboard-related workflows.",
    highlight: "A quick daily puzzle built around progressive hints and spoiler-free sharing.",
    links: { github: "https://github.com/frpboy/Threadly", live: "https://threadly-ruddy.vercel.app/", liveLabel: "Open app" }
  },
  {
    id: "service-status-telemetry",
    title: "Service Status & Telemetry",
    subtitle: "Status monitoring and operational visibility",
    role: "Developer",
    category: "tool",
    status: "Public source available",
    tech: ["Next.js","TypeScript","PostgreSQL","Vercel"],
    description: "A status dashboard and telemetry-oriented web application for presenting service health and operational signals.",
    problem: "Service status and probe history are more useful when displayed in one place with clear operational context.",
    solution: "Combine status presentation and telemetry-backed reporting in a dedicated web interface.",
    contribution: "Maintained as a public repository; this entry intentionally avoids publishing private deployment details or organization-specific operational data.",
    impact: "No uptime, reliability, or response-time metric is claimed.",
    architecture: "Next.js App Router application with TypeScript and PostgreSQL connectivity.",
    highlight: "A dedicated interface for status visibility, documented without unverified service metrics.",
    links: { github: "https://github.com/frpboy/Status-Page" }
  },
  {
    id: "deploy-raganork",
    title: "Deploy Raganork",
    subtitle: "A documentation-focused deployment tooling fork",
    role: "Fork maintainer",
    category: "tool",
    status: "Public source available",
    tech: ["Docker","Shell","Markdown"],
    description: "A public fork of a Docker-oriented deployment setup that aims to make common application deployments more repeatable with fewer configuration steps.",
    problem: "Deployment configuration can become fragmented and inconsistent between environments.",
    solution: "Maintain a focused deployment guide and opinionated setup patterns in a fork of the upstream project.",
    contribution: "The fork differs from upstream primarily through README/documentation changes; the upstream implementation is not claimed as original work.",
    impact: "No deployment-success or time-saving metric is claimed.",
    architecture: "Forked Docker deployment configuration and its accompanying documentation.",
    highlight: "A small, documentation-focused fork with the upstream relationship stated clearly.",
    links: { github: "https://github.com/frpboy/deploy-raganork" }
  },
  {
    id: "lean-ctx",
    title: "Lean Context Runtime",
    subtitle: "Context tooling for AI coding workflows",
    role: "Fork maintainer",
    category: "tool",
    status: "Public source available",
    tech: ["Rust","Shell","MCP","GitHub Actions"],
    description: "A substantially diverged public fork of a context-management runtime intended to help AI coding tools work with relevant repository context.",
    problem: "Large codebases can consume unnecessary context when an assistant has to search manually for relevant project information.",
    solution: "Maintain and extend a fork with additional workflow, documentation, and tooling changes while preserving attribution to upstream.",
    contribution: "Maintains a highly diverged public fork of yvgude/lean-ctx; original upstream authorship is not claimed.",
    impact: "No token savings, speed, or cost-reduction metric is asserted by this portfolio entry.",
    architecture: "Rust-oriented context tooling, shell integration, and repository automation within a forked codebase.",
    highlight: "A substantial fork, described as fork maintenance rather than sole authorship.",
    links: { github: "https://github.com/frpboy/lean-ctx" }
  },
  {
    id: "neat-browser",
    title: "NEAT Browser",
    subtitle: "Native Windows browser contribution",
    role: "Open-source contributor",
    category: "tool",
    status: "Public source available",
    tech: ["C#",".NET","WinUI 3","WebView2","GitHub Actions"],
    description: "A public contribution to a native Windows browser project built with WinUI 3 and WebView2, including automated validation of existing password-related self-checks.",
    problem: "A build can pass even when existing self-check suites are not run automatically in CI.",
    solution: "Contributed CI steps to run existing vault and capture self-checks before the main application build.",
    contribution: "Upstream PR #10 was merged into neatbrowser/neat; the maintained fork is linked separately from the upstream contribution.",
    impact: "The contribution wires existing checks into CI; it does not claim to add new password-manager features.",
    architecture: "WinUI 3 and WebView2 Windows application with .NET validation and a Node.js test step in GitHub Actions.",
    highlight: "An accepted upstream contribution that brings existing self-checks into the build pipeline.",
    links: { github: "https://github.com/frpboy/neat", pullRequest: "https://github.com/neatbrowser/neat/pull/10" }
  },
  {
    id: "react-upstream",
    title: "React Upstream Contribution",
    subtitle: "Ongoing work on React's Fizz rendering behavior",
    role: "Open-source contributor",
    category: "tool",
    status: "Active development",
    tech: ["React","JavaScript","TypeScript","Jest"],
    description: "A contribution proposal in the public React repository focused on preserving postponed holes when replay aborts in Fizz.",
    problem: "Streaming rendering replay paths need consistent handling of postponed work when replaying an aborted render.",
    solution: "The submitted change proposes a targeted behavior correction in the upstream rendering implementation.",
    contribution: "Upstream PR #37974 is open and has not been represented as merged or accepted.",
    impact: "The contribution remains pending maintainer review; no upstream acceptance is claimed.",
    architecture: "A focused change in React's server-rendering and streaming-renderer code paths.",
    highlight: "An active upstream contribution with its review status disclosed.",
    links: { github: "https://github.com/frpboy/react", pullRequest: "https://github.com/react/react/pull/37974" }
  },
  {
    id: "commonslens",
    title: "CommonsLens",
    subtitle: "Search and inspect reusable Wikimedia Commons media",
    role: "Open-source contributor",
    category: "tool",
    status: "Public source available",
    tech: ["Flutter","Dart","Wikimedia Commons API"],
    description: "A browser-based research interface for discovering and inspecting reusable media with metadata filters, geographic discovery, licensing guidance, and exports.",
    problem: "Finding appropriate reusable media can require navigating many metadata fields, categories, and licensing details.",
    solution: "Bring search, map-based exploration, rights guidance, and export-oriented workflows into a single interface.",
    contribution: "Upstream PR #1 was merged, improving consistency when a cancelled Wikimedia retry wait raises a client exception. The public fork is linked as the maintained source reference.",
    impact: "The portfolio describes the project's documented purpose and one merged upstream fix; no performance or adoption metric is claimed.",
    architecture: "A Flutter web application that uses Wikimedia Commons data and presents media discovery and metadata workflows.",
    highlight: "An accepted upstream fix alongside a media-research application fork.",
    links: { github: "https://github.com/frpboy/commonslens.github.io" }
  },
  {
    id: "fly-log",
    title: "Fly Log",
    subtitle: "Personal flight history visualisation",
    role: "Open-source contributor",
    category: "independent",
    status: "Active development",
    tech: ["Python","Pandas","React","Vite","Mantine"],
    description: "A flight-history visualiser that processes flight data into structured records and explores the results through an interactive map and filterable table.",
    problem: "Personal flight history can be difficult to review when raw records and geographical context are separated.",
    solution: "Clean and enrich flight records, then present them through map-based exploration and a sortable, filterable table.",
    contribution: "Maintains a public fork. Upstream PR #88, which makes Vitest scripts cross-platform, was merged on 25 October 2026; other proposed contributions should be checked against their live upstream PR status.",
    impact: "No aviation-data accuracy, travel, or usage metric is claimed.",
    architecture: "Python/Pandas processing pipeline with a React and Vite front end using Mantine.",
    highlight: "A flight-history data visualiser with clearly attributed upstream contributions.",
    links: { github: "https://github.com/frpboy/fly-log", pullRequest: "https://github.com/FedericoTartarini/fly-log/pull/88" }
  },
  {
    id: "daily-food-log",
    title: "Daily Food Log",
    subtitle: "A meal diary for recording and reviewing daily entries",
    role: "Project maintainer",
    category: "independent",
    status: "Prototype",
    tech: [],
    screenshots: [
      {
        src: "https://dailyfoodlog.frpboy.in/perf-26f30433822d.webp",
        alt: "Daily Food Log empty diary",
        width: 390,
        height: 844
      },
      {
        src: "https://dailyfoodlog.frpboy.in/perf-75fe1bfd556a.webp",
        alt: "Daily Food Log add-entry form",
        width: 390,
        height: 844
      }
    ],
    description: "A food-diary web project for recording daily meals and reviewing food-intake records.",
    problem: "Meal entries and food-intake records need a simple place to record and review the day.",
    solution: "A food-diary interface with an empty diary view and a form for adding meal entries.",
    contribution: "The public FrpBoy project page publishes this project's preview screenshots and status notes. No public source repository is linked in the audited page, so implementation stack and dependency claims are intentionally omitted.",
    impact: "The v0.0.1 screenshots show an empty diary and add-entry form only. Nutrition displays are not medical advice, and AI nutrition accuracy is not demonstrated.",
    architecture: "Described publicly as a web project. Source code, framework, storage model and dependency details are not disclosed.",
    highlight: "A meal-diary prototype with explicit limits on nutrition and AI-accuracy claims."
  },
  {
    id: "due-dot",
    title: "DueDot",
    subtitle: "Screenshot-to-task suggestions and reminders for Android",
    role: "Project maintainer",
    category: "independent",
    status: "Prototype",
    tech: [],
    screenshots: [
      {
        src: "https://duedot.frpboy.in/perf-15e633204675.webp",
        alt: "DueDot task list",
        width: 784,
        height: 1599
      },
      {
        src: "https://duedot.frpboy.in/perf-0d9ed4e092bc.webp",
        alt: "DueDot task editor with captured source",
        width: 784,
        height: 1599
      },
      {
        src: "https://duedot.frpboy.in/perf-c1f0cd6d1dc5.webp",
        alt: "DueDot capture and reminder settings",
        width: 784,
        height: 1599
      }
    ],
    description: "An Android app that turns screenshots shared from other apps into task and bill suggestions with reminders. Users review each suggestion before it becomes a task.",
    problem: "Dates, amounts and task details can be buried inside screenshots shared from other apps.",
    solution: "A screenshot-capture flow presents task and bill suggestions for user review before creating tasks or reminders.",
    contribution: "The public FrpBoy project page publishes this project's preview screenshots and status notes. No public source repository is linked in the audited page, so implementation stack and dependency claims are intentionally omitted.",
    impact: "The screenshots show a task list, editor with captured source, and capture/reminder settings. They do not prove extraction accuracy or the privacy implementation.",
    architecture: "Described publicly as an Android app. The parsing approach, storage model, framework and dependency stack are not disclosed.",
    highlight: "A screenshot-to-reminder concept that keeps a user review step before task creation."
  },
  {
    id: "linksemble",
    title: "Linksemble",
    subtitle: "Experimental desktop network diagnostics",
    role: "Project maintainer",
    category: "independent",
    status: "Pre-release",
    tech: [],
    screenshots: [
      {
        src: "https://linksemble.frpboy.in/perf-fba31c96a0cc.webp",
        alt: "Linksemble overview with adapter count and traffic readings",
        width: 1180,
        height: 800
      },
      {
        src: "https://linksemble.frpboy.in/perf-173caa48df1f.webp",
        alt: "Linksemble adapter interface list with network identifiers redacted",
        width: 1180,
        height: 800
      }
    ],
    description: "An experimental desktop app for viewing network adapters, live traffic and connectivity checks, with privacy-safe diagnostic exports.",
    problem: "Adapter inventory, traffic observations and connectivity checks can be difficult to review in one diagnostic view.",
    solution: "A desktop interface brings adapter information, traffic readings and connectivity checks together with redacted diagnostic exports.",
    contribution: "The public FrpBoy project page publishes this project's preview screenshots and status notes. No public source repository is linked in the audited page, so implementation stack and dependency claims are intentionally omitted.",
    impact: "The unsigned v0.1.0 Linux x86_64 preview is not tested on a stock distribution. Routing, failover and bonding are simulated policy views and do not change system networking.",
    architecture: "The public page identifies a Linux x86_64 experimental desktop build. Framework, language and native networking details are not disclosed.",
    highlight: "A network-diagnostics concept that clearly separates observed information from simulated routing policy."
  },
  {
    id: "pulseguard",
    title: "PulseGuard PC",
    subtitle: "A Windows-first local performance dashboard",
    role: "Project maintainer",
    category: "independent",
    status: "Pre-release",
    tech: [],
    screenshots: [
      {
        src: "https://pulseguard.frpboy.in/perf-5eb569157345.webp",
        alt: "PulseGuard browser interface preview awaiting native Windows telemetry",
        width: 1100,
        height: 760
      }
    ],
    description: "A Windows-first, local performance-dashboard project for observing CPU, memory, disk capacity and recent trends.",
    problem: "A user needs a clear view of local CPU, memory and disk readings without a dashboard silently taking system actions.",
    solution: "A diagnostic-only dashboard concept presents resource readings and recent trends while avoiding cleanup or process-control actions.",
    contribution: "The public FrpBoy project page publishes this project's preview screenshots and status notes. No public source repository is linked in the audited page, so implementation stack and dependency claims are intentionally omitted.",
    impact: "The browser screenshot correctly shows telemetry as unavailable because it does not have native Windows readings. It is not evidence of live measurements from a PC.",
    architecture: "Described publicly as a Windows-first diagnostics project. Native telemetry integration, framework and dependency details are not disclosed.",
    highlight: "A diagnostics-only Windows dashboard concept; it does not clean files, change services or terminate processes."
  },
  {
    id: "specly",
    title: "Specly",
    subtitle: "Gadget comparisons with clearer specification trade-offs",
    role: "Project maintainer",
    category: "independent",
    status: "Prototype",
    tech: [],
    screenshots: [
      {
        src: "https://specly.frpboy.in/perf-a47de7236bda.webp",
        alt: "Specly early-preview gadget search interface",
        width: 390,
        height: 844
      }
    ],
    description: "A gadget-comparison project designed to explain specifications and trade-offs.",
    problem: "Comparing gadgets can require checking specification details and understanding which trade-offs matter for a particular choice.",
    solution: "A comparison interface is being developed to bring product specifications and trade-offs into a more understandable view.",
    contribution: "The public FrpBoy project page publishes this project's preview screenshots and status notes. No public source repository is linked in the audited page, so implementation stack and dependency claims are intentionally omitted.",
    impact: "The project is in development. Product prices and specifications should be checked with retailers before buying; no price freshness or comparison-accuracy claim is made.",
    architecture: "The public page identifies a web interface at specly-app.frpboy.in. Source code, comparison data providers, framework and dependencies are not disclosed.",
    highlight: "A gadget-comparison prototype that explains trade-offs while directing visitors to verify retailer data.",
    links: {
      live: "https://specly-app.frpboy.in/",
      liveLabel: "Open app"
    }
  },
  {
    id: "truebite",
    title: "Truebite",
    subtitle: "A food review app for finding places worth eating at",
    role: "Project maintainer",
    category: "independent",
    status: "Pre-release",
    screenshotLayout: "rail",
    tech: [],
    screenshots: [
      {
        src: "/projects/truebite/user-feed-fries.webp",
        alt: "Find your next craving. A loaded-fries review in the food feed.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-feed-biryani.webp",
        alt: "Food worth exploring. A biryani photo with its first-hand review and rating.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-map-local.webp",
        alt: "Explore the map. A closer map view with restaurant labels and pins.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-map-region.webp",
        alt: "A wider view. Map pins across a wider region. This is a supplied capture, not your live location.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-map-overview.webp",
        alt: "Keep exploring. Another map view with loaded places and clusters.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-post-review.webp",
        alt: "Share your experience. Choose a place, set a rating and write about your visit.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-post-nearby.webp",
        alt: "Start with a place. A review form showing nearby picks in this example.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-post-attachments.webp",
        alt: "Add the details. Review text, optional photos and tags in the posting form.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-saved-review.webp",
        alt: "Save a craving. A bookmarked review in Saved Collections.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-saved-empty.webp",
        alt: "Before your first save. The empty Saved Collections screen before bookmarking a review.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-profile.webp",
        alt: "Your food profile. A profile showing its review count, visit status and quick actions.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-profile-reviews.webp",
        alt: "Your reviews together. Profile collections and recent reviews.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-profile-support.webp",
        alt: "Stats and support. Profile stats, settings and support links.",
        width: 784,
        height: 1599
      },
      {
        src: "/projects/truebite/user-settings.webp",
        alt: "Your preferences. A Settings capture showing example choices, not the app defaults.",
        width: 784,
        height: 1599
      }
    ],
    description: "Truebite is a food review app project: browse food spots, read ratings and see photos from people who ate there. It is in pre-release.",
    problem: "Review apps are easy to scroll and hard to trust. I wanted a food app where the photos and words come from people who actually ate there, and where a rating tells you how much weight to give it.",
    solution: "Truebite opens on a feed of food spots with photos, ratings and short reviews. You can search by venue or dish, explore places on a map, and open a review to see its photos and dishes. Reading needs no account. Posting does.",
    contribution: "I build and run Truebite end to end: the app, its web version, and the help, privacy and terms pages. The screenshots on this page are from the current pre-release build.",
    impact: "Truebite is in pre-release. Today it has the public feed, search, map, review pages, a guest read-only mode and a first-run tour. Reviews show a verified or unverified badge, and trust scores are a signal, not a guarantee.",
    architecture: "The web app lives at trubite.tech/home. The Explore map uses Google Maps. Location is optional for browsing, and a short tour explains the privacy choices up front.",
    highlight: "A food review app for Kerala in pre-release, built around food photos, first-hand reviews and a verified or unverified badge on each review.",
    links: {
      live: "https://trubite.tech/home",
      liveLabel: "Open app"
    }
  },
  
  {
    id: "racecheck",
    title: "racecheck",
    subtitle: "Race endpoints, pick the fastest healthy one",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "HTTP", "Structured concurrency"],
    description: "A parallel endpoint racer built in Blood, the agent-first language from Kit Langton at Anomaly, the OpenCode team. It probes regions, mirrors or providers in parallel and reports the fastest healthy one.",
    problem: "Choosing between similar API endpoints, regions or mirrors usually means manual pings and guesswork.",
    solution: "Probe endpoints in parallel with timeouts, rounds and median latency, rank healthy ones first, and print the winner as a table, JSON, CSV or a single URL for scripts.",
    contribution: "Designed and built the Blood CLI, browser companion, installer, CI and release in one morning, with stub-client tests that touch no network.",
    impact: "Blood is early pre-alpha and its TLS is unaudited, so racecheck is a developer utility for public health endpoints, not a production dependency.",
    architecture: "Blood native CLI with explicit http.Client effect, structured concurrency, deterministic and property tests, plus a browser companion that probes from the visitor's own network.",
    highlight: "Effects, deterministic races and property tests, in a real shipped tool.",
    links: { github: "https://github.com/frpboy/racecheck", live: "https://racecheck.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/racecheck-building-endpoint-racer-in-blood" },
  },

  {
    id: "certwatch",
    title: "certwatch",
    subtitle: "TLS certificate expiry, checked in parallel",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "TLS", "Structured concurrency"],
    description: "A parallel TLS certificate checker built in Blood. It checks up to 50 hosts for expiry, chain and protocol details, with declared network effects.",
    problem: "Certificates expire quietly, and checking many hosts one by one is slow and easy to forget.",
    solution: "Check hosts in parallel, report days remaining with issuer and suite details, and exit non-zero when a certificate is close to expiry.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with fake-service tests that touch no network.",
    impact: "Blood is early pre-alpha and its TLS is unaudited, so certwatch is a developer utility for public expiry checks, not a production dependency.",
    architecture: "Blood native CLI with explicit network effects, structured concurrency, deterministic and property tests, plus a browser companion.",
    highlight: "Declared effects and parallel checks, in a real shipped tool.",
    links: { github: "https://github.com/frpboy/certwatch", live: "https://certwatch.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-tools-in-blood" }
  },
  {
    id: "linkrot",
    title: "linkrot",
    subtitle: "Find broken links in Markdown",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "HTTP", "Structured concurrency"],
    description: "A broken-link checker for Markdown built in Blood. It extracts links, checks them in parallel and reports the source of every failure.",
    problem: "Documentation links rot silently, and manual checking does not scale past a few pages.",
    solution: "Extract Markdown links, probe them with HEAD and fall back to GET, and report each broken link with its source file.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with stub-client tests that touch no network.",
    impact: "Blood is early pre-alpha, so linkrot is a developer utility for documentation checks, not a production dependency.",
    architecture: "Blood native CLI with explicit http.Client effects, structured concurrency, deterministic and property tests, plus a browser companion.",
    highlight: "Effects, deterministic concurrency and property tests, in a real shipped tool.",
    links: { github: "https://github.com/frpboy/linkrot", live: "https://linkrot.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-tools-in-blood" }
  },
  {
    id: "envdoctor",
    title: "envdoctor",
    subtitle: "Audit .env files without printing secrets",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "Security", "Property tests"],
    description: "A .env auditor built in Blood that reports missing, duplicate and malformed keys. Its findings have no value field, so it cannot print a secret.",
    problem: "Auditing environment files usually means printing them, which leaks the very secrets being checked.",
    solution: "Parse .env files and report key-level findings only, with no value field anywhere in the output type.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with in-memory filesystem and property tests.",
    impact: "Blood is early pre-alpha, so envdoctor is a developer utility for local audits, not a production dependency.",
    architecture: "Blood native CLI with declared filesystem effects, MemFs-backed tests and a property test that secrets never appear in output.",
    highlight: "A secret leak made impossible by the output type, not by care.",
    links: { github: "https://github.com/frpboy/envdoctor", live: "https://envdoctor.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-tools-in-blood" }
  },
  {
    id: "dupcheck",
    title: "dupcheck",
    subtitle: "Find duplicate files, never delete them",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "BLAKE3", "Filesystem"],
    description: "A duplicate-file finder built in Blood. It groups files by size, confirms with BLAKE3 hashes, and never deletes anything.",
    problem: "Duplicate files waste space, but tools that delete them are one bug away from data loss.",
    solution: "Group by size first, hash only the candidates with BLAKE3, and report duplicate groups for a human to act on.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with in-memory filesystem tests.",
    impact: "Blood is early pre-alpha, so dupcheck is a developer utility for local cleanup, not a production dependency.",
    architecture: "Blood native CLI with declared filesystem effects, size-then-hash grouping and deterministic tests.",
    highlight: "Finds duplicates and structurally cannot delete them.",
    links: { github: "https://github.com/frpboy/dupcheck", live: "https://dupcheck.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-tools-in-blood" }
  },
  {
    id: "loglens",
    title: "loglens",
    subtitle: "Local log analysis that stays local",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "Logs", "Pure core"],
    description: "A local log analyser built in Blood. It counts levels and messages and finds the busiest hour, without sending logs anywhere.",
    problem: "Log files often contain sensitive data, yet quick analysis usually means uploading them to a service.",
    solution: "Analyse logs locally with a pure core: level and message counts, top messages and the busiest hour.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with deterministic tests over the pure core.",
    impact: "Blood is early pre-alpha, so loglens is a developer utility for local analysis, not a production dependency.",
    architecture: "Blood native CLI with a pure analysis core, declared filesystem effects at the edge and deterministic tests.",
    highlight: "Useful log counts with no upload, by construction.",
    links: { github: "https://github.com/frpboy/loglens", live: "https://loglens.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-tools-in-blood" }
  },
  {
    id: "exifscrub",
    title: "exifscrub",
    subtitle: "Strip photo metadata before sharing",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "Privacy", "Filesystem"],
    description: "A photo metadata scrubber built in Blood. It removes EXIF, XMP and IPTC data from JPEG and PNG files before sharing, with a check mode that reports first.",
    problem: "Photos carry GPS coordinates, camera serials and timestamps that leak when files are shared as-is.",
    solution: "Strip metadata segments locally, in place or to a clean copy, and report exactly what was removed.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with 7 deterministic tests.",
    impact: "Blood is pre-alpha (0.0.28), so exifscrub v0.1.0 is a developer utility, not a production dependency.",
    architecture: "Blood native CLI with declared filesystem effects and segment-level parsing, no pixel re-encoding.",
    highlight: "Privacy by removal, verified by a check mode before anything is written.",
    links: { github: "https://github.com/frpboy/exifscrub", live: "https://exifscrub.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-blood-tools-exifscrub-apidiff-sqllint-a11ycheck-depage" },
  },
  {
    id: "apidiff",
    title: "apidiff",
    subtitle: "OpenAPI breaking-change checker",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "OpenAPI", "Fake-service tests"],
    description: "An OpenAPI contract differ built in Blood. It classifies changes between two specs as breaking, warning or safe, for CI gating.",
    problem: "API contracts break clients silently when specs change without a breaking-change review.",
    solution: "Compare paths, operations, parameters and schemas, then fail CI on breaking changes when asked.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with 8 tests including fake-service fixtures.",
    impact: "Blood is pre-alpha (0.0.28), so apidiff v0.1.0 is a developer utility, not a production dependency.",
    architecture: "Blood native CLI with a pure diff core over parsed OpenAPI documents and declared file effects.",
    highlight: "Breaking changes named before clients find them.",
    links: { github: "https://github.com/frpboy/apidiff", live: "https://apidiff.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-blood-tools-exifscrub-apidiff-sqllint-a11ycheck-depage" },
  },
  {
    id: "sqllint",
    title: "sqllint",
    subtitle: "Dangerous SQL migration scanner",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "SQL", "CI"],
    description: "A SQL migration scanner built in Blood. It flags DROP, TRUNCATE and unguarded DELETE or UPDATE statements before they reach production.",
    problem: "One careless migration statement can drop a table or rewrite every row, and review rarely catches all of them.",
    solution: "Scan migration files statement by statement and report file, line and severity with a CI threshold.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with 10 rule tests.",
    impact: "Blood is pre-alpha (0.0.28), so sqllint v0.1.0 is a developer utility, not a production dependency.",
    architecture: "Blood native CLI with declared filesystem effects and a deterministic rule engine over statements.",
    highlight: "The dangerous statements, listed before the deploy.",
    links: { github: "https://github.com/frpboy/sqllint", live: "https://sqllint.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-blood-tools-exifscrub-apidiff-sqllint-a11ycheck-depage" },
  },
  {
    id: "a11ycheck",
    title: "a11ycheck",
    subtitle: "Accessibility checks in parallel",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "Accessibility", "Structured concurrency"],
    description: "A parallel accessibility checker built in Blood. It fetches pages concurrently and checks static HTML for common mechanical failures.",
    problem: "Missing alt text, unlabelled inputs and skipped headings ship constantly because checking pages by hand does not scale.",
    solution: "Fan out fetches with structured concurrency and report per-URL findings with a CI-friendly exit code.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with 9 fake-service tests.",
    impact: "Blood is pre-alpha (0.0.28), so a11ycheck v0.1.0 is a developer utility, not a production dependency.",
    architecture: "Blood native CLI with explicit HTTP effects, structured concurrency and fake-service tests.",
    highlight: "Mechanical accessibility failures, checked across pages in parallel.",
    links: { github: "https://github.com/frpboy/a11ycheck", live: "https://a11ycheck.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-blood-tools-exifscrub-apidiff-sqllint-a11ycheck-depage" },
  },
  {
    id: "depage",
    title: "depage",
    subtitle: "Dependency age and staleness",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "Dependencies", "Structured concurrency"],
    description: "A dependency staleness reporter built in Blood. It reads package manifests and reports how old each pinned version is.",
    problem: "Dependencies age quietly until an upgrade becomes a migration, and nobody tracks the age signal.",
    solution: "Look up publish dates concurrently across npm, crates.io and PyPI, then bucket age from fresh to ancient.",
    contribution: "Designed and built the Blood CLI, browser companion, CI and release, with 10 fake-service tests.",
    impact: "Blood is pre-alpha (0.0.28), so depage v0.1.0 is a developer utility, not a production dependency.",
    architecture: "Blood native CLI with explicit HTTP effects, structured concurrency and faked registries in tests.",
    highlight: "Staleness made visible before it becomes a migration.",
    links: { github: "https://github.com/frpboy/depage", live: "https://depage.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/five-more-blood-tools-exifscrub-apidiff-sqllint-a11ycheck-depage" },
  },
  {
    id: "bloodpulse",
    title: "bloodpulse",
    subtitle: "Self-hosted uptime monitor in one Blood binary",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "HTTP", "Structured concurrency"],
    description: "A self-hosted, Kuma-style uptime monitor in one Blood binary: HTTP, TCP, DNS, ping, keyword, JSON, push, Docker and Steam monitors with a dashboard, status page, badges, metrics and webhook alerts.",
    problem: "Uptime monitoring usually means a hosted service or a heavy self-hosted stack with a database to maintain.",
    solution: "Run one Blood binary: independent monitor loops, JSONL history, a public status page, SVG badges, Prometheus metrics and webhook-only notifications.",
    contribution: "Designed and built the clean-room Blood service, dashboard, status page, release and live deployment, with 11 tests passing.",
    impact: "Pre-alpha v0.1.0 with no authentication yet, so it belongs on a trusted network or behind a reverse proxy.",
    architecture: "Blood 0.0.28 native binary, structured concurrency per monitor, JSONL persistence, webhook notifications, no database.",
    highlight: "A Kuma-style monitor, clean-room, in a single Blood binary.",
    links: { github: "https://github.com/frpboy/bloodpulse", live: "https://bloodpulse.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/bloodpulse-uptime-monitor-in-blood" }
  },
  {
    id: "treepulse",
    title: "treepulse",
    subtitle: "Disk treemap that never deletes",
    role: "Creator",
    category: "tool",
    status: "Live deployment",
    tech: ["Blood", "CLI", "Treemap", "Structured concurrency"],
    description: "A clean-room WinDirStat-style disk usage treemap built in Blood. Parallel scan, squarified treemap, terminal report and a local serve UI. Report only: it never deletes.",
    problem: "Disk tools that clean up can delete the wrong thing, and MFT-based scanners are platform-specific.",
    solution: "Walk directories in parallel with a bounded worker pool, aggregate sizes, and render a treemap plus largest-entries report. No MFT parsing and no deletion path.",
    contribution: "Designed and built the clean-room Blood CLI, treemap UI, release and live deployment, with 7 tests passing.",
    impact: "Blood is pre-alpha (0.0.28), so treepulse v0.1.0 is a developer utility, not a production dependency.",
    architecture: "Blood 0.0.28 native binary, structured concurrency for scanning, squarified treemap layout, local HTTP serve mode.",
    highlight: "See what fills the disk. Delete nothing by accident.",
    links: { github: "https://github.com/frpboy/treepulse", live: "https://treepulse.frpboy.in", liveLabel: "Live demo", documentation: "https://frpboy.in/blog/treepulse-disk-treemap-in-blood" },
  },
];
