export default function ProjectThumb({ title, thumb, icon: Icon, image, variant = 'large' }) {
  if (image) {
    return (
      <img
        className={`thumb-img thumb-${variant}`}
        src={image}
        alt={`${title} screenshot`}
        loading="lazy"
      />
    );
  }

  const iconSize = variant === 'large' ? 72 : 40;

  return (
    <div
      className={`thumb thumb-${variant}`}
      data-pattern={thumb.pattern}
      style={{ '--from': thumb.from, '--to': thumb.to }}
      role="img"
      aria-label={`${title} preview`}
    >
      <div className="thumb-chrome" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>{thumb.url}</em>
      </div>
      <div className="thumb-art" aria-hidden="true">
        {Icon && <Icon color="#ffffff" size={iconSize} />}
      </div>
      <span className="thumb-label">{title}</span>
    </div>
  );
}