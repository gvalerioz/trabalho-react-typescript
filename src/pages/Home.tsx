import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Bem-vindo ao Portal</h1>
      <p className="text-gray-400 text-sm mb-8">
        Escolhe uma das ferramentas abaixo para começar.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

        <Link to="/taskmaster" className="block p-5 bg-[#1a1a1a] border border-gray-800 rounded-lg hover:border-blue-500">
          <h2 className="text-white font-semibold mb-1">TaskMaster</h2>
          <p className="text-gray-400 text-sm">Gerencie suas tarefas por categoria.</p>
          <p className="text-blue-400 text-xs mt-3">Abrir →</p>
        </Link>

        <Link to="/connecthub" className="block p-5 bg-[#1a1a1a] border border-gray-800 rounded-lg hover:border-rose-500">
          <h2 className="text-white font-semibold mb-1">ConnectHub</h2>
          <p className="text-gray-400 text-sm">Cadastre seus contatos.</p>
          <p className="text-rose-400 text-xs mt-3">Abrir →</p>
        </Link>

        <Link to="/moneyflow" className="block p-5 bg-[#1a1a1a] border border-gray-800 rounded-lg hover:border-green-500">
          <h2 className="text-white font-semibold mb-1">MoneyFlow</h2>
          <p className="text-gray-400 text-sm">Controle suas finanças.</p>
          <p className="text-green-400 text-xs mt-3">Abrir →</p>
        </Link>

      </div>
    </div>
  )
}

export default Home
