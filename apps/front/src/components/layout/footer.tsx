export function Footer() {
  return (
    <footer className="border-zinc-100 border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
        <span>© {2025} URI Store. Todos os direitos reservados.</span>
        <div className="flex flex-wrap gap-4">
          <span>Atendimento 24/7</span>
          <span>Frete para todo o Brasil</span>
          <span>Pagamentos seguros</span>
        </div>
      </div>
    </footer>
  );
}
