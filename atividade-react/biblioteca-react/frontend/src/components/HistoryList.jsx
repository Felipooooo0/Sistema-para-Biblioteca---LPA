import { Clock, Star, BookOpen } from "lucide-react";
import { useBiblioteca } from "../context/BibliotecaContext";
import { StarRating } from "./LibraryUI";

function pertenceAoUsuarioLogado(entry, currentUser) {
  if (!currentUser) return false;

  const userIds = [
    currentUser.id,
    currentUser.usuario_id,
    currentUser.user_id,
    currentUser.id_usuario,
  ]
    .filter((v) => v !== undefined && v !== null)
    .map((v) => String(v));

  const entryIds = [
    entry.userId,
    entry.raw?.usuario_id,
    entry.raw?.user_id,
    entry.raw?.id_usuario,
    entry.raw?.id_leitor,
    entry.raw?.leitor_id,
  ]
    .filter((v) => v !== undefined && v !== null)
    .map((v) => String(v));

  if (userIds.length > 0 && entryIds.length > 0) {
    return entryIds.some((id) => userIds.includes(id));
  }

  const userEmail = (currentUser.email || "").trim().toLowerCase();
  const entryEmail = (entry.userEmail || entry.raw?.email || entry.raw?.usuario?.email || "")
    .trim()
    .toLowerCase();

  if (userEmail && entryEmail) {
    return userEmail === entryEmail;
  }

  // Se o registro da API não trouxer nenhum campo de usuário, não expõe registro de terceiros
  return false;
}

export function HistoryList({ ratings, onRateBook, onOpenBook }) {
  const { history, currentUser } = useBiblioteca();

  const statusColor = {
    Concluído: "text-emerald-700 bg-emerald-50",
    "Em leitura": "text-blue-700 bg-blue-50",
    Pausado: "text-amber-700 bg-amber-50",
  };

  const userHistory = (history || []).filter((entry) =>
    pertenceAoUsuarioLogado(entry, currentUser)
  );

  if (!userHistory || userHistory.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground text-sm bg-card border border-border rounded-lg">
        Nenhum registro de leitura encontrado para a sua conta.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {userHistory.map((entry, i) => {
        const myRating = ratings.find((r) => String(r.bookId) === String(entry.book.id));
        return (
          <div key={entry.id ?? i} className="bg-card border border-border rounded-lg p-5 flex gap-5 items-start hover:shadow-sm transition-shadow group">
            <div className="w-12 h-16 rounded overflow-hidden flex-shrink-0 bg-muted">
              <img src={entry.book.cover} alt={entry.book.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm leading-tight mb-0.5" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                    {entry.book.title}
                  </h3>
                  <p className="text-muted-foreground text-xs">{entry.book.author}</p>
                </div>
                <span
                  className={`text-[10px] font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${
                    statusColor[entry.status] || "text-muted-foreground bg-muted"
                  }`}
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {entry.status}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-3 flex-wrap">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span className="text-xs">{entry.readAt}</span>
                </div>
                <StarRating rating={entry.book.rating} />
                <span className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {entry.book.pages} pág.
                </span>
                {myRating && (
                  <div className="flex items-center gap-1">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3 h-3 ${n <= myRating.rating ? "fill-accent text-accent" : "text-border"}`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-muted-foreground">sua nota</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button onClick={() => onOpenBook(entry.book)} className="flex items-center gap-1 text-xs text-primary hover:text-primary/80">
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:block">Ler</span>
              </button>
              {entry.status === "Concluído" && (
                <button onClick={() => onRateBook(entry.book)} className="flex items-center gap-1 text-xs text-accent hover:text-accent/80">
                  <Star className="w-3.5 h-3.5" />
                  <span className="hidden sm:block">{myRating ? "Editar" : "Avaliar"}</span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}