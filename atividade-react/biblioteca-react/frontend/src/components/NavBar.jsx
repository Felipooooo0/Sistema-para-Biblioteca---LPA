
import { useState } from "react";
import { BookMarked, User, Menu, X } from "lucide-react";

export function NavBar({ onNavigate, loggedIn, userType }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const profilePage = userType === "employee" ? "profile-employee" : userType === "admin" ? "profile-admin" : "profile";
  const profileLabel = userType === "employee" ? "Painel" : userType === "admin" ? "Admin" : "Meu Perfil";

  return (
    <header className="sticky top-0 z-40 bg-primary border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-3">
          <BookMarked className="w-5 h-5 text-accent" />
          <span className="text-primary-foreground font-bold text-lg tracking-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>Biblioteca Virtual</span>
        </button>
        <nav className="hidden md:flex items-center gap-1">
          <button onClick={() => onNavigate("home")} className="px-4 py-1.5 text-sm text-white/90 font-medium border-b-2 border-accent">Acervo</button>
          {loggedIn ? (
            <button onClick={() => onNavigate(profilePage)} className="px-4 py-1.5 text-sm text-white/70 hover:text-white/90 transition-colors flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" /> {profileLabel}
            </button>
          ) : (
            <>
              <button onClick={() => onNavigate("login")} className="px-4 py-1.5 text-sm text-white/70 hover:text-white/90 transition-colors">Entrar</button>
              <button onClick={() => onNavigate("register-client")} className="ml-2 px-4 py-1.5 text-sm bg-accent text-white rounded hover:bg-accent/90 transition-colors font-medium">Cadastrar</button>
            </>
          )}
        </nav>
        <button className="md:hidden text-white/80" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-primary border-t border-white/10 px-6 py-4 flex flex-col gap-3">
          {loggedIn ? (
            <button onClick={() => { onNavigate(profilePage); setMenuOpen(false); }} className="text-sm text-white/80 text-left">{profileLabel}</button>
          ) : (
            <>
              <button onClick={() => { onNavigate("login"); setMenuOpen(false); }} className="text-sm text-white/80 text-left">Entrar</button>
              <button onClick={() => { onNavigate("register-client"); setMenuOpen(false); }} className="text-sm text-white/80 text-left">Cadastrar</button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
