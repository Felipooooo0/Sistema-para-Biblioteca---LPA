
import { useState } from "react";
import { ArrowLeft, BookMarked, FileText, Star, MessageSquare, X } from "lucide-react";
import { RatingModal } from "../components/RatingModal";

export function BookDetailPage ({ book, onBack, isSaved, onToggleSave, myRating, onSaveRating, loggedIn, onRequestLogin }) {

  const [pdfOpen, setPdfOpen] = useState(false);
  const [showRating, setShowRating] = useState(false);

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <header className="sticky top-0 z-40 bg-primary border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" /> Voltar
          </button>
          <div className="flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-accent" />
            <span className="font-bold text-sm text-primary-foreground hidden sm:block" style={{ fontFamily: "'Libre Baskerville', serif" }}>Biblioteca Virtual</span>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-1">
            <div className="rounded-lg overflow-hidden shadow-xl aspect-[2/3] bg-muted">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <button onClick={() => setPdfOpen(true)} className="w-full py-3 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> Abrir PDF para leitura
              </button>
              <button onClick={onToggleSave} className={`w-full py-3 border text-sm font-medium rounded transition-colors flex items-center justify-center gap-2 ${isSaved ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground hover:border-accent hover:text-accent"}`}>
                <Star className={`w-4 h-4 ${isSaved ? "fill-accent" : ""}`} />
                {isSaved ? "Salvo na biblioteca" : "Salvar na biblioteca"}
              </button>
              <button onClick={() => {
                if (!loggedIn) {
                  onRequestLogin();
                  return;
                }

                setShowRating(true);
              }} className="w-full py-3 border border-border text-muted-foreground text-sm font-medium rounded hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" />
                {!loggedIn
                  ? "Entrar para avaliar"
                  : myRating
                    ? "Editar minha avaliação"
                    : "Avaliar este livro"}
              </button>
            </div>
            {myRating && (
              <div className="mt-4 p-4 bg-accent/8 border border-accent/20 rounded-lg">
                <p className="text-[10px] text-accent tracking-widest font-medium mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>MINHA AVALIAÇÃO</p>
                <p>Avaliação feita por: {myRating.userName}</p>
                <div className="flex gap-0.5 mb-1">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`w-4 h-4 ${n <= myRating.rating ? "fill-accent text-accent" : "text-border"}`} />)}</div>
                <p className="text-[10px] text-muted-foreground mt-2">{myRating.ratedAt}</p>
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <p className="text-accent text-[10px] font-medium tracking-widest mb-3" style={{ fontFamily: "'DM Mono', monospace" }}>{book.genre.toUpperCase()}</p>
            <h1 className="text-4xl font-bold text-foreground leading-tight mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>{book.title}</h1>
            <p className="text-muted-foreground text-lg mb-6">{book.author}</p>
            <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border">
              {[{ label: "ANO", value: String(book.year) }, { label: "PÁGINAS", value: String(book.pages) }, { label: "AVALIAÇÃO", value: book.rating > 0 ? `${book.rating} / 5.0` : "—" }, { label: "GÊNERO", value: book.genre }].map((d) => (
                <div key={d.label}>
                  <p className="text-[10px] text-muted-foreground tracking-widest mb-1" style={{ fontFamily: "'DM Mono', monospace" }}>{d.label}</p>
                  <p className="text-foreground font-medium text-sm">{d.value}</p>
                </div>
              ))}
            </div>
            <div className="mb-8">
              <h2 className="text-sm font-bold text-foreground mb-3 tracking-wide" style={{ fontFamily: "'DM Mono', monospace" }}>SINOPSE</h2>
              <p className="text-foreground/80 leading-relaxed">{book.description}</p>
            </div>
            {book.rating > 0 && (
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`w-4 h-4 ${i <= Math.round(book.rating) ? "fill-accent text-accent" : "text-border"}`} />)}</div>
                <span className="text-sm font-medium text-foreground">{book.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground">avaliação dos leitores</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {pdfOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 bg-primary/95 border-b border-white/10">
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-accent" />
              <span className="text-primary-foreground font-medium text-sm" style={{ fontFamily: "'Libre Baskerville', serif" }}>{book.title}</span>
            </div>
            <button onClick={() => setPdfOpen(false)} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors flex items-center gap-1.5 text-sm">
              <X className="w-4 h-4" /> Fechar leitor
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="bg-card rounded-lg p-12 max-w-lg w-full text-center border border-border shadow-2xl">
              <FileText className="w-12 h-12 text-accent mx-auto mb-5" />
              <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>{book.title}</h3>
              <p className="text-muted-foreground text-sm mb-6">{book.author} · {book.pages} páginas</p>
              <div className="bg-muted rounded p-4 text-sm text-muted-foreground mb-4 text-left leading-relaxed">
                <p className="font-medium text-foreground mb-2">Capítulo I</p>
                <p className="italic">{book.description}</p>
                <p className="mt-3 text-xs opacity-60">— Versão digital disponível no acervo da Biblioteca Virtual —</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRating && (
        <RatingModal
          book={book}
          existing={myRating}
          onClose={() => setShowRating(false)}
          onSave={async (id, r, c) => {
            await onSaveRating(id, r, c);
          }}
        />
      )}
    </div>
  );
}
