
import { useState } from "react";
import { BookMarked, ChevronRight, Search } from "lucide-react";
import { GENRES } from "../data/libraryData";
import { NavBar } from "../components/NavBar";
import { BookCard } from "../components/BookCard";
import { BookModal } from "../components/BookModal";

export function HomePage({
  onNavigate,
  loggedIn,
  userType,
  books,
  savedBooks,
  onToggleSave,
  onOpenBook,
  categories
}) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [selectedBook, setSelectedBook] = useState(null);
  const categoriasDisponiveis = [
    { ctego_id: "todos", nome: "Todos" },
    ...categories
  ];

  const filtered = books.filter((b) => {
    const matchGenre = genre === "Todos" || b.genre === genre;
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <NavBar onNavigate={onNavigate} loggedIn={loggedIn} userType={userType} />

      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format")`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5" style={{ fontFamily: "'Libre Baskerville', serif" }}>
              Milhares de livros, <em className="not-italic text-accent">um só lugar.</em>
            </h1>
            <p className="text-primary-foreground/70 text-base leading-relaxed mb-8 max-w-md">
              Explore a nossa biblioteca Digital feita por Felipe Gabriel Rossetto e Jonatas Inacio Orica
            </p>
            <button onClick={() => onNavigate("register-client")} className="px-6 py-3 bg-accent text-white rounded font-medium text-sm hover:bg-accent/90 transition-colors flex items-center gap-2">
              Criar conta grátis <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="hidden md:grid grid-cols-3 gap-3">
            {books.slice(0, 6).map((b) => (
              <div
                key={b.id}
                className="rounded overflow-hidden shadow-lg aspect-[2/3] relative"
              >
                {b.cover && (
                  <img
                    src={b.cover}
                    alt={`Capa do livro ${b.title}`}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                )}

                <div className="w-full h-full bg-primary/40 flex items-end p-3 relative">
                  <span
                    className="text-primary-foreground/80 text-xs font-medium leading-tight line-clamp-2"
                    style={{ fontFamily: "'Libre Baskerville', serif" }}
                  >
                    {b.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>Catálogo de Livros</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="text" placeholder="Buscar título ou autor..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm bg-card border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-80" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">

          {categoriasDisponiveis.map((categoria) => (
            <button
              key={categoria.ctego_id}
              onClick={() => setGenre(categoria.nome)}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${genre === categoria.nome
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                }`}
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: "0.03em"
              }}
            >
              {categoria.nome}
            </button>
          ))}

        </div>
        {filtered.length === 0
          ? <div className="text-center py-20 text-muted-foreground">Nenhum livro encontrado.</div>
          : <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">{filtered.map((book) => <BookCard key={book.id} book={book} onClick={() => setSelectedBook(book)} />)}</div>
        }
      </section>

      <footer className="bg-primary text-primary-foreground/60 text-xs py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-accent" />
            <span style={{ fontFamily: "'Libre Baskerville', serif" }} className="text-primary-foreground/80 font-bold">Biblioteca Virtual</span>
          </div>
          <p>© 2025 Biblioteca Virtual. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <button className="hover:text-primary-foreground/90 transition-colors">Termos</button>
            <button className="hover:text-primary-foreground/90 transition-colors">Privacidade</button>
          </div>
        </div>
      </footer>

      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)}
          onReadNow={() => { setSelectedBook(null); onOpenBook(selectedBook); }}
          isSaved={savedBooks.includes(selectedBook.id)} onToggleSave={() => onToggleSave(selectedBook.id)} />
      )}
    </div>
  );
}
