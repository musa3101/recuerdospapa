/**
 * ASSETS CONFIGURATION
 *
 * Centralized media configuration for the "Para papá y mamá" web app.
 * Uses optimized WebP assets (thumbs 480px + full 1600px) generated from v1/galeria/assets.
 */

export interface AssetsConfig {
  useRemoteR2: boolean;
  r2BaseUrl: string;
  localBaseUrl: string;

  hero: {
    images: string[];
    image: string;
    alt: string;
  };
  video: {
    src: string;
    poster: string;
    title: string;
  };
  ambientMusic: {
    src: string;
    title: string;
  };
  timeline: {
    event1: string;
    event2: string;
    event3: string;
    event4: string;
  };
  letter: {
    backgroundTexture?: string;
  };
  closing: {
    image: string;
    alt: string;
  };
  gallery: {
    items: Array<{
      id: string;
      image: string;
      caption: string;
    }>;
  };
}

export const ASSETS: AssetsConfig = {
  useRemoteR2: false,
  r2BaseUrl: "https://pub-your-r2-id.r2.dev/recuerdos-papa",
  localBaseUrl: "",

  hero: {
    images: [
      "/assets/images/hero/hero-1.webp",
      "/assets/images/hero/hero-2.webp",
      "/assets/images/hero/hero-3.webp",
      "/assets/images/hero/hero-4.webp",
      "/assets/images/hero/hero-5.webp",
    ],
    image: "/assets/images/hero/hero-1.webp",
    alt: "Family cover photograph for Dad and Mom",
  },

  video: {
    src: "/assets/video/video_recuerdos_papa.mp4",
    poster: "/assets/images/video-poster.webp",
    title: "Unforgettable family memories",
  },

  ambientMusic: {
    src: "/assets/audio/bengali_ambient.mp3",
    title: "Traditional Bengali melody",
  },

  timeline: {
    event1: "/assets/images/timeline/timeline-1.webp",
    event2: "/assets/images/timeline/timeline-2.webp",
    event3: "/assets/images/timeline/timeline-3.webp",
    event4: "/assets/images/timeline/timeline-4.webp",
  },

  letter: {
    backgroundTexture: "",
  },

  closing: {
    image: "/assets/images/closing-cover.webp",
    alt: "Family closing photograph",
  },

  gallery: {
    items: [
      {
            "id": "g-1",
            "image": "/assets/fotos-optimizadas/full/foto-001.webp",
            "caption": "Recuerdo en familia #1"
      },
      {
            "id": "g-2",
            "image": "/assets/fotos-optimizadas/full/foto-002.webp",
            "caption": "Recuerdo en familia #2"
      },
      {
            "id": "g-3",
            "image": "/assets/fotos-optimizadas/full/foto-003.webp",
            "caption": "Recuerdo en familia #3"
      },
      {
            "id": "g-4",
            "image": "/assets/fotos-optimizadas/full/foto-004.webp",
            "caption": "Recuerdo en familia #4"
      },
      {
            "id": "g-5",
            "image": "/assets/fotos-optimizadas/full/foto-005.webp",
            "caption": "Recuerdo en familia #5"
      },
      {
            "id": "g-6",
            "image": "/assets/fotos-optimizadas/full/foto-006.webp",
            "caption": "Recuerdo en familia #6"
      },
      {
            "id": "g-7",
            "image": "/assets/fotos-optimizadas/full/foto-007.webp",
            "caption": "Recuerdo en familia #7"
      },
      {
            "id": "g-8",
            "image": "/assets/fotos-optimizadas/full/foto-008.webp",
            "caption": "Recuerdo en familia #8"
      },
      {
            "id": "g-9",
            "image": "/assets/fotos-optimizadas/full/foto-009.webp",
            "caption": "Recuerdo en familia #9"
      },
      {
            "id": "g-10",
            "image": "/assets/fotos-optimizadas/full/foto-010.webp",
            "caption": "Recuerdo en familia #10"
      },
      {
            "id": "g-11",
            "image": "/assets/fotos-optimizadas/full/foto-011.webp",
            "caption": "Recuerdo en familia #11"
      },
      {
            "id": "g-12",
            "image": "/assets/fotos-optimizadas/full/foto-012.webp",
            "caption": "Recuerdo en familia #12"
      },
      {
            "id": "g-13",
            "image": "/assets/fotos-optimizadas/full/foto-013.webp",
            "caption": "Recuerdo en familia #13"
      },
      {
            "id": "g-14",
            "image": "/assets/fotos-optimizadas/full/foto-014.webp",
            "caption": "Recuerdo en familia #14"
      },
      {
            "id": "g-15",
            "image": "/assets/fotos-optimizadas/full/foto-015.webp",
            "caption": "Recuerdo en familia #15"
      },
      {
            "id": "g-16",
            "image": "/assets/fotos-optimizadas/full/foto-016.webp",
            "caption": "Recuerdo en familia #16"
      },
      {
            "id": "g-17",
            "image": "/assets/fotos-optimizadas/full/foto-017.webp",
            "caption": "Recuerdo en familia #17"
      },
      {
            "id": "g-18",
            "image": "/assets/fotos-optimizadas/full/foto-018.webp",
            "caption": "Recuerdo en familia #18"
      },
      {
            "id": "g-19",
            "image": "/assets/fotos-optimizadas/full/foto-019.webp",
            "caption": "Recuerdo en familia #19"
      },
      {
            "id": "g-20",
            "image": "/assets/fotos-optimizadas/full/foto-020.webp",
            "caption": "Recuerdo en familia #20"
      },
      {
            "id": "g-21",
            "image": "/assets/fotos-optimizadas/full/foto-021.webp",
            "caption": "Recuerdo en familia #21"
      },
      {
            "id": "g-22",
            "image": "/assets/fotos-optimizadas/full/foto-022.webp",
            "caption": "Recuerdo en familia #22"
      },
      {
            "id": "g-23",
            "image": "/assets/fotos-optimizadas/full/foto-023.webp",
            "caption": "Recuerdo en familia #23"
      },
      {
            "id": "g-24",
            "image": "/assets/fotos-optimizadas/full/foto-024.webp",
            "caption": "Recuerdo en familia #24"
      },
      {
            "id": "g-25",
            "image": "/assets/fotos-optimizadas/full/foto-025.webp",
            "caption": "Recuerdo en familia #25"
      },
      {
            "id": "g-26",
            "image": "/assets/fotos-optimizadas/full/foto-026.webp",
            "caption": "Recuerdo en familia #26"
      },
      {
            "id": "g-27",
            "image": "/assets/fotos-optimizadas/full/foto-027.webp",
            "caption": "Recuerdo en familia #27"
      },
      {
            "id": "g-28",
            "image": "/assets/fotos-optimizadas/full/foto-028.webp",
            "caption": "Recuerdo en familia #28"
      },
      {
            "id": "g-29",
            "image": "/assets/fotos-optimizadas/full/foto-029.webp",
            "caption": "Recuerdo en familia #29"
      },
      {
            "id": "g-30",
            "image": "/assets/fotos-optimizadas/full/foto-030.webp",
            "caption": "Recuerdo en familia #30"
      },
      {
            "id": "g-31",
            "image": "/assets/fotos-optimizadas/full/foto-031.webp",
            "caption": "Recuerdo en familia #31"
      },
      {
            "id": "g-32",
            "image": "/assets/fotos-optimizadas/full/foto-032.webp",
            "caption": "Recuerdo en familia #32"
      },
      {
            "id": "g-33",
            "image": "/assets/fotos-optimizadas/full/foto-033.webp",
            "caption": "Recuerdo en familia #33"
      },
      {
            "id": "g-34",
            "image": "/assets/fotos-optimizadas/full/foto-034.webp",
            "caption": "Recuerdo en familia #34"
      },
      {
            "id": "g-35",
            "image": "/assets/fotos-optimizadas/full/foto-035.webp",
            "caption": "Recuerdo en familia #35"
      },
      {
            "id": "g-36",
            "image": "/assets/fotos-optimizadas/full/foto-036.webp",
            "caption": "Recuerdo en familia #36"
      },
      {
            "id": "g-37",
            "image": "/assets/fotos-optimizadas/full/foto-037.webp",
            "caption": "Recuerdo en familia #37"
      },
      {
            "id": "g-38",
            "image": "/assets/fotos-optimizadas/full/foto-038.webp",
            "caption": "Recuerdo en familia #38"
      },
      {
            "id": "g-39",
            "image": "/assets/fotos-optimizadas/full/foto-039.webp",
            "caption": "Recuerdo en familia #39"
      },
      {
            "id": "g-40",
            "image": "/assets/fotos-optimizadas/full/foto-040.webp",
            "caption": "Recuerdo en familia #40"
      },
      {
            "id": "g-41",
            "image": "/assets/fotos-optimizadas/full/foto-041.webp",
            "caption": "Recuerdo en familia #41"
      },
      {
            "id": "g-42",
            "image": "/assets/fotos-optimizadas/full/foto-042.webp",
            "caption": "Recuerdo en familia #42"
      },
      {
            "id": "g-43",
            "image": "/assets/fotos-optimizadas/full/foto-043.webp",
            "caption": "Recuerdo en familia #43"
      },
      {
            "id": "g-44",
            "image": "/assets/fotos-optimizadas/full/foto-044.webp",
            "caption": "Recuerdo en familia #44"
      },
      {
            "id": "g-45",
            "image": "/assets/fotos-optimizadas/full/foto-045.webp",
            "caption": "Recuerdo en familia #45"
      },
      {
            "id": "g-46",
            "image": "/assets/fotos-optimizadas/full/foto-046.webp",
            "caption": "Recuerdo en familia #46"
      },
      {
            "id": "g-47",
            "image": "/assets/fotos-optimizadas/full/foto-047.webp",
            "caption": "Recuerdo en familia #47"
      },
      {
            "id": "g-48",
            "image": "/assets/fotos-optimizadas/full/foto-048.webp",
            "caption": "Recuerdo en familia #48"
      },
      {
            "id": "g-49",
            "image": "/assets/fotos-optimizadas/full/foto-049.webp",
            "caption": "Recuerdo en familia #49"
      },
      {
            "id": "g-50",
            "image": "/assets/fotos-optimizadas/full/foto-050.webp",
            "caption": "Recuerdo en familia #50"
      },
      {
            "id": "g-51",
            "image": "/assets/fotos-optimizadas/full/foto-051.webp",
            "caption": "Recuerdo en familia #51"
      },
      {
            "id": "g-52",
            "image": "/assets/fotos-optimizadas/full/foto-052.webp",
            "caption": "Recuerdo en familia #52"
      },
      {
            "id": "g-53",
            "image": "/assets/fotos-optimizadas/full/foto-053.webp",
            "caption": "Recuerdo en familia #53"
      },
      {
            "id": "g-54",
            "image": "/assets/fotos-optimizadas/full/foto-054.webp",
            "caption": "Recuerdo en familia #54"
      },
      {
            "id": "g-55",
            "image": "/assets/fotos-optimizadas/full/foto-055.webp",
            "caption": "Recuerdo en familia #55"
      },
      {
            "id": "g-56",
            "image": "/assets/fotos-optimizadas/full/foto-056.webp",
            "caption": "Recuerdo en familia #56"
      },
      {
            "id": "g-57",
            "image": "/assets/fotos-optimizadas/full/foto-057.webp",
            "caption": "Recuerdo en familia #57"
      },
      {
            "id": "g-58",
            "image": "/assets/fotos-optimizadas/full/foto-058.webp",
            "caption": "Recuerdo en familia #58"
      },
      {
            "id": "g-59",
            "image": "/assets/fotos-optimizadas/full/foto-059.webp",
            "caption": "Recuerdo en familia #59"
      },
      {
            "id": "g-60",
            "image": "/assets/fotos-optimizadas/full/foto-060.webp",
            "caption": "Recuerdo en familia #60"
      },
      {
            "id": "g-61",
            "image": "/assets/fotos-optimizadas/full/foto-061.webp",
            "caption": "Recuerdo en familia #61"
      },
      {
            "id": "g-62",
            "image": "/assets/fotos-optimizadas/full/foto-062.webp",
            "caption": "Recuerdo en familia #62"
      },
      {
            "id": "g-63",
            "image": "/assets/fotos-optimizadas/full/foto-063.webp",
            "caption": "Recuerdo en familia #63"
      },
      {
            "id": "g-64",
            "image": "/assets/fotos-optimizadas/full/foto-064.webp",
            "caption": "Recuerdo en familia #64"
      },
      {
            "id": "g-65",
            "image": "/assets/fotos-optimizadas/full/foto-065.webp",
            "caption": "Recuerdo en familia #65"
      },
      {
            "id": "g-66",
            "image": "/assets/fotos-optimizadas/full/foto-066.webp",
            "caption": "Recuerdo en familia #66"
      },
      {
            "id": "g-67",
            "image": "/assets/fotos-optimizadas/full/foto-067.webp",
            "caption": "Recuerdo en familia #67"
      },
      {
            "id": "g-68",
            "image": "/assets/fotos-optimizadas/full/foto-068.webp",
            "caption": "Recuerdo en familia #68"
      },
      {
            "id": "g-69",
            "image": "/assets/fotos-optimizadas/full/foto-069.webp",
            "caption": "Recuerdo en familia #69"
      },
      {
            "id": "g-70",
            "image": "/assets/fotos-optimizadas/full/foto-070.webp",
            "caption": "Recuerdo en familia #70"
      },
      {
            "id": "g-71",
            "image": "/assets/fotos-optimizadas/full/foto-071.webp",
            "caption": "Recuerdo en familia #71"
      },
      {
            "id": "g-72",
            "image": "/assets/fotos-optimizadas/full/foto-072.webp",
            "caption": "Recuerdo en familia #72"
      },
      {
            "id": "g-73",
            "image": "/assets/fotos-optimizadas/full/foto-073.webp",
            "caption": "Recuerdo en familia #73"
      },
      {
            "id": "g-74",
            "image": "/assets/fotos-optimizadas/full/foto-074.webp",
            "caption": "Recuerdo en familia #74"
      },
      {
            "id": "g-75",
            "image": "/assets/fotos-optimizadas/full/foto-075.webp",
            "caption": "Recuerdo en familia #75"
      },
      {
            "id": "g-76",
            "image": "/assets/fotos-optimizadas/full/foto-076.webp",
            "caption": "Recuerdo en familia #76"
      },
      {
            "id": "g-77",
            "image": "/assets/fotos-optimizadas/full/foto-077.webp",
            "caption": "Recuerdo en familia #77"
      },
      {
            "id": "g-78",
            "image": "/assets/fotos-optimizadas/full/foto-078.webp",
            "caption": "Recuerdo en familia #78"
      },
      {
            "id": "g-79",
            "image": "/assets/fotos-optimizadas/full/foto-079.webp",
            "caption": "Recuerdo en familia #79"
      },
      {
            "id": "g-80",
            "image": "/assets/fotos-optimizadas/full/foto-080.webp",
            "caption": "Recuerdo en familia #80"
      },
      {
            "id": "g-81",
            "image": "/assets/fotos-optimizadas/full/foto-081.webp",
            "caption": "Recuerdo en familia #81"
      },
      {
            "id": "g-82",
            "image": "/assets/fotos-optimizadas/full/foto-082.webp",
            "caption": "Recuerdo en familia #82"
      },
      {
            "id": "g-83",
            "image": "/assets/fotos-optimizadas/full/foto-083.webp",
            "caption": "Recuerdo en familia #83"
      },
      {
            "id": "g-84",
            "image": "/assets/fotos-optimizadas/full/foto-084.webp",
            "caption": "Recuerdo en familia #84"
      },
      {
            "id": "g-85",
            "image": "/assets/fotos-optimizadas/full/foto-085.webp",
            "caption": "Recuerdo en familia #85"
      },
      {
            "id": "g-86",
            "image": "/assets/fotos-optimizadas/full/foto-086.webp",
            "caption": "Recuerdo en familia #86"
      },
      {
            "id": "g-87",
            "image": "/assets/fotos-optimizadas/full/foto-087.webp",
            "caption": "Recuerdo en familia #87"
      },
      {
            "id": "g-88",
            "image": "/assets/fotos-optimizadas/full/foto-088.webp",
            "caption": "Recuerdo en familia #88"
      },
      {
            "id": "g-89",
            "image": "/assets/fotos-optimizadas/full/foto-089.webp",
            "caption": "Recuerdo en familia #89"
      },
      {
            "id": "g-90",
            "image": "/assets/fotos-optimizadas/full/foto-090.webp",
            "caption": "Recuerdo en familia #90"
      },
      {
            "id": "g-91",
            "image": "/assets/fotos-optimizadas/full/foto-091.webp",
            "caption": "Recuerdo en familia #91"
      },
      {
            "id": "g-92",
            "image": "/assets/fotos-optimizadas/full/foto-092.webp",
            "caption": "Recuerdo en familia #92"
      },
      {
            "id": "g-93",
            "image": "/assets/fotos-optimizadas/full/foto-093.webp",
            "caption": "Recuerdo en familia #93"
      },
      {
            "id": "g-94",
            "image": "/assets/fotos-optimizadas/full/foto-094.webp",
            "caption": "Recuerdo en familia #94"
      },
      {
            "id": "g-95",
            "image": "/assets/fotos-optimizadas/full/foto-095.webp",
            "caption": "Recuerdo en familia #95"
      },
      {
            "id": "g-96",
            "image": "/assets/fotos-optimizadas/full/foto-096.webp",
            "caption": "Recuerdo en familia #96"
      },
      {
            "id": "g-97",
            "image": "/assets/fotos-optimizadas/full/foto-097.webp",
            "caption": "Recuerdo en familia #97"
      },
      {
            "id": "g-98",
            "image": "/assets/fotos-optimizadas/full/foto-098.webp",
            "caption": "Recuerdo en familia #98"
      },
      {
            "id": "g-99",
            "image": "/assets/fotos-optimizadas/full/foto-099.webp",
            "caption": "Recuerdo en familia #99"
      },
      {
            "id": "g-100",
            "image": "/assets/fotos-optimizadas/full/foto-100.webp",
            "caption": "Recuerdo en familia #100"
      },
      {
            "id": "g-101",
            "image": "/assets/fotos-optimizadas/full/foto-101.webp",
            "caption": "Recuerdo en familia #101"
      },
      {
            "id": "g-102",
            "image": "/assets/fotos-optimizadas/full/foto-102.webp",
            "caption": "Recuerdo en familia #102"
      },
      {
            "id": "g-103",
            "image": "/assets/fotos-optimizadas/full/foto-103.webp",
            "caption": "Recuerdo en familia #103"
      },
      {
            "id": "g-104",
            "image": "/assets/fotos-optimizadas/full/foto-104.webp",
            "caption": "Recuerdo en familia #104"
      },
      {
            "id": "g-105",
            "image": "/assets/fotos-optimizadas/full/foto-105.webp",
            "caption": "Recuerdo en familia #105"
      },
      {
            "id": "g-106",
            "image": "/assets/fotos-optimizadas/full/foto-106.webp",
            "caption": "Recuerdo en familia #106"
      },
      {
            "id": "g-107",
            "image": "/assets/fotos-optimizadas/full/foto-107.webp",
            "caption": "Recuerdo en familia #107"
      },
      {
            "id": "g-108",
            "image": "/assets/fotos-optimizadas/full/foto-108.webp",
            "caption": "Recuerdo en familia #108"
      },
      {
            "id": "g-109",
            "image": "/assets/fotos-optimizadas/full/foto-109.webp",
            "caption": "Recuerdo en familia #109"
      },
      {
            "id": "g-110",
            "image": "/assets/fotos-optimizadas/full/foto-110.webp",
            "caption": "Recuerdo en familia #110"
      },
      {
            "id": "g-111",
            "image": "/assets/fotos-optimizadas/full/foto-111.webp",
            "caption": "Recuerdo en familia #111"
      },
      {
            "id": "g-112",
            "image": "/assets/fotos-optimizadas/full/foto-112.webp",
            "caption": "Recuerdo en familia #112"
      },
      {
            "id": "g-113",
            "image": "/assets/fotos-optimizadas/full/foto-113.webp",
            "caption": "Recuerdo en familia #113"
      },
      {
            "id": "g-114",
            "image": "/assets/fotos-optimizadas/full/foto-114.webp",
            "caption": "Recuerdo en familia #114"
      },
      {
            "id": "g-115",
            "image": "/assets/fotos-optimizadas/full/foto-115.webp",
            "caption": "Recuerdo en familia #115"
      }
],
  },
};

<<<<<<< HEAD:web/src/config/assets.ts
/**
 * Helper to resolve the correct URL whether using local files, GitHub Pages, or Cloudflare R2
 */
=======
>>>>>>> dev:v1/web/src/config/assets.ts
export function resolveAssetUrl(pathOrKey: string): string {
  if (!pathOrKey) return "";
  if (pathOrKey.startsWith("http://") || pathOrKey.startsWith("https://")) {
    return pathOrKey;
  }
  if (ASSETS.useRemoteR2) {
    const cleanKey = pathOrKey.replace(/^\/+/, "").replace(/^assets\//, "");
    return `${ASSETS.r2BaseUrl.replace(/\/+$/, "")}/${cleanKey}`;
  }
  const rawBase = (import.meta as any).env?.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  const cleanPath = pathOrKey.startsWith('/') ? pathOrKey : `/${pathOrKey}`;
  return base ? `${base}${cleanPath}` : cleanPath;
}

export function resolveThumbUrl(pathOrKey: string): string {
  if (!pathOrKey) return "";
  if (pathOrKey.includes("/assets/fotos-optimizadas/full/")) {
    return resolveAssetUrl(pathOrKey.replace("/assets/fotos-optimizadas/full/", "/assets/fotos-optimizadas/thumbs/"));
  }
  if (pathOrKey.includes("/assets/images/gallery/") && !pathOrKey.includes("/thumbs/")) {
    return resolveAssetUrl(pathOrKey.replace("/assets/images/gallery/", "/assets/images/gallery/thumbs/"));
  }
  return resolveAssetUrl(pathOrKey);
}
