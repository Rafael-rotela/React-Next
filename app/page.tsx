export default function Home(){

    let nome = 'Rafael'
  return(
    //React fragment
   <>
   <div className="flex h-screen justify-center items-center text-black">
      <section className="flex flex-col p-12 items-center justify-center space-y-5 shadow-lg  bg-white rounded-md">
        <h1 className="font-bold text-2xl text-center">Login</h1>  
              <div className="flex flex-col">
                <label htmlFor="">Email</label>
                <input type="text" placeholder="Digite seu email" className="border-1 text-sm border-gray-400 rounded-md p-[3]"/>
              </div>
              <div className="flex flex-col">
                <label htmlFor="">Senha</label>
                <input type="text" placeholder="Digite sua senha" className="border-1 text-sm border-gray-400 rounded-md p-[3]"/>
              </div>
        <button type="button" className="cursor-pointer bg-blue-600 text-white w-full m-1.5 focus:ring-2 focus:outline-none rounded-md"><a href="https://www.google.com/?hl=pt_br">Entrar</a></button>
        <p className="text-gray-500 text-sm">Ainda não tem sua conta?<a href="" className="text-blue-700">Cadastre-se</a></p>
      </section>
   </div>
   </>
  )

}