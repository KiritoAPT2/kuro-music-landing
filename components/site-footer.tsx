export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <span aria-hidden="true">🖤</span>
          <span className="bg-gradient-to-r from-purple-soft to-primary bg-clip-text text-transparent">
            KuroMusic
          </span>
        </a>
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} KuroMusic. Software libre y open source.
        </p>
      </div>
    </footer>
  )
}
