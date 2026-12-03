import PixelIcon, { PixelIconName } from "./PixelIcon";

export default function PixelBadge({
  children,
  icon,
  className = "",
}: {
  children: React.ReactNode;
  icon?: PixelIconName;
  className?: string;
}) {
  return (
    <span
      className={`font-pixel pixel-badge text-xs sm:text-sm ${className}`}
    >
      {icon && <PixelIcon name={icon} cell={2} className="text-brand-gold" />}
      {children}
    </span>
  );
}
