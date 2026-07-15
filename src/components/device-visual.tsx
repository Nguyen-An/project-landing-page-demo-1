import { BookOpen, Cable, Cpu, Gamepad2, Headphones, Smartphone, Tablet, Watch } from "lucide-react";

const icons = { watch: Watch, smartphone: Smartphone, tablet: Tablet, book: BookOpen, gamepad: Gamepad2, cable: Cable, headphones: Headphones, cpu: Cpu };

export function DeviceVisual({ type = "cpu", label, compact = false }: { type?: string; label: string; compact?: boolean }) {
  const Icon = icons[type as keyof typeof icons] || Cpu;
  return (
    <div className={`device-visual ${compact ? "device-visual--compact" : ""}`} role="img" aria-label={`Hình minh họa ${label}`}>
      <span className="device-glow" />
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function HeroDevices() {
  return (
    <div className="hero-devices" aria-label="Minh họa hệ sinh thái thiết bị công nghệ" role="img">
      <span className="hero-orbit" />
      <Smartphone className="hero-phone" aria-hidden="true" />
      <Tablet className="hero-tablet" aria-hidden="true" />
      <Watch className="hero-watch" aria-hidden="true" />
      <Headphones className="hero-headphones" aria-hidden="true" />
      <Gamepad2 className="hero-game" aria-hidden="true" />
    </div>
  );
}
