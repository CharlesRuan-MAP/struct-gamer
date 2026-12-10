import Button from "./Button";


type ProductCardProps = {
  nome: string;
  preco: number;
  imagem?: string;
};

export default function ProductCard({ nome, preco, imagem }: ProductCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      {imagem ? (
        <img
          src={imagem}
          alt={nome}
          className="h-32 w-full rounded-lg object-cover"
        />
      ) : (
        <div className="h-32 rounded-lg bg-blue-200" />
      )}

      <p className="mt-3 text-slate-700">{nome}</p>

      <span className="mt-2 inline-block rounded-md bg-lime-400 px-2 py-1 text-sm font-bold text-slate-900">
        {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </span>

      <Button className="mt-4 w-full py-2">Comprar</Button>
    </div>
  );
}