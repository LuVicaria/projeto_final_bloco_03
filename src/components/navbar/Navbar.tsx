import { Link } from "react-router-dom"
function Navbar() {
  return (
    <>
      <div className='w-full flex justify-center py-4 bg-purple-400 text-white'>
            
        <div className="container flex justify-between text-lg mx-8">
        <Link to='/home' className="text-2xl font-bold">Femmina</Link>

          {/* Links de navegação */}
          <div className="flex gap-6">
            <a href="/categorias" className="hover:underline">Categorias</a>
            <a href="/categorias/novo" className="hover:underline">Cadastrar Categoria</a>
            <a href="/sair" className="hover:underline">Sair</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar