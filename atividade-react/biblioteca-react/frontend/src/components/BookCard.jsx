
import { StarRating } from "./LibraryUI";

export function BookCard({ book, onClick }) {
  const rating = Number(book.rating) || 0;

  return (
    <button
      onClick={onClick}
      className="group text-left bg-card border border-border rounded overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
    >
      <div
        className="relative overflow-hidden bg-muted"
        style={{ height: 200 }}
      >
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <span
          className="absolute bottom-2 left-2 text-[10px] font-medium text-white/90 bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-sm"
          style={{
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.05em",
          }}
        >
          {book.genre.toUpperCase()}
        </span>
      </div>

      <div className="p-4">
        <h3
          className="text-foreground font-bold text-sm leading-tight mb-1 line-clamp-2"
          style={{ fontFamily: "'Libre Baskerville', serif" }}
        >
          {book.title}
        </h3>

        <p className="text-muted-foreground text-xs mb-3">
          {book.author}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <StarRating rating={rating} />

            <span
              className="text-[10px] text-muted-foreground"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {rating.toFixed(2)}
            </span>
          </div>

          <span
            className="text-[10px] text-muted-foreground"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {book.pages} pág.
          </span>
        </div>
      </div>
    </button>
  );
}
