
import { Star, X, BookOpen } from "lucide-react";

export function BookModal({ book, onClose, onReadNow, isSaved, onToggleSave }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(26, 42, 32, 0.75)", backdropFilter: "blur(4px)" }}>
      <div className="bg-card border border-border rounded-lg max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="grid grid-cols-5">
          <div className="col-span-2 relative" style={{ minHeight: 320 }}>
            <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20" />
          </div>
          <div className="col-span-3 p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-4">
                <span className="text-[10px] text-accent font-medium tracking-widest" style={{ fontFamily: "'DM Mono', monospace" }}>{book.genre.toUpperCase()}</span>
                <div className="flex items-center gap-2">
                  <button onClick={onToggleSave} title={isSaved ? "Remover dos salvos" : "Salvar livro"} className="transition-colors">
                    <Star className={`w-4 h-4 transition-colors ${isSaved ? "fill-accent text-accent" : "text-muted-foreground hover:text-accent"}`} />
                  </button>
                  <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors"><X className="w-4 h-4" /></button>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground leading-tight mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>{book.title}</h2>
              <p className="text-muted-foreground text-sm mb-5">{book.author}, {book.year}</p>
              <p className="text-foreground/80 text-sm leading-relaxed mb-6">{book.description}</p>
              <div className="flex gap-6">
                <div>
                  <p className="text-[10px] text-muted-foreground tracking-widest" style={{ fontFamily: "'DM Mono', monospace" }}>PÁGINAS</p>
                  <p className="text-foreground font-medium">{book.pages}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground tracking-widest" style={{ fontFamily: "'DM Mono', monospace" }}>AVALIAÇÃO</p>
                  <p className="text-foreground font-medium">{book.rating > 0 ? `${book.rating} / 5.0` : "—"}</p>
                </div>
              </div>
            </div>
            <button onClick={onReadNow} className="mt-6 w-full py-3 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <BookOpen className="w-4 h-4" /> Ler Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
