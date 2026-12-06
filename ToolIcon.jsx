import {
  Target,
  Scale,
  GraduationCap,
  CalendarRange,
  Percent,
  ClipboardCheck,
  ListChecks,
  CalendarCheck,
  Crosshair,
  Layers,
  ArrowLeftRight,
  Divide,
  Hourglass,
  Timer,
  NotebookPen,
  CalendarClock,
  Calculator,
  BookOpen,
} from "lucide-react";

const ICONS = {
  target: Target,
  scale: Scale,
  "graduation-cap": GraduationCap,
  "calendar-range": CalendarRange,
  percent: Percent,
  "clipboard-check": ClipboardCheck,
  "list-checks": ListChecks,
  "calendar-check": CalendarCheck,
  crosshair: Crosshair,
  layers: Layers,
  "arrow-left-right": ArrowLeftRight,
  divide: Divide,
  hourglass: Hourglass,
  timer: Timer,
  "notebook-pen": NotebookPen,
  "calendar-clock": CalendarClock,
  book: BookOpen,
};

export default function ToolIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICONS[name] || Calculator;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}