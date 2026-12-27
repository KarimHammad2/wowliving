'use client'

export function ServicePill({
  id,
  label,
  description,
  open,
  onToggle,
}: {
  id: string
  label: string
  description: string
  open: boolean
  onToggle: () => void
}) {
  return (
    <div className={`service-item${open ? ' is-open' : ''}`}>
      <button
        className="service-pill"
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-details`}
        onClick={onToggle}
      >
        {label}
      </button>
      <div
        className="service-popup"
        id={`${id}-details`}
        role="dialog"
        aria-label={label}
        aria-hidden={!open}
        inert={!open}
      >
        <button className="service-popup-card" type="button" onClick={onToggle} tabIndex={open ? 0 : -1}>
          <strong>{label}</strong>
          {description ? <p>{description}</p> : null}
        </button>
      </div>
    </div>
  )
}
