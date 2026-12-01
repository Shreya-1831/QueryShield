export default function SectionHeading({ eyebrow, title, description, center = true }) {
  return (
    <div className={`section-heading ${center ? 'text-center' : ''}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}