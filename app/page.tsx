function Produto(props: {nome: string, preco: number}) {
  return(
    <div className=" bg-white rounded-xl p-2 ">
      
      <p className="text-xl py-5 ml-2">{props.nome}</p>

      <p className="text-purple-500 ml-2">R$ {props.preco}</p>
      
      <button className="bg-green-700 text-white px-4 py-2 mt-4 hover:bg-green-900 rounded-full">
        Comprar</button>

        </div>
  );
}


export default function Home() {
  const produtos = [
    {nome: "Mouse Gamer", preco: 150},
    {nome: "Teclado Mecanico", preco: 200},
    {nome: "Headset Gamer", preco: 300},
    {nome: "Monitor Gamer", preco: 900},
    {nome: "MousePad", preco: 80},
    {nome: "Webcam", preco: 200},
    {nome: "Cadeira Gamer", preco: 1200},
  ];


  return(
  <div className="flex flex-col gap-4">
    <div className="p-6 mb-8">
      <h1 className="text-2xl md:text-4xl font-bold text-blue-700">
        Minha loja de perifericos</h1>

      <p className="text-lg text-gray-500">
        Bem-vindo a nossa loja</p>

      <button className="bg-purple-600 font-bold text-white px-6 py-3 mt-4 hover:bg-purple-800 rounded-xl">
        Ver produtos</button>

    </div>


    <div className="bg-gray-200 p-6 border-2 border-gray-400 rounded-xl">
      <h2 className="text-2xl font-bold text-green-600">
        Produtos em Destaque</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mt-4">

      {produtos.map(produto =>(
        <Produto 
          
          key={produto.nome}
          nome={produto.nome}
          preco={produto.preco}

          />
      ))}

      </div>
    
    </div>
  
  </div>
  );
}