import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-primary text-white hover:bg-ink',
  success: 'bg-success text-white hover:bg-secondary',
  outline: 'border border-primary text-primary hover:bg-surface',
};

export default function Button({
  to,
  variant = 'primary',
  large = false,
  compact = false,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded
    ${compact ? 'px-6 py-3' : 'px-8 py-4'}
    font-bold transition-colors motion-reduce:transition-none
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-primary ${large ? 'text-2xl leading-8' : 'text-sm leading-6'}
    ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
