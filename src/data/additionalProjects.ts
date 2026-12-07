import type { Project } from "./projects";

export const additionalProjects: Project[] = [
  {
    slug: "cinema-booking",
    title: "Cinema Booking System",
    category: "Booking software",
    summary: "Reserve cinema seats, cancel a booking and track simulated refunds through a browser interface.",
    problem: "A reservation needs to keep seat availability and payment records in sync, including when a payment or cancellation fails.",
    role: "Implemented the Python booking service, browser interface and integration tests.",
    features: [
      "Screenings and seat availability",
      "Booking and cancellation",
      "JSON persistence and integration tests"
    ],
    stack: [
      "Python",
      "JavaScript",
      "unittest"
    ],
    challenges: "The booking service rolls back reservations on payment failure so seats remain available.",
    github: "https://github.com/AdisHuqi/CinemaBookingSystem",
    accent: "violet",
    gallery: [
      {
        title: "Project overview",
        description: "Cover from the public project repository.",
        images: [
          {
            src: "/images/project-covers/cinema-booking.webp",
            alt: "Cinema seating chart"
          }
        ]
      }
    ]
  },
  {
    slug: "orbit-torus",
    title: "Orbit Torus",
    category: "Computer graphics",
    summary: "An interactive OpenGL scene with a rotating wireframe torus, a cube and a star field.",
    problem: "Explore how camera position, fog and moving light affect the perception of depth.",
    role: "Built the rendering loop and camera controls in C++.",
    features: [
      "Mouse-driven rotation",
      "Keyboard and scroll zoom",
      "Animated geometry and lighting"
    ],
    stack: [
      "C++",
      "OpenGL",
      "GLUT"
    ],
    challenges: "Camera rotation and zoom must compose with the animation so the viewer can inspect moving geometry.",
    github: "https://github.com/AdisHuqi/OpenGl",
    accent: "cyan",
    gallery: [
      {
        title: "Project overview",
        description: "Cover from the public project repository.",
        images: [
          {
            src: "/images/project-covers/orbit-torus.webp",
            alt: "Wireframe torus illustration"
          }
        ]
      }
    ]
  },
  {
    slug: "oval-arena",
    title: "Oval Arena FPS",
    category: "Multiplayer game",
    summary: "A first-person arena game with training mode, private two-player lobbies and an Electron desktop client.",
    problem: "Let two players join the same arena from separate clients using a short lobby code.",
    role: "Built the game client, WebSocket lobby server and Electron wrapper.",
    features: [
      "Training mode",
      "Private multiplayer lobbies",
      "Windows desktop packaging"
    ],
    stack: [
      "JavaScript",
      "Node.js",
      "WebSockets",
      "Electron"
    ],
    challenges: "The server coordinates lobby membership and game updates while each client handles its own controls and display.",
    github: "https://github.com/AdisHuqi/small-game-1v1",
    accent: "violet",
    gallery: [
      {
        title: "Project overview",
        description: "Cover from the public project repository.",
        images: [
          {
            src: "/images/project-covers/oval-arena.webp",
            alt: "Oval arena illustration"
          }
        ]
      }
    ]
  },
  {
    slug: "smart-campus",
    title: "Smart Campus Event Management",
    category: "Project planning",
    summary: "A six-sprint Scrum case study for a campus event platform, from the initial backlog to weekly delivery plans.",
    problem: "Translate student and organizer needs into a realistic six-week plan.",
    role: "Organized project goals, epics and sprint backlogs using GitHub planning tools.",
    features: [
      "Product backlog",
      "Weekly sprint goals",
      "Kanban workflow"
    ],
    stack: [
      "Scrum",
      "GitHub Issues",
      "GitHub Projects"
    ],
    challenges: "Each sprint balances new work across event discovery, registration and notifications.",
    github: "https://github.com/AdisHuqi/smart-campus-event-management",
    accent: "amber",
    gallery: [
      {
        title: "Project overview",
        description: "Cover from the public project repository.",
        images: [
          {
            src: "/images/project-covers/smart-campus.webp",
            alt: "Campus project sprint board illustration"
          }
        ]
      }
    ]
  },
  {
    slug: "engineering-portfolio",
    title: "Engineering Portfolio",
    category: "Personal website",
    summary: "The site you are browsing brings together software projects, screenshots and public repositories.",
    problem: "Give visitors a short path from a project overview to its implementation and public materials.",
    role: "Built the React portfolio, project directory and animated ride illustration.",
    features: [
      "Project case studies",
      "Image galleries",
      "Public CV"
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite"
    ],
    challenges: "The same project data powers the work index, detail pages and links between projects.",
    github: "https://github.com/AdisHuqi/adis-huqi-portfolio",
    accent: "blue",
    gallery: [
      {
        title: "Project overview",
        description: "Cover from the public project repository.",
        images: [
          {
            src: "/images/project-covers/engineering-portfolio.webp",
            alt: "Adis Huqi portfolio cover"
          }
        ]
      }
    ]
  }
];
