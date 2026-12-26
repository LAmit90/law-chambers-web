import {
  Scale,
  Shield,
  Briefcase,
  Building2,
  Users,
  FileCheck2,
  ScrollText,
  Landmark,
} from "lucide-react";
import type { PracticeIconKey } from "@/data/practiceAreas";

interface PracticeIconProps {
  iconKey: PracticeIconKey;
  className?: string;
}

export function PracticeIcon({
  iconKey,
  className = "w-6 h-6",
}: PracticeIconProps) {
  const props = { className, strokeWidth: 1.4, "aria-hidden": true as const };

  switch (iconKey) {
    case "scale":
      return <Scale {...props} />;
    case "shield":
      return <Shield {...props} />;
    case "briefcase":
      return <Briefcase {...props} />;
    case "building":
      return <Building2 {...props} />;
    case "users":
      return <Users {...props} />;
    case "fileCheck":
      return <FileCheck2 {...props} />;
    case "scrollText":
      return <ScrollText {...props} />;
    case "landmark":
      return <Landmark {...props} />;
  }
}
