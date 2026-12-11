import { useLanguage } from '../../context/LanguageContext.jsx';
import { isPlaceholder } from '../../utils/helpers';

/**
 * External link button that degrades gracefully: when the URL is a `#TODO_` placeholder,
 * it renders as a clean, dashed "ready-to-wire" disabled control (no broken navigation).
 */
export default function SmartLink({
  href,
  icon: Icon,
  children,
  variant = 'ghost',
  size,
  className = '',
  download,
  external = true,
  onClick,
  ariaLabel,
}) {
  const { ui } = useLanguage();
  const sizeClass = size === 'sm' ? 'btn-sm' : '';

  if (isPlaceholder(href)) {
    return (
      <span
        role="link"
        aria-disabled="true"
        aria-label={ariaLabel ? `${ariaLabel} — ${ui.linkPending}` : undefined}
        title={ui.linkPending}
        className={`btn-disabled ${sizeClass} ${className}`}
      >
        {Icon && <Icon size={size === 'sm' ? 14 : 16} strokeWidth={1.75} aria-hidden="true" />}
        <span>{children}</span>
      </span>
    );
  }

  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  const externalProps =
    external && !download && /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <a
      href={href}
      className={`${variantClass} ${sizeClass} ${className}`}
      download={download}
      onClick={onClick}
      aria-label={ariaLabel}
      {...externalProps}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : 16} strokeWidth={1.75} aria-hidden="true" />}
      <span>{children}</span>
    </a>
  );
}
