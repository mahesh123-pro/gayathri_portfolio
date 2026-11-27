export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2 className="heading-2">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
