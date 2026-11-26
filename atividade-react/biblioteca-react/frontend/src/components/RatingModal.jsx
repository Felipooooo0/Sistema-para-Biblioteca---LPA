
import { useState } from "react";
import { Check, X, Star, SendHorizonal } from "lucide-react";

export function RatingModal({ book, existing, onClose, onSave }) {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(existing?.rating ?? 0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const labels = ["", "Péssimo", "Ruim", "Regular", "Bom", "Excelente"];

  const handleSave = async () => {
    if (!selected) return;

    try {
      setError("");

      await onSave(book.id, selected, "");

      setDone(true);

      setTimeout(onClose, 900);
    } catch (error) {
      console.error("Erro ao salvar avaliação:", error);
      setError(error.message || "Não foi possível salvar sua avaliação.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(26,42,32,0.78)", backdropFilter: "blur(4px)" }}>
      <div className="bg-card border border-border rounded-lg max-w-md w-full p-7 shadow-2xl" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {done ? (
          <div className="text-center py-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="font-bold text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>Avaliação salva!</p>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[10px] text-accent tracking-widest font-medium mb-1" style={{ fontFamily: "'DM Mono', monospace" }}>AVALIAR LIVRO</p>
                <h3 className="font-bold text-foreground text-lg leading-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>{book.title}</h3>
                <p className="text-muted-foreground text-xs mt-0.5">{book.author}</p>
              </div>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
            </div>

            <div className="mb-6">
              <p className="text-xs text-muted-foreground mb-3">Sua nota</p>
              <div className="flex gap-2 justify-center mb-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onMouseEnter={() => setHovered(n)} onMouseLeave={() => setHovered(0)} onClick={() => setSelected(n)}
                    className="transition-transform hover:scale-110">
                    <Star className={`w-8 h-8 transition-colors ${(hovered || selected) >= n ? "fill-accent text-accent" : "text-border"}`} />
                  </button>
                ))}
              </div>
              {(hovered || selected) > 0 && (
                <p className="text-center text-sm font-medium text-accent">{labels[hovered || selected]}</p>
              )}
            </div>
            {error && (
              <p className="text-sm text-red-500 mb-4 text-center">
                {error}
              </p>
            )}
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 border border-border text-muted-foreground text-sm rounded hover:bg-muted transition-colors">Cancelar</button>
              <button onClick={handleSave} disabled={!selected}
                className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm rounded hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                <SendHorizonal className="w-4 h-4" /> Enviar avaliação
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
