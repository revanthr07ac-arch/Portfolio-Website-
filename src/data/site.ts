export interface NavItem {
  label: string;
  href: string;
}

export interface CreativeSkill {
  id: string;
  label: string;
  icon:
    | "camera"
    | "video"
    | "scissors"
    | "pen-tool"
    | "image"
    | "layers"
    | "clapperboard"
    | "sparkles";
  href: string;
  designFilter?: "All" | "Posters" | "Thumbnails" | "Branding & Campaigns";
}

export interface CreativeTool {
  name: string;
  short: string;
  role: string;
}

export interface ServiceItem {
  id: string;
  index: string;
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
  brandMark: "REVANTH.",
  title: "Revanth Poojary — Creative Designer, Photographer & Filmmaker",
  description:
    "I capture moments, create visuals and turn ideas into stories. Creative portfolio across photography, cinematography, video editing, graphic design, and branding.",
  profileImage: "/images/profile/profile.jpg",
  availabilityText: "Open to opportunities",
  location: "Bengaluru & Koppa, Karnataka",
  hero: {
    introLabel: "CREATIVE DESIGNER / FILMMAKER",
    headingLine1: "HEY, I'M",
    headingLine2: "REVANTH.",
    supportingText:
      "I capture moments, create visuals and turn ideas into stories.",
    rolesLabel: "PHOTOGRAPHER · FILMMAKER · DESIGNER",
    primaryCta: { label: "EXPLORE MY WORK", href: "#work" },
    secondaryCta: { label: "LET'S CONNECT", href: "#contact" },
    portraitCaption: "PORTRAIT_RAW.JPG",
    annotations: [
      "35mm & Digital",
      "Frame by Frame",
      "@revanth.poojaryyy",
    ],
  },
  showreel: {
    heading: "SHOWREEL",
    description:
      "A look inside my motion work—festival energy, monochrome cinema pacing, aerial sequences, and beat-driven edits.",
    defaultVideoId: "moments-movie-dandiya",
  },
  about: {
    heading: "BEHIND THE VISUALS.",
    description:
      "I'm Revanth, a creative designer and filmmaker passionate about visual storytelling. From capturing moments to crafting digital experiences, I enjoy turning simple ideas into something meaningful.",
    extendedBio:
      "Working across photography, cinematography, post-production, and graphic systems, I focus on deliberate framing, tonal contrast, and expressive typography—treating every still frame and video timeline as part of one unified visual language.",
    philosophy:
      "Strong visuals don't chase noise—they guide attention through light, contrast, rhythm, and restraint.",
    interests: [
      "Architectural & Night Photography",
      "Live Event Cinematography",
      "Narrative Cuts & Color Grading",
      "Editorial Poster Systems",
      "Brand & Thumbnail Direction",
    ],
  },
  contact: {
    headingLine1: "LET'S MAKE",
    headingLine2: "SOMETHING",
    headingLine3: "MEANINGFUL.",
    subtitle:
      "Have a shoot, edit, poster series, or visual identity in mind? Send a message directly using the form, or reach out via Instagram or email.",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "revanthr7474@gmail.com",
    instagramHandle:
      process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "@revanth.poojaryyy",
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://www.instagram.com/revanth.poojaryyy",
    linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    githubHandle: "@revanthr07ac-arch",
    githubUrl: "https://github.com/revanthr07ac-arch",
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
  { id: "cinematography", label: "Cinematography", icon: "clapperboard", href: "#videography" },
  { id: "video-editing", label: "Video Editing", icon: "scissors", href: "#video-editing" },
  { id: "graphic-design", label: "Graphic Design", icon: "pen-tool", href: "#graphic-design", designFilter: "All" },
  { id: "thumbnail-design", label: "Thumbnail Design", icon: "image", href: "#graphic-design", designFilter: "Thumbnails" },
  { id: "branding", label: "Branding", icon: "layers", href: "#graphic-design", designFilter: "Branding & Campaigns" },
  { id: "visual-storytelling", label: "Visual Storytelling", icon: "sparkles", href: "#showreel" },
];

export const creativeTools: CreativeTool[] = [
  { name: "Adobe Premiere Pro", short: "Pr", role: "Timeline & Cuts" },
  { name: "After Effects", short: "Ae", role: "Motion & Titles" },
  { name: "DaVinci Resolve", short: "Dv", role: "Color Grading" },
  { name: "Adobe Photoshop", short: "Ps", role: "Key Art & Retouch" },
  { name: "Adobe Illustrator", short: "Ai", role: "Brand & Vector" },
  { name: "Adobe Lightroom", short: "Lr", role: "Photo Tones" },
  { name: "Figma", short: "Fg", role: "Layout Systems" },
];

export const servicesList: ServiceItem[] = [
  {
    id: "srv-photography",
    index: "01",
    title: "Photography",
    description:
      "Architectural, street, wildlife, and event photography composed with natural light, depth, and clean editorial framing.",
    icon: "camera",
    enquirySubject: "Photography Enquiry",
  },
  {
    id: "srv-cinematography",
    index: "02",
    title: "Cinematography",
    description:
      "Multi-angle live festival coverage, atmospheric teasers, and expressive camera movement built to feel cinematic.",
    icon: "clapperboard",
    enquirySubject: "Cinematography Enquiry",
  },
  {
    id: "srv-video-editing",
    index: "03",
    title: "Video Editing",
    description:
      "Rhythmic cuts, speed ramps, narrative pacing, sound-synced reels, and intentional color grading for film and social.",
    icon: "scissors",
    enquirySubject: "Video Editing Enquiry",
  },
  {
    id: "srv-graphic-design",
    index: "04",
    title: "Graphic Design",
    description:
      "Custom editorial posters, event key art, print-ready menus, and high-impact visual campaigns tailored to your story.",
    icon: "pen-tool",
    enquirySubject: "Graphic Design Enquiry",
  },
  {
    id: "srv-thumbnail-design",
    index: "05",
    title: "Thumbnail Design",
    description:
      "Scroll-stopping creator thumbnails engineered with clear focal hierarchy, contrast, and readable visual hooks.",
    icon: "image",
    enquirySubject: "Thumbnail Design Enquiry",
  },
  {
    id: "srv-branding",
    index: "06",
    title: "Branding",
    description:
      "Cohesive visual identities, promotional collateral, and social design systems that give emerging brands a distinct voice.",
    icon: "layers",
    enquirySubject: "Branding Enquiry",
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
    highlights: ["8 Released Films & Reels", "60fps Live Stage Coverage", "Color Grading & Cuts"],
  },
  {
    id: "exp-commercial-design",
    period: "2025 — Present",
    role: "Commercial Graphic & Collateral Designer",
    context: "Vidlend · Film.ly · BiteBoxx",
    description:
      "Produced print-ready food brand menus, social media promotional posters, festive brand creatives, and studio service collateral.",
    highlights: ["Print Menu Systems", "39 Design Deliverables", "Creator Thumbnails"],
  },
  {
    id: "exp-photography",
    period: "2025 — Present",
    role: "Visual Storyteller & Photographer",
    context: "Mumbai & Karnataka",
    description:
      "Built an archive spanning Mumbai heritage nightscapes, Western Ghats waterfalls, botanical macro studies, and typographic sculpture series.",
    highlights: ["23 Curated Photographs", "Monochrome & Editorial Studies", "On-Location Stories"],
  },
];
