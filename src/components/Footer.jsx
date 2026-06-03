import { Link } from 'react-router-dom'

const catalogLinks = [
  'КАРДИО ТРЕНАЖЕРЫ',
  'COMPOSITE STRENGTH',
  'TRUE STRETCH',
  'САЙКЛИНГ',
  'ГРУППОВЫЕ ТРЕНИРОВКИ',
  'СИЛОВЫЕ ТРЕНАЖЕРЫ',
  'КОНСОЛИ',
]

const infoLinks = [
  { to: '/about', label: 'О БРЕНДЕ' },
  { to: '/advantages', label: 'ПРЕИМУЩЕСТВА' },
  { to: '/open-club', label: 'ОТКРЫТЬ КЛУБ' },
  { to: '/contacts', label: 'КОНТАКТЫ' },
]

const Footer = () => {
  return (
    <footer className="mt-auto bg-[#00b4e6] text-white">
      <div className="mx-auto w-full max-w-[1300px] px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1-ustun: katalog */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wide">
              Каталог товаров
            </h3>
            <ul className="space-y-2.5">
              {catalogLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm uppercase text-white/95 no-underline transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-white/90">© TRUE FITNESS</p>
          </div>

          {/* 2-ustun: ma'lumot */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wide">
              Информация
            </h3>
            <ul className="space-y-2.5">
              {infoLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm uppercase text-white/95 no-underline transition hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/"
                  className="text-sm uppercase text-white/95 no-underline transition hover:text-white"
                >
                  ПРОДУКЦИЯ
                </Link>
              </li>
            </ul>
          </div>

          {/* 3-ustun: kontaktlar */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wide">
              Контакты
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="text-sm uppercase text-white/95 no-underline transition hover:text-white"
                >
                  Политика конфиденциальности
                </a>
              </li>
              <li>
                <Link
                  to="/contacts"
                  className="text-sm uppercase text-white/95 no-underline transition hover:text-white"
                >
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* 4-ustun: obuna */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase leading-snug tracking-wide">
              Подписаться на новости и акции
            </h3>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="E-mail"
                className="min-w-0 flex-1 rounded border-0 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400"
                aria-label="Email"
              />
              <button
                type="submit"
                className="cursor-pointer rounded bg-white px-5 py-2.5 text-sm font-bold uppercase text-[#00b4e6] transition hover:bg-gray-100"
              >
                OK
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
