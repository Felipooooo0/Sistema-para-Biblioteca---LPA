
import { useState } from "react";
import { Star, Eye, EyeOff } from "lucide-react";

export function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="w-3.5 h-3.5 fill-accent text-accent" />
      <span className="text-xs font-medium text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export function InputField({ label, type = "text", placeholder, value, onChange, hint }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide" style={{ fontFamily: "'DM Mono', monospace" }}>
        {label}
      </label>
      <div className="relative">
        <input
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2.5 text-sm bg-input-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function TextAreaField({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide" style={{ fontFamily: "'DM Mono', monospace" }}>
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full px-3 py-2.5 text-sm bg-input-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all resize-none"
      />
    </div>
  );
}
