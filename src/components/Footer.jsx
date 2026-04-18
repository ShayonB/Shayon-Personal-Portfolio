export default function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-text-muted text-sm">
          &copy; {new Date().getFullYear()} Shayon Biswas
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/ShayonB"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-text-primary text-sm transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/shayonbiswas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-text-primary text-sm transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:sbiswas3@terpmail.umd.edu"
            className="text-text-muted hover:text-text-primary text-sm transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
