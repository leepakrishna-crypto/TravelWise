export default function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
      <div>
        {eyebrow ? <div className="text-uppercase fw-bold small text-muted mb-2">{eyebrow}</div> : null}
        <h2 className="section-heading mb-2">{title}</h2>
        {description ? <p className="text-muted mb-0" style={{ maxWidth: 720 }}>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
