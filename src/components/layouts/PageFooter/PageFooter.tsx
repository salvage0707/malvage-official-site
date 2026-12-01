export function PageFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-sm text-muted-foreground">© {year} malvageee</p>
        <p className="text-sm text-muted-foreground">
          開発支援・技術顧問の相談を受け付けています
        </p>
      </div>
    </footer>
  );
}
