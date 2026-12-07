export const siteInfo = {
    name: "KNSL",
    domain: "knsl.io",
    /** Same value as `site` in astro.config.mjs */
    baseUrl: "https://knsl.io",
    title: "KNSL | In-depth learning resources and tools for software engineers",
    description: "KNSL builds in-depth learning resources and tools for software engineers: The Serving Stack, KubeDojo and the knsl.dev engineering blog.",
    creator: "Alexis Kinsella",
    email: "contact@knsl.io",
    since: 2003,
    social: {
        x: { handle: "@knsl_io", url: "https://x.com/knsl_io" },
        youtube: "https://www.youtube.com/channel/UCb_Whu8CgvgjLyN9pgAlG2w",
    },
    /**
     * Umami Cloud: cookieless and aggregated, so no consent banner. Same account as knsl.dev, The Serving Stack and
     * KubeDojo. The website id is public (it is in every page) and loaded in production builds only.
     */
    umami: {
        scriptUrl: "https://cloud.umami.is/script.js",
        websiteId: "bdc1fd1a-4998-4536-8628-657fca699b0f",
    },
};

export type GroupId = "learning" | "projects" | "blog";

/** Home page sections, in display order. */
export const groups: { id: GroupId; title: string; intro: string }[] = [
    { id: "learning", title: "Learning resources", intro: "Courses and guides on AI inference and Kubernetes, written in depth." },
    { id: "projects", title: "Projects", intro: "Tools built along the way. Still online, no longer developed." },
    { id: "blog", title: "Blog", intro: "The older engineering journal, kept since 2005." },
];

export type Product = {
    name: string;
    url: string;
    /** Host shown next to the name, e.g. theservingstack.com */
    host: string;
    tagline: string;
    description: string;
    /** Topics or features, a few words each */
    highlights: string[];
    group: GroupId;
    /** Still online, no longer developed */
    legacy?: boolean;
    /** Extra link, e.g. an app store page */
    secondaryLink?: { label: string; url: string };
};

/** What KNSL publishes and builds, grouped as on the home page. Taglines come from each product's own site. */
export const products: Product[] = [
    {
        name: "The Serving Stack",
        url: "https://theservingstack.com",
        host: "theservingstack.com",
        tagline: "Inference engineering, in depth",
        description: "Inference engineering and AI in production, depth-first and without hype: inference engines, quantization, GPUs, serving in production.",
        highlights: ["Inference engines", "Model architectures", "GPUs for inference", "Serving in production"],
        group: "learning",
    },
    {
        name: "KubeDojo",
        url: "https://kubedojo.com",
        host: "kubedojo.com",
        tagline: "Mastering the Kubernetes ecosystem",
        description: "Deep-dive guides, certification courses and real-world Kubernetes patterns.",
        highlights: ["Deep-dive guides", "Certification courses", "Real-world patterns"],
        group: "learning",
    },
    {
        name: "ScribeFlow",
        url: "https://scribeflow.io",
        host: "scribeflow.io",
        tagline: "AI-powered transcription",
        description: "Turns audio and video (YouTube, MP3, MP4 and more) into searchable transcripts with AI summaries.",
        highlights: ["YouTube import", "Browser recording", "AI summaries"],
        group: "projects",
        legacy: true,
    },
    {
        name: "PixHive",
        url: "https://pixhive.io",
        host: "pixhive.io",
        tagline: "Image converter",
        description: "Converts HEIC, JPEG, PNG, WebP, GIF and more in batches, with EXIF handling.",
        highlights: ["Batch conversion", "EXIF management", "HEIC support"],
        group: "projects",
        legacy: true,
        secondaryLink: { label: "Mac App Store", url: "https://apps.apple.com/us/app/pixhive/id6473060100?mt=12" },
    },
    {
        name: "knsl.dev",
        url: "https://knsl.dev",
        host: "knsl.dev",
        tagline: "An engineering journal since 2005",
        description: "Notes from building and running software: 99 posts, from data to AWS and Rust.",
        highlights: ["Rust", "Kubernetes", "AWS"],
        group: "blog",
    },
];
