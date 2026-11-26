import { useState } from "react";
import { BookMarked, ArrowLeft, Mail, Check } from "lucide-react";
import { InputField } from "../components/LibraryUI";

export function ForgotPasswordPage({ onNavigate }) {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep("code"); }, 1400);
  };

  const handleCodeChange = (index, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...code];
    next[index] = val;
    setCode(next);
    if (val && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  const handleCodeKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) document.getElementById(`otp-${index - 1}`)?.focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep("done"); }, 1200);
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="hidden md:flex flex-col justify-between w-2/5 bg-primary text-primary-foreground p-10"
        style={{ backgroundImage: `linear-gradient(rgba(26,58,42,0.88) 0%, rgba(26,58,42,0.97) 100%), url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700&h=1000&fit=crop&auto=format")`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="flex items-center gap-2"><BookMarked className="w-5 h-5 text-accent" /><span className="font-bold text-lg" style={{ fontFamily: "'Libre Baskerville', serif" }}>Biblioteca Virtual</span></div>
        <div>
          <p className="text-accent text-xs tracking-widest mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>RECUPERAÇÃO DE ACESSO</p>
          <h2 className="text-3xl font-bold leading-snug mb-4" style={{ fontFamily: "'Libre Baskerville', serif" }}>"Não importa quantas vezes você feche o livro — ele sempre estará esperando por você."</h2>
          <p className="text-primary-foreground/50 text-sm">— Anônimo</p>
        </div>
        <p className="text-primary-foreground/40 text-xs">© 2025 Biblioteca Virtual</p>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center bg-background p-8">
        <button onClick={() => onNavigate("login")} className="self-start flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar ao login
        </button>
        <div className="w-full max-w-sm">
          {step === "email" && (
            <>
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6"><Mail className="w-5 h-5 text-accent" /></div>
              <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>Esqueceu a senha?</h1>
              <p className="text-muted-foreground text-sm mb-8">Informe seu e-mail. Enviaremos um código de verificação de 6 dígitos.</p>
              <form onSubmit={handleSendEmail} className="flex flex-col gap-5">
                <InputField label="E-MAIL CADASTRADO" type="email" placeholder="nome@email.com" value={email} onChange={setEmail} />
                <button type="submit" disabled={loading || !email.trim()} className="py-3 rounded font-medium text-sm flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-60">
                  {loading ? <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : <><Mail className="w-4 h-4" /> Enviar código</>}
                </button>
              </form>
            </>
          )}
          {step === "code" && (
            <>
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6"><Check className="w-5 h-5 text-accent" /></div>
              <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Libre Baskerville', serif" }}>Verifique seu e-mail</h1>
              <p className="text-muted-foreground text-sm mb-2">Enviamos um código de 6 dígitos para</p>
              <p className="font-medium text-foreground text-sm mb-8">{email}</p>
              <form onSubmit={handleVerify} className="flex flex-col gap-6">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-3 tracking-wide" style={{ fontFamily: "'DM Mono', monospace" }}>CÓDIGO DE VERIFICAÇÃO</label>
                  <div className="flex gap-2 justify-between">
                    {code.map((digit, i) => (
                      <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={digit}
                        onChange={(e) => handleCodeChange(i, e.target.value)} onKeyDown={(e) => handleCodeKeyDown(i, e)}
                        className="w-11 h-12 text-center text-lg font-bold bg-input-background border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        style={{ fontFamily: "'DM Mono', monospace" }} />
                    ))}
                  </div>
                </div>
                <button type="submit" disabled={loading || code.some((d) => !d)} className="py-3 rounded font-medium text-sm flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-60">
                  {loading ? <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : "Verificar código"}
                </button>
              </form>
              <p className="text-center text-xs text-muted-foreground mt-5">
                Não recebeu? <button onClick={() => setCode(["", "", "", "", "", ""])} className="text-accent hover:underline">Reenviar código</button>
              </p>
            </>
          )}
          {step === "done" && (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6"><Check className="w-7 h-7 text-primary-foreground" /></div>
              <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>Código verificado!</h2>
              <p className="text-muted-foreground text-sm mb-8">Sua identidade foi confirmada. Defina sua nova senha.</p>
              <div className="flex flex-col gap-4">
                <InputField label="NOVA SENHA" type="password" placeholder="Mínimo 8 caracteres" value="" onChange={() => {}} />
                <InputField label="CONFIRMAR NOVA SENHA" type="password" placeholder="Repita a senha" value="" onChange={() => {}} />
                <button onClick={() => onNavigate("login")} className="py-3 rounded font-medium text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">Redefinir senha</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
