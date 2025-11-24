export default function Header() {
  return (
    <header style={{ borderColor: 'var(--border)' }} className="border-b bg-card">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="font-bold text-foreground text-xl">Smart Sweeper</div>
        <div className="flex gap-6 text-sm font-medium text-muted-foreground">
          <a href="#benefits" className="hover:text-foreground">
            Benefits
          </a>
          <a href="#order" className="hover:text-foreground">
            Order
          </a>
        </div>
      </nav>
    </header>
  )
}
