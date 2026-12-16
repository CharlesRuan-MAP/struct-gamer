"use client";

export default function DeleteButton({ action }: { action: () => Promise<void> }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Excluir este produto?")) e.preventDefault();
      }}
    >
      <button type="submit" className="text-red-600 hover:underline">
        Excluir
      </button>
    </form>
  );
}