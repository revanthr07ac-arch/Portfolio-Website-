export interface NavItem {
  label: string;
  href: string;
}

export interface CreativeSkill {
  id: string;
  label: string;
  icon: "camera" | "video" | "scissors" | "pen-tool" | "image" | "layers" | "clapperboard";
  href: string;
  designFilter?: "All" | "Posters" | "Thumbnails" | "Branding & Campaigns";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "camera" | "clapperboard" | "scissors" | "pen-tool" | "image" | "layers";
  enquirySubject: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  context: string;
  description: string;
  highlights: string[];
}

export const siteConfig = {
  name: "Revanth",
  fullName: "Revanth Poojary",
  brandMark: "Revanth.",
  title: "Revanth Poojary — Creative Designer, Photographer & Filmmaker",
  description:
    "Creative designer, photographer and filmmaker passionate about capturing moments, crafting visuals and building meaningful visual identities.",
  /**
   * Drop a personal portrait at public/media/profile.jpg and set profileImage to "/media/profile.jpg"
   * to display your photograph in the Hero and About portrait frames.
   */
  profileImage: "/media/profile.jpg" as string | null,
  availabilityText: "Open to opportunities",
  location: "Bengaluru & Koppa, Karnataka",
  hero: {
    headingLine1: "Hey, I'm Revanth.",
    headingLine2: "I create visuals that tell stories.",
    description:
      "Creative designer, photographer and filmmaker passionate about capturing moments, crafting visuals and building meaningful visual identities.",
    primaryCta: { label: "View My Work", href: "#work" },
    secondaryCta: { label: "Get In Touch", href: "#contact" },
  },
  about: {
    heading: "About",
    description:
      "I'm a creative professional with a passion for photography, cinematography, video editing and graphic design. I enjoy turning ideas into visual experiences through storytelling, thoughtful design and creativity.",
    extendedBio:
      "Working across FrameForge, live festival cinematography, rhythmic video editing, and visual identity design, I treat composition, lighting, and typography as one cohesive craft.",
    interests: [
      "Architectural & Night Photography",
      "Event & Stage Cinematography",
      "Color Grading & Narrative Cuts",
      "Editorial Poster Systems",
      "Creator Thumbnails & Brand Collateral",
    ],
  },
  contact: {
    heading: "Let's create something meaningful.",
    subtitle:
      "Project enquiries and collaborations are handled directly on Instagram—or reach out via email anytime.",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "revanthr7474@gmail.com",
    instagramHandle:
      process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "@revanth.poojaryyy",
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://www.instagram.com/revanth.poojaryyy",
  },
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const creativeSkills: CreativeSkill[] = [
  { id: "photography", label: "Photography", icon: "camera", href: "#photography" },
  { id: "videography", label: "Videography", icon: "video", href: "#videography" },
  { id: "video-editing", label: "Video Editing", icon: "scissors", href: "#video-editing" },
  { id: "graphic-design", label: "Graphic Design", icon: "pen-tool", href: "#graphic-design", designFilter: "All" },
  { id: "thumbnail-design", label: "Thumbnail Design", icon: "image", href: "#graphic-design", designFilter: "Thumbnails" },
  { id: "branding", label: "Branding", icon: "layers", href: "#graphic-design", designFilter: "Branding & Campaigns" },
  { id: "cinematography", label: "Cinematography", icon: "clapperboard", href: "#videography" },
];

export const servicesList: ServiceItem[] = [
  {
    id: "srv-photography",
    title: "Photography",
    description:
      "Architectural, street, nature, and event photography composed with natural light, depth, and clean editorial framing.",
    icon: "camera",
    enquirySubject: "Photography Enquiry",
  },
  {
    id: "srv-cinematography",
    title: "Cinematography",
    description:
      "Multi-angle live event coverage, festival launch films, and expressive camera movement built to feel cinematic.",
    icon: "clapperboard",
    enquirySubject: "Cinematography Enquiry",
  },
  {
    id: "srv-video-editing",
    title: "Video Editing",
    description:
      "Rhythmic cuts, speed ramps, narrative pacing, sound-synced reels, and intentional color grading for film and social.",
    icon: "scissors",
    enquirySubject: "Video Editing Enquiry",
  },
  {
    id: "srv-graphic-design",
    title: "Graphic Design",
    description:
      "Custom editorial posters, event flyers, print-ready menus, and high-impact visual campaigns tailored to your message.",
    icon: "pen-tool",
    enquirySubject: "Graphic Design Enquiry",
  },
  {
    id: "srv-thumbnail-design",
    title: "Thumbnail Design",
    description:
      "Scroll-stopping creator thumbnails engineered with clear focal hierarchy, contrast, and readable visual hooks.",
    icon: "image",
    enquirySubject: "Thumbnail Design Enquiry",
  },
  {
    id: "srv-brand-identity",
    title: "Brand Identity Design",
    description:
      "Cohesive visual identities, promotional collateral, and social design systems that give emerging brands a distinct voice.",
    icon: "layers",
    enquirySubject: "Brand Identity Design Enquiry",
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "exp-frameforge",
    period: "2026 — Present",
    role: "Art Direction & Visual Systems",
    context: "FrameForge",
    description:
      "Directing conceptual poster series, product advertising visuals, and editorial art pieces with a focus on form, typography, and visual storytelling.",
    highlights: ["Editorial Poster Series", "Product Visuals", "Creative Direction"],
  },
  {
    id: "exp-filmmaking",
    period: "2025 — Present",
    role: "Event Cinematographer & Video Editor",
    context: "Acharya Habba & Independent Productions",
    description:
      "Filmed and edited campus festival launch films, 60fps concert stage reels, aerial automotive cuts, and short-form documentary narratives.",
    highlights: ["8+ Released Films & Reels", "60fps Live Stage Coverage", "Color Grading & Cuts"],
  },
  {
    id: "exp-commercial-design",
    period: "2025 — Present",
    role: "Commercial Graphic & Collateral Designer",
    context: "Vidlend · Film.ly · BiteBoxx",
    description:
      "Produced print-ready food brand menus, social media management promotional posters, festive brand creatives, and studio service collateral.",
    highlights: ["Print Menu Systems", "39+ Design Deliverables", "Creator Thumbnails"],
  },
  {
    id: "exp-photography",
    period: "2025 — Present",
    role: "Visual Storyteller & Photographer",
    context: "Mumbai & Karnataka",
    description:
      "Built an archive spanning Mumbai heritage nightscapes, Western Ghats waterfalls, macro botanical studies, and typographic sculpture series.",
    highlights: ["23 Curated Photographs", "Monochrome & Editorial Grades", "On-Location Stories"],
  },
];
