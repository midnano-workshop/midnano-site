import type { ConferenceConfig, ConferenceLink } from "@/data/conference";

type ThemeVariableMap = Record<string, string>;
type PaletteName = "palette-a" | "palette-b" | "palette-c";

export type MeetingThemeConfig = {
  layoutVariant?: string;
  fonts?: {
    body?: string;
    display?: string;
  };
  root?: ThemeVariableMap;
  light?: ThemeVariableMap;
  lightPalettes?: Partial<Record<PaletteName, ThemeVariableMap>>;
  heroArt?: {
    rotatingSvg?: string;
    orbitingSvg?: string;
  };
};

export type MeetingPhotoConfig = {
  webSrc: string;
  fullSrc?: string;
  alt: string;
  title?: string;
  description?: string;
};

export type MeetingArchiveConfig = {
  year: number;
  status: "past" | "current" | "upcoming";
  dateLabel: string;
  locationLabel: string;
  venueLabel?: string;
  summary: string;
};

export type MeetingPageConfig = {
  overview: string;
  program?: string;
  photo?: string;
  labs?: string;
  location?: string;
  extras?: ConferenceLink[];
};

export type MeetingOrganizerConfig = {
  hostName: string;
  hostLabName?: string;
  hostLabUrl: string;
};

export type MeetingConfig = {
  slug: string;
  title: string;
  shortTitle?: string;
  conference: ConferenceConfig;
  archive: MeetingArchiveConfig;
  organizer: MeetingOrganizerConfig;
  theme: MeetingThemeConfig;
  pages: MeetingPageConfig;
  photo?: MeetingPhotoConfig;
};

const meeting2026Conference: ConferenceConfig = {
  title: "MiDNAno: the Midwest DNA Nanotech Workshop",
  description: "First annual workshop hosted at Carlos Castro at Ohio State",
  lang: "en",
  tz: "-04:00",
  venue: {
    name: "The Ohio State University",
    address: ["Scott Laboratory, 201 E 19th Ave", "Columbus, OH 43210", "United States"],
    map_embed_url:
      "https://www.google.com/maps?q=Scott+Laboratory,+201+E+19th+Ave,+Columbus,+OH+43210&output=embed"
  },
  navigation: {
    links: [
      { name: "Program", relative_url: "/program/" },
      { name: "Group Photo", relative_url: "/photo/" },
      { name: "Labs & Universities", relative_url: "/labs/" },
      { name: "Location", relative_url: "/location/" }
    ],
    logo: {
      name: "AstroConf Org",
      url: "https://astro.build"
    }
  },
  talks: {
    tracks: [
      { name: "Platform", color: "indigo" },
      { name: "Content", color: "amber" },
      { name: "Experience", color: "teal" }
    ],
    tags: [
      { name: "Keynote", icon: "star" },
      { name: "Workshop", icon: "hammer" },
      { name: "Recording", icon: "video" }
    ]
  },
  homepage: {
    date: "July 27-28, 2026",
    location: "Columbus, OH",
    intro:
      "Workshop brings together the regional community of nucleic acid nanotechnology researchers for an informal and trainee-focused meeting.",
    cta: [
      { name: "See Program", relative_url: "/program/" },
      { name: "Labs & Universities", relative_url: "/labs/" }
    ]
  }
};

export const meetings: MeetingConfig[] = [
  {
    slug: "2026-columbus",
    title: "MiDNAno 2026",
    shortTitle: "MiDNAno 2026",
    conference: meeting2026Conference,
    archive: {
      year: 2026,
      status: "current",
      dateLabel: "July 27-28, 2026",
      locationLabel: "Columbus, OH",
      venueLabel: "The Ohio State University",
      summary:
        "The inaugural MiDNAno workshop brought together regional DNA nanotechnology researchers for a trainee-focused two-day program at Ohio State."
    },
    organizer: {
      hostName: "Prof. Carlos Castro",
      hostLabName: "Nanobiomaterials Laboratory",
      hostLabUrl: "https://mae.osu.edu/nbl"
    },
    theme: {
      layoutVariant: "constellation",
      fonts: {
        body: "\"Sora\", \"Avenir Next\", \"Segoe UI\", sans-serif",
        display: "\"Space Grotesk\", \"Avenir Next Condensed\", \"Arial Narrow\", sans-serif"
      },
      root: {
        "--bg": "#09111f",
        "--surface": "rgba(11, 19, 34, 0.88)",
        "--text": "#f3f7ff",
        "--muted": "#b6c2d9",
        "--line": "rgba(214, 227, 255, 0.16)",
        "--brand": "#7dd3fc",
        "--brand-2": "#f59e0b",
        "--shadow": "0 22px 60px rgba(0, 0, 0, 0.35)",
        "--radius": "22px",
        "--header-bg": "rgba(5, 9, 19, 0.78)",
        "--button-text": "#08111d",
        "--bg-top-glow": "rgba(14, 165, 233, 0.18)",
        "--bg-side-glow": "rgba(245, 158, 11, 0.14)",
        "--bg-gradient-start": "#0b1325",
        "--bg-gradient-end": "#050913"
      },
      light: {
        "--bg": "#f5f0e6",
        "--surface": "rgba(255, 252, 246, 0.88)",
        "--text": "#18212e",
        "--muted": "#49596d",
        "--line": "rgba(24, 33, 46, 0.14)",
        "--brand": "#0f766e",
        "--brand-2": "#b45309",
        "--shadow": "0 18px 48px rgba(27, 37, 52, 0.12)",
        "--header-bg": "rgba(245, 240, 230, 0.8)",
        "--button-text": "#f8fafc",
        "--bg-top-glow": "rgba(8, 145, 178, 0.12)",
        "--bg-side-glow": "rgba(249, 115, 22, 0.10)",
        "--bg-gradient-start": "#fcfeff",
        "--bg-gradient-end": "#edf4fb"
      },
      lightPalettes: {
        "palette-a": {
          "--bg": "#f4f7fb",
          "--surface": "rgba(255, 255, 255, 0.9)",
          "--text": "#162033",
          "--muted": "#4a6077",
          "--line": "rgba(22, 32, 51, 0.14)",
          "--brand": "#0891b2",
          "--brand-2": "#f97316",
          "--shadow": "0 18px 48px rgba(20, 37, 63, 0.12)",
          "--header-bg": "rgba(244, 247, 251, 0.84)",
          "--button-text": "#f8fafc",
          "--bg-top-glow": "rgba(8, 145, 178, 0.12)",
          "--bg-side-glow": "rgba(249, 115, 22, 0.10)",
          "--bg-gradient-start": "#fcfeff",
          "--bg-gradient-end": "#edf4fb"
        },
        "palette-b": {
          "--bg": "#f7fbff",
          "--surface": "rgba(255, 255, 255, 0.92)",
          "--text": "#18213d",
          "--muted": "#4f5e86",
          "--line": "rgba(24, 33, 61, 0.14)",
          "--brand": "#2563eb",
          "--brand-2": "#eab308",
          "--shadow": "0 18px 48px rgba(36, 64, 122, 0.12)",
          "--header-bg": "rgba(247, 251, 255, 0.86)",
          "--button-text": "#f8fafc",
          "--bg-top-glow": "rgba(37, 99, 235, 0.14)",
          "--bg-side-glow": "rgba(234, 179, 8, 0.12)",
          "--bg-gradient-start": "#fcfdff",
          "--bg-gradient-end": "#eef6ff"
        },
        "palette-c": {
          "--bg": "#fff8f3",
          "--surface": "rgba(255, 255, 255, 0.9)",
          "--text": "#202030",
          "--muted": "#64556a",
          "--line": "rgba(32, 32, 48, 0.14)",
          "--brand": "#0f766e",
          "--brand-2": "#ea580c",
          "--shadow": "0 18px 48px rgba(55, 37, 37, 0.12)",
          "--header-bg": "rgba(255, 248, 243, 0.86)",
          "--button-text": "#f8fafc",
          "--bg-top-glow": "rgba(15, 118, 110, 0.12)",
          "--bg-side-glow": "rgba(234, 88, 12, 0.12)",
          "--bg-gradient-start": "#fffdf9",
          "--bg-gradient-end": "#fff0e5"
        }
      },
      heroArt: {
        rotatingSvg: "/images/backbone-tet2.svg",
        orbitingSvg: "/images/backbone-icosa2.svg"
      }
    },
    pages: {
      overview: "/meetings/2026-columbus/",
      program: "/program/",
      photo: "/photo/",
      labs: "/labs/",
      location: "/location/"
    },
    photo: {
      webSrc: "/images/miDNAno2026_group_2_web.jpg",
      fullSrc: "/images/miDNAno2026_group_2.jpg",
      alt: "Group photo from the MiDNAno 2026 workshop",
      title: "MiDNAno 2026 Group Photo",
      description:
        "Participants, collaborators, and guests gathered in Columbus for the inaugural MiDNAno workshop."
    }
  },
  {
    slug: "2027-cleveland",
    title: "MiDNAno 2027",
    shortTitle: "MiDNAno 2027",
    conference: {
      title: "MiDNAno: the Midwest DNA Nanotech Workshop",
      description: "Upcoming annual workshop hosted by Prof. Divita Mathur at Case Western Reserve University",
      lang: "en",
      tz: "-04:00",
      venue: {
        name: "Case Western Reserve University",
        address: ["Cleveland, OH", "United States"]
      },
      navigation: {
        links: [],
        logo: {
          name: "AstroConf Org",
          url: "https://astro.build"
        }
      },
      talks: {
        tracks: [],
        tags: []
      },
      homepage: {
        date: "Summer 2027",
        location: "Cleveland, OH",
        intro:
          "The next MiDNAno workshop is planned for Summer 2027, hosted by Prof. Divita Mathur at Case Western Reserve University.",
        cta: []
      }
    },
    archive: {
      year: 2027,
      status: "upcoming",
      dateLabel: "Summer 2027",
      locationLabel: "Cleveland, OH",
      venueLabel: "Case Western Reserve University",
      summary:
        "The next planned MiDNAno meeting will be hosted by Prof. Divita Mathur at Case Western Reserve University in Cleveland."
    },
    organizer: {
      hostName: "Prof. Divita Mathur",
      hostLabName: "Mathur Nano Lab",
      hostLabUrl: "https://www.mathurnanolab.com/"
    },
    theme: {
      layoutVariant: "preview",
      fonts: {
        body: "\"Sora\", \"Avenir Next\", \"Segoe UI\", sans-serif",
        display: "\"Space Grotesk\", \"Avenir Next Condensed\", \"Arial Narrow\", sans-serif"
      },
      root: {
        "--bg": "#101626",
        "--surface": "rgba(18, 24, 42, 0.86)",
        "--text": "#f4f7ff",
        "--muted": "#b8c3da",
        "--line": "rgba(206, 220, 255, 0.18)",
        "--brand": "#9dd6ff",
        "--brand-2": "#ff9f5a",
        "--shadow": "0 24px 64px rgba(0, 0, 0, 0.34)",
        "--radius": "22px",
        "--header-bg": "rgba(11, 15, 28, 0.8)",
        "--button-text": "#08111d",
        "--bg-top-glow": "rgba(81, 150, 255, 0.16)",
        "--bg-side-glow": "rgba(255, 159, 90, 0.12)",
        "--bg-gradient-start": "#0d1424",
        "--bg-gradient-end": "#050912"
      },
      light: {
        "--bg": "#f7f3ee",
        "--surface": "rgba(255, 252, 248, 0.9)",
        "--text": "#1e2432",
        "--muted": "#59657a",
        "--line": "rgba(30, 36, 50, 0.14)",
        "--brand": "#0f6b78",
        "--brand-2": "#c9681c",
        "--shadow": "0 18px 48px rgba(36, 42, 58, 0.12)",
        "--header-bg": "rgba(247, 243, 238, 0.84)",
        "--button-text": "#f8fafc",
        "--bg-top-glow": "rgba(15, 107, 120, 0.10)",
        "--bg-side-glow": "rgba(201, 104, 28, 0.10)",
        "--bg-gradient-start": "#fffdfb",
        "--bg-gradient-end": "#efe6db"
      }
    },
    pages: {
      overview: "/meetings/2027-cleveland/"
    }
  }
];

export const currentMeeting = meetings.find((meeting) => meeting.archive.status === "current") ?? meetings[0];

export function getMeetingBySlug(slug: string) {
  return meetings.find((meeting) => meeting.slug === slug);
}

export function getMeetings() {
  return [...meetings].sort((a, b) => b.archive.year - a.archive.year);
}

export function getUpcomingMeeting() {
  return getMeetings().find((meeting) => meeting.archive.status === "upcoming");
}

export function getMeetingPageLinks(meeting: MeetingConfig) {
  const links: Array<{ label: string; href: string }> = [{ label: "Overview", href: meeting.pages.overview }];

  if (meeting.pages.program) links.push({ label: "Program", href: meeting.pages.program });
  if (meeting.pages.photo) links.push({ label: "Group Photo", href: meeting.pages.photo });
  if (meeting.pages.labs) links.push({ label: "Labs & Universities", href: meeting.pages.labs });
  if (meeting.pages.location) links.push({ label: "Location", href: meeting.pages.location });

  return links;
}

export function getNavigationLinks(meeting: MeetingConfig) {
  const hasMeetingsLink = meeting.conference.navigation.links.some((link) => link.relative_url === "/meetings/");
  if (hasMeetingsLink) return meeting.conference.navigation.links;

  return [...meeting.conference.navigation.links, { name: "Meetings", relative_url: "/meetings/" }];
}

function serializeVariableMap(vars: ThemeVariableMap) {
  return Object.entries(vars)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join("\n");
}

export function buildMeetingThemeCss(meeting: MeetingConfig) {
  const sections: string[] = [];

  if (meeting.theme.fonts?.body || meeting.theme.fonts?.display || meeting.theme.root) {
    const rootVars = {
      ...(meeting.theme.fonts?.body ? { "--font-body": meeting.theme.fonts.body } : {}),
      ...(meeting.theme.fonts?.display ? { "--font-display": meeting.theme.fonts.display } : {}),
      ...(meeting.theme.root ?? {})
    };
    sections.push(`:root {\n${serializeVariableMap(rootVars)}\n}`);
  }

  if (meeting.theme.light) {
    sections.push(`:root[data-theme="light"] {\n${serializeVariableMap(meeting.theme.light)}\n}`);
  }

  for (const [palette, vars] of Object.entries(meeting.theme.lightPalettes ?? {})) {
    if (!vars) continue;
    sections.push(`:root[data-theme="light"][data-light-palette="${palette}"] {\n${serializeVariableMap(vars)}\n}`);
  }

  return sections.join("\n");
}
