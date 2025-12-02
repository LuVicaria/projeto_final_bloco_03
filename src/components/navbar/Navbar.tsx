function Navbar() {
  return (
    <>
      <div className="w-full flex justify-center py-4 bg-purple-400 text-white">
        <div className="container flex justify-between items-center text-lg mx-8 max-w-6xl">
          {/* Logo / título */}
          <h1 className="font-bold text-2xl">Farmácia Femmina</h1>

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