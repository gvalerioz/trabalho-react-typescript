import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/',           label: 'Home'       },
  { to: '/taskmaster', label: 'TaskMaster' },
  { to: '/connecthub', label: 'ConnectHub' },
  { to: '/moneyflow',  label: 'MoneyFlow'  },
]

function Navbar() {
  const location = useLocation()

  return (
    <nav className="bg-[#1a1a1a] border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-3xl mx-auto px-4 flex items-center gap-2 h-14">

        <span className="text-white font-semibold text-sm mr-4">Portal</span>

        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-3 py-1.5 rounded text-sm ${
              location.pathname === link.to
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {link.label}
          </Link>
        ))}

      </div>
    </nav>
  )
}

export default Navbar
