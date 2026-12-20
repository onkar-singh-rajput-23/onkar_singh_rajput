import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
};

// Shared header for every section: numbered eyebrow, big title, and a short
// subtitle (plus an optional action) on the right.
const SectionHeader = ({
  index,
  label,
  title,
  subtitle,
  action,
}: SectionHeaderProps) => (
  <header className="section-head">
    <div>
      <p className="section-eyebrow">
        <span>{index}</span>
        {label}
      </p>
      <h2 className="section-title">{title}</h2>
    </div>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
    {action && <div className="section-head-action">{action}</div>}
  </header>
);

export default SectionHeader;
