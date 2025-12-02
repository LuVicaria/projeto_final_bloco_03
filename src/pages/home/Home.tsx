function Home() {
  return (
    <>
      <div className="bg-purple-300 flex justify-center">
        <div className="container grid grid-cols-2 text-white">
          
          {/* Texto de boas-vindas */}
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <h2 className="text-5xl font-bold">
              Seja Bem Vinde!
            </h2>
            <p className="text-xl text-center">
              Aqui você encontra serviços de saúde e bem-estar!
            </p>

            {/* Botão de ação */}
            <div className="flex justify-around gap-4">
              <div
                className="rounded text-white border-white border-solid border-2 py-2 px-4 hover:bg-white hover:text-[#9333ea] transition-colors"
              >
                Cadastrar Produto
              </div>
            </div>
          </div>

          {/* Imagem ilustrativa */}
          <div className="flex justify-center">
            <img
              src="https://ik.imagekit.io/dmpagigqfz/Home.png"
              alt="Imagem Página Home"
              className="w-2/3 rounded-lg"
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
