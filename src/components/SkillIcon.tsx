import {
  Camera,
  Clapperboard,
  Image as ImageIcon,
  Layers,
  PenTool,
  Scissors,
  Sparkles,
  Video,
} from "lucide-react";

export type DisciplineIconName =
  | "camera"
  | "video"
  | "scissors"
  | "pen-tool"
  | "image"
  | "layers"
  | "clapperboard"
  | "sparkles";

export function SkillIcon({
  name,
  className = "h-4 w-4",
}: {
  name: DisciplineIconName;
  className?: string;
}) {
  switch (name) {
    case "camera":
      return <Camera className={className} aria-hidden="true" />;
    case "video":
      return <Video className={className} aria-hidden="true" />;
    case "scissors":
      return <Scissors className={className} aria-hidden="true" />;
    case "pen-tool":
      return <PenTool className={className} aria-hidden="true" />;
    case "image":
      return <ImageIcon className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "clapperboard":
      return <Clapperboard className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
