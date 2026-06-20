import "./Button.css";

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
  className = "",
  target,
  rel,
  ...rest
}) {
  const baseClass = `btn btn-${variant} ${className}`;

  if (href) {
    return (
      <a href={href} className={baseClass} target={target} rel={rel} {...rest}>
        {icon && <span className="btn-icon">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClass}>
      {icon && <span className="btn-icon">{icon}</span>}
      {children}
    </button>
  );
}
