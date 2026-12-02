import { Link } from 'react-router-dom'

const variants = {
  // Accent unique Brass pour l'action principale.
  primary:
    'bg-brass text-sur-or hover:bg-brass/90 border border-brass',
  // Contour sobre (filet Brass) — sur fond sombre comme clair.
  outline:
    'border border-brass/40 hover:border-brass hover:text-brass bg-transparent',
  // Sur fond clair (Warm Stone).
  solidDark: 'bg-ink text-stone hover:bg-ink/90 border border-ink',
  ghost: 'border border-transparent hover:text-brass',
}

const sizes = {
  md: 'px-6 py-3 text-[0.88rem]',
  lg: 'px-8 py-4 text-[0.92rem]',
  sm: 'px-4 py-2 text-[0.8rem]',
}

function classesFor({ variant = 'primary', size = 'md', className = '' }) {
  // CASSE NORMALE, PAS DE CAPITALES. Un bouton en petites capitales
  // monospace se lit comme une étiquette technique ; les agences de prestige
  // écrivent leurs actions comme elles les diraient. Le rayon reste à 4 px :
  // assez pour adoucir l'angle, pas assez pour faire une pastille.
  return [
    'inline-flex items-center justify-center gap-2.5 rounded-[4px]',
    'transition-colors duration-300 ease-plan select-none',
    sizes[size],
    variants[variant],
    className,
  ].join(' ')
}

/**
 * Bouton polymorphe : rendu <Link> (prop `to`), <a> (prop `href`) ou <button>.
 */
export function Button({ to, href, variant, size, className, children, ...rest }) {
  const cls = classesFor({ variant, size, className })

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
