import './Button.css';

export function Button({ 
  children, 
  href, 
  onClick, 
  variant = 'primary', 
  icon,
  className = ''
}) {
  const baseClass = `btn btn-${variant} ${className}`;
  
  if (href) {
    return (
      <a href={href} className={baseClass} target="_blank" rel="noopener noreferrer">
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