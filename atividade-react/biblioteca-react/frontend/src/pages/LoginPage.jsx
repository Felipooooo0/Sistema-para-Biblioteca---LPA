import { useState } from "react";
import { BookMarked, ArrowLeft, Check, XCircle } from "lucide-react";
import { ADMIN_EMAIL } from "../data/libraryData";
import { InputField } from "../components/LibraryUI";

export function LoginPage({ onNavigate, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginType, setLoginType] = useState("client");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const usuarioLogado = await onLogin(loginType, email, password);
      const isAdmin =
        email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() ||
        usuarioLogado?.role === "admin";
      const resolvedType = isAdmin ? "admin" : usuarioLogado?.role || loginType;

      setDone(true);
      setTimeout(() => {
        onNavigate(
          resolvedType === "admin"
            ? "profile-admin"
            : resolvedType === "employee"
            ? "profile-employee"
            : "profile"
        );
      }, 600);
    } catch (err) {
      setError(err?.message || "Não foi possível entrar. Verifique seus dados e tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div
        className="hidden md:flex flex-col justify-between w-2/5 bg-primary text-primary-foreground p-10"
        style={{
          backgroundImage: `linear-gradient(rgba(26,58,42,0.85) 0%, rgba(26,58,42,0.95) 100%), url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700&h=1000&fit=crop&auto=format")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-accent" />
          <span className="font-bold text-lg" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Biblioteca Virtual
          </span>
        </div>
        <div>
          <p className="text-accent text-xs tracking-widest mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>
            BEM-VINDO DE VOLTA
          </p>
          <h2 className="text-3xl font-bold leading-snug mb-4" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            "Um livro é um sonho que você segura em suas mãos."
          </h2>
          <p className="text-primary-foreground/60 text-sm">— Neil Gaiman</p>
        </div>
        <p className="text-primary-foreground/40 text-xs">© 2025 Biblioteca Virtual</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center bg-background p-8">
        <button
          onClick={() => onNavigate("home")}
          className="self-start flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao início
        </button>

        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Entrar na conta
          </h1>
          <p className="text-muted-foreground text-sm mb-6">Selecione o tipo de acesso</p>

          <div className="flex bg-muted rounded p-1 mb-6">
            {["client", "employee"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setLoginType(t);
                  setError("");
                }}
                className={`flex-1 py-2 text-sm font-medium rounded transition-colors ${
                  loginType === t
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "client" ? "Leitor" : "Funcionário"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <InputField
              label="E-MAIL"
              type="email"
              placeholder="nome@email.com"
              value={email}
              onChange={(v) => {
                setEmail(v);
                if (error) setError("");
              }}
            />
            <div>
              <InputField
                label="SENHA"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(v) => {
                  setPassword(v);
                  if (error) setError("");
                }}
              />
              <div className="mt-1.5 text-right">
                <button
                  type="button"
                  onClick={() => onNavigate("forgot-password")}
                  className="text-xs text-accent hover:underline"
                >
                  Esqueceu a senha?
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-600 flex items-center gap-2">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || done}
              className="py-3 rounded font-medium text-sm flex items-center justify-center gap-2 transition-all bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-70"
            >
              {done ? (
                <>
                  <Check className="w-4 h-4" /> Acesso concedido
                </>
              ) : loading ? (
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                "Entrar"
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-border space-y-3 text-center">
            <p className="text-sm text-muted-foreground">
              Não tem conta?{" "}
              <button onClick={() => onNavigate("register-client")} className="text-primary font-medium hover:underline">
                Criar conta de leitor
              </button>
            </p>
            <p className="text-xs text-muted-foreground">
              Funcionário sem cadastro?{" "}
              <button onClick={() => onNavigate("register-employee")} className="text-accent hover:underline">
                Solicitar acesso
              </button>
            </p>
            <p className="text-xs text-muted-foreground">
              Já tem aprovação?{" "}
              <button onClick={() => onNavigate("complete-employee")} className="text-muted-foreground hover:underline">
                Completar cadastro de funcionário
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}