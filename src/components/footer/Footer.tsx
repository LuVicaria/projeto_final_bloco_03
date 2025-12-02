import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {
  const data = new Date().getFullYear()

  return (
    <>
      <footer className="w-full flex justify-center bg-purple-400 text-white">
        <div className="container flex flex-col items-center gap-2 py-4 max-w-6xl mx-8">
          
          {/* Texto principal */}
          <p className="text-xl font-bold">
            Farmácia Femmina | Copyright {data}
          </p>

          {/* Subtexto */}
          <p className="text-lg">Acesse nossas redes sociais</p>

          {/* Ícones das redes sociais */}
          <div className="flex gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <LinkedinLogoIcon size={36} weight="bold" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <InstagramLogoIcon size={36} weight="bold" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FacebookLogoIcon size={36} weight="bold" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer