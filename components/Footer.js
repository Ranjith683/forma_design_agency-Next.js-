export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-black/10 dark:border-white/10 px-6 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-lg font-bold">
          <span className="text-gold">F</span>orma<span className="text-gold">.</span>
        </div>

        <p className="text-xs opacity-40 text-center">
          © {currentYear} Forma Studio. Crafted with intention.
        </p>

        <div className="flex gap-6 text-xs uppercase tracking-wider opacity-50">
          {['Services', 'Work', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:opacity-100 hover:text-gold transition-all"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
