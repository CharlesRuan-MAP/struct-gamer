type Props = {
    action: (formData : FormData) => void | Promise<void>;
    categories: { id: number; name: string }[];
    product?: {
        name: string;
        description: string |null;
        price: number;
        imageUrl: string;
        categoryId: number | null;
    };
};

const campo = "w-full rounded-lg border border-slate-300 px-3 py-2";

export default function ProductForm({ action, categories, product }: Props) {
  return (
    <form action={action} className="mx-auto max-w-lg space-y-4">
      <input name="name" placeholder="Nome" defaultValue={product?.name} required className={campo} />
      <textarea name="description" placeholder="Descrição" defaultValue={product?.description ?? ""} className={campo} />
      <input name="price" type="number" step="0.01" min="0" placeholder="Preço" defaultValue={product?.price} required className={campo} />
      <input name="imageUrl" type="url" placeholder="URL da imagem" defaultValue={product?.imageUrl} required className={campo} />
      <select name="categoryId" defaultValue={product?.categoryId ?? ""} className={campo}>
        <option value="">Sem categoria</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white">
        Salvar
      </button>
    </form>
  );
}