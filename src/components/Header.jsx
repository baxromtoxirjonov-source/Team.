import { NavLink, Link } from 'react-router-dom'

const tabs = [
  { to: '/benzin', label: 'Benzin' },
  { to: '/gaz', label: 'Gaz' },
  { to: '/gibrid', label: 'Gibrid' },
  { to: '/elektromobil', label: 'Elektromobil' },
]

function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-2 py-4 mr-8">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            DT
          </div>
          <span className="text-blue-600 font-bold text-lg">DevTeam</span>
        </Link>

        <nav className="flex gap-8 flex-1 overflow-x-auto">
          {tabs.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/kirish"
          className="ml-8 px-5 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
        >
          Kirish
        </Link>
      </div>
    </header>
  )
}

export default Header
