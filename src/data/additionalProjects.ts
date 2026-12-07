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
        title: "Booking desk",
        description: "The Python application running locally with demonstration screenings and bookings.",
        images: [
          {
            src: "/images/project-screenshots/cinema-desk.webp",
            alt: "Booking desk with screening, reservation and seat availability forms"
          },
          {
            src: "/images/project-screenshots/cinema-screenings.webp",
            alt: "Screenings table showing capacity, reserved seats and availability"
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
        title: "Rendered scene",
        description: "Two camera views captured from the C++ application\u2019s OpenGL framebuffer.",
        images: [
          {
            src: "/images/project-screenshots/orbit-front.webp",
            alt: "Wireframe torus and cube rotating in front of the sphere grid"
          },
          {
            src: "/images/project-screenshots/orbit-rotated.webp",
            alt: "A second view of the torus and cube after a camera rotation"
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
        title: "Inside the arena",
        description: "The browser client running against a local multiplayer server.",
        images: [
          {
            src: "/images/project-screenshots/arena-training.webp",
            alt: "First-person view inside the training arena with the player HUD"
          },
          {
            src: "/images/project-screenshots/arena-lobby.webp",
            alt: "Multiplayer menu for creating or joining a private lobby"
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
        title: "Sprint planning",
        description: "The public GitHub milestones and a registration story from the campus event backlog.",
        images: [
          {
            src: "/images/project-screenshots/campus-sprints.webp",
            alt: "Sprint milestones for registration, profiles, discovery and notifications"
          },
          {
            src: "/images/project-screenshots/campus-registration.webp",
            alt: "Registration user story with acceptance criteria, story points and labels"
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
        title: "Portfolio pages",
        description: "Desktop views of the site\u2019s landing page, project detail layout and author profile.",
        images: [
          {
            src: "/images/project-screenshots/portfolio-home.webp",
            alt: "Portfolio landing page with the animated ASIS ride demonstration"
          },
          {
            src: "/images/project-screenshots/portfolio-case-study.webp",
            alt: "AnticoEvent case study showing the mobile app image gallery"
          },
          {
            src: "/images/project-screenshots/portfolio-about.webp",
            alt: "About page with software engineering background and project experience"
          }
        ]
      }
    ]
  }
];
