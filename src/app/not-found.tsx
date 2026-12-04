import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · ROHI SYSTEM</p>
      <h1>Restaurante não encontrado / Restaurant not found</h1>
      <p>
        Não existe contexto de demonstração para este endereço. / There is no demo context for this
        address.
      </p>
      <Link className="text-link" href="/">
        Voltar ao início / Back home
      </Link>
    </main>
  );
}
