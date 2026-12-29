import Link from 'next/link'

export default function Button({
  href,
  children,
  variant,
  size,
}: {
  href: string
  children: React.ReactNode
  variant?: 'light'
  size?: 'sm'
}) {
  const cls = ['zv-btn', variant && `zv-btn--${variant}`, size && `zv-btn--${size}`].filter(Boolean).join(' ')
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}
