import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Clock3,
  Check,
  Phone,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Mail,
  Send,
  ArrowLeft,
  CircleCheck,
  MoveUpRight,
  Trophy,
  Users,
  Target,
  Footprints,
  Heart,
  Ruler,
  CalendarDays,
  LoaderCircle,
  Instagram,
} from "lucide-react";
const icons = {
  arrow: ArrowUpRight,
  right: ArrowRight,
  pin: MapPin,
  clock: Clock3,
  check: Check,
  phone: Phone,
  menu: Menu,
  close: X,
  down: ChevronDown,
  left: ChevronLeft,
  next: ChevronRight,
  plus: Plus,
  mail: Mail,
  send: Send,
  back: ArrowLeft,
  success: CircleCheck,
  move: MoveUpRight,
  trophy: Trophy,
  users: Users,
  target: Target,
  steps: Footprints,
  heart: Heart,
  ruler: Ruler,
  calendar: CalendarDays,
  loading: LoaderCircle,
  instagram: Instagram,
};
export type IconName = keyof typeof icons;
export default function Icon({
  name = "arrow",
  size = 20,
  className = "",
}: {
  name?: IconName;
  size?: number;
  className?: string;
}) {
  const Component = icons[name];
  return (
    <Component
      size={size}
      strokeWidth={1.7}
      aria-hidden="true"
      className={className}
    />
  );
}
