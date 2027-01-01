import {
  AirVent,
  AppWindow,
  Send,
  Phone,
  Globe,
  Database,
  CircleAlert,
  Check,
  ArrowRight,
  ArrowDown,
  BellRing,
  Building2,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  CalendarX,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Code,
  Contact,
  FileText,
  FormInput,
  Gauge,
  Handshake,
  Headset,
  Hourglass,
  KeyRound,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Link2,
  ListChecks,
  type LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  MessageCircleOff,
  MessageSquareText,
  Moon,
  MousePointerClick,
  PhoneMissed,
  RefreshCw,
  Repeat,
  Rocket,
  RotateCcw,
  Search,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Thermometer,
  Truck,
  UserCheck,
  UserRoundCheck,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';

/** Every icon that content files may name. One outline set keeps the site consistent. */
const ICONS: Record<string, LucideIcon> = {
  AirVent,
  AppWindow,
  Send,
  Phone,
  Globe,
  Database,
  CircleAlert,
  Check,
  ArrowRight,
  ArrowDown,
  BellRing,
  Building2,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  CalendarX,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Code,
  Contact,
  FileText,
  FormInput,
  Gauge,
  Handshake,
  Headset,
  Hourglass,
  KeyRound,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Link2,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  MessageCircleOff,
  MessageSquareText,
  Moon,
  MousePointerClick,
  PhoneMissed,
  RefreshCw,
  Repeat,
  Rocket,
  RotateCcw,
  Search,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Thermometer,
  Truck,
  UserCheck,
  UserRoundCheck,
  Users,
  Workflow,
  Wrench,
};

export interface IconProps {
  name: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

/** Decorative icon by name. Server components only, so the full set never ships to the browser. */
export function Icon({ name, size = 24, strokeWidth = 1.75, className }: IconProps) {
  const Glyph = ICONS[name];
  if (!Glyph) throw new Error(`Unknown icon "${name}". Add it to src/components/ui/Icon.tsx.`);
  return (
    <Glyph
      aria-hidden="true"
      width={size}
      height={size}
      strokeWidth={strokeWidth}
      className={className}
    />
  );
}
