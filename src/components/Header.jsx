import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/about', label: 'О БРЕНДЕ' },
  { to: '/advantages', label: 'ПРЕИМУЩЕСТВА' },
  { to: '/open-club', label: 'ОТКРЫТЬ КЛУБ' },
  { to: '/contacts', label: 'КОНТАКТЫ' },
]

const navLinkClass = ({ isActive }) =>
  `text-sm font-bold uppercase tracking-wide transition-colors ${
    isActive ? 'text-[#0088e8]' : 'text-black hover:text-[#0088e8]'
  }`

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto w-full max-w-[1300px] px-4">
        {/* Yuqori qator: logo + telefon + tugma */}
        <div className="flex items-center justify-between gap-6 py-4">
          <Link to="/" className="flex items-center gap-3 no-underline">
            <span
              className="inline-block h-10 w-10 shrink-0 bg-[#0088e8]"
              style={{
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              }}
              aria-hidden
            />
            <span className="text-3xl font-black tracking-tight text-black">
              TRUE
              <sup className="ml-0.5 text-xs font-normal">®</sup>
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-4 sm:gap-6">
            <button
              type="button"
              className="flex items-center gap-1 text-sm text-gray-600"
              aria-label="Tilni tanlash"
            >
              <span className="text-lg" aria-hidden>
                🇷🇺
              </span>
              <span className="text-xs text-gray-400">▼</span>
            </button>

            <a
              href="tel:+998906066666"
              className="hidden text-sm text-gray-700 no-underline hover:text-[#0088e8] sm:inline"
            >
              +998 (90)-606-66-66
            </a>

            <button
              type="button"
              className="cursor-pointer rounded bg-[#0088e8] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#0070c0] sm:px-5 sm:text-sm"
            >
              Оставить заявку
            </button>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Pastki qator: menyu */}
        <nav className="flex flex-wrap items-center justify-center gap-6 py-4 sm:gap-10 md:gap-14">
          <NavLink to="/" end className={navLinkClass}>
            ГЛАВНАЯ
          </NavLink>
          {navItems.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
