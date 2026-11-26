import { useState } from "react";
import {
  ArrowLeft,
  BookMarked,
  Check,
  ChevronRight,
  SendHorizonal,
  Clock,
  Mail,
  AlertCircle,
  XCircle,
} from "lucide-react";
import { InputField } from "../components/LibraryUI";

export function RegisterClientPage({ onNavigate, onRegisterClient }) {
  const [form, setForm] = useState({ name: "", email: "", birth: "", password: "", confirm: "" });
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (step === 1) {
      if (!form.name.trim() || !form.email.trim()) {
        setError("Preencha nome completo e e-mail.");
        return;
      }
      setStep(2);
      return;
    }

    if (form.password !== form.confirm) {
      setError("As senhas não coincidem.");
      return;
    }

    setSubmitting(true);
    try {
      if (onRegisterClient) {
        await onRegisterClient(form);
      }
      setDone(true);
      setTimeout(() => onNavigate("login"), 1500);
    } catch (err) {
      setError(err?.message || "Não foi possível concluir o cadastro.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Cadastro realizado!
          </h2>
          <p className="text-muted-foreground text-sm">Redirecionando para o login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <button
        onClick={() => (step === 2 ? setStep(1) : onNavigate("home"))}
        className="self-start flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> {step === 2 ? "Voltar" : "Voltar ao início"}
      </button>

      <div className="w-full max-w-lg">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <BookMarked className="w-4 h-4 text-accent" />
            <p className="text-accent text-[10px] tracking-widest font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>
              CADASTRO DE LEITOR
            </p>
          </div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Criar sua conta
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Acesse o maior acervo digital gratuitamente</p>
        </div>

        <div className="flex items-center gap-3 mb-8">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                  step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {step > s ? <Check className="w-3.5 h-3.5" /> : s}
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {s === 1 ? "Dados pessoais" : "Acesso"}
              </span>
              {s < 2 && <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-7">
          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <InputField label="NOME COMPLETO" placeholder="Maria Silva Santos" value={form.name} onChange={set("name")} />
              </div>
              <div className="sm:col-span-2">
                <InputField label="E-MAIL" type="email" placeholder="maria@email.com" value={form.email} onChange={set("email")} />
              </div>
              <div className="sm:col-span-2">
                <InputField label="DATA DE NASCIMENTO" type="date" placeholder="" value={form.birth} onChange={set("birth")} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <InputField
                label="SENHA"
                type="password"
                placeholder="Mínimo 8 caracteres"
                value={form.password}
                onChange={set("password")}
                hint="Use letras, números e símbolos."
              />
              <InputField
                label="CONFIRMAR SENHA"
                type="password"
                placeholder="Repita a senha"
                value={form.confirm}
                onChange={set("confirm")}
              />
              <div className="p-4 bg-muted rounded text-sm text-muted-foreground">
                Ao criar uma conta você concorda com os{" "}
                <span className="text-primary font-medium underline cursor-pointer">Termos de Uso</span> e a{" "}
                <span className="text-primary font-medium underline cursor-pointer">Política de Privacidade</span>.
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 p-3 bg-red-50 border border-red-200 rounded text-xs text-red-600 flex items-center gap-2">
              <XCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-8 w-full py-3 bg-primary text-primary-foreground rounded font-medium text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {submitting ? (
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : step === 1 ? (
              <>
                <span>Próximo passo</span>
                <ChevronRight className="w-4 h-4" />
              </>
            ) : (
              "Concluir cadastro"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Já tem conta?{" "}
          <button onClick={() => onNavigate("login")} className="text-primary font-medium hover:underline">
            Entrar
          </button>
        </p>
        <p className="text-center text-xs text-muted-foreground mt-2">
          É funcionário?{" "}
          <button onClick={() => onNavigate("register-employee")} className="text-accent hover:underline">
            Solicitar acesso
          </button>
        </p>
      </div>
    </div>
  );
}

export function RegisterEmployeePage({ onNavigate, onSubmitRequest }) {
  const [form, setForm] = useState({ name: "", email: "", birth: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await onSubmitRequest(form.name, form.email, form.birth);
      setSent(true);
    } catch (err) {
      setError(err?.message || "Não foi possível enviar a solicitação.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="w-full max-w-md text-center">
          <div className="w-20 h-20 bg-primary/10 border-2 border-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <SendHorizonal className="w-8 h-8 text-primary" />
          </div>
          <p className="text-accent text-[10px] tracking-widest font-medium mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>
            SOLICITAÇÃO ENVIADA
          </p>
          <h2 className="text-2xl font-bold text-foreground mb-3" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Aguardando aprovação
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            Sua solicitação foi recebida e está sendo analisada pelo administrador da biblioteca.
          </p>
          <div className="bg-card border border-border rounded-lg p-5 mb-8 text-left">
            <div className="flex gap-3 items-start mb-3">
              <div className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Aguardando revisão</p>
                <p className="text-xs text-muted-foreground">O administrador irá analisar sua solicitação</p>
              </div>
            </div>
            <div className="flex gap-3 items-start mb-3">
              <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                <Mail className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60">Receber matrícula por e-mail</p>
                <p className="text-xs text-muted-foreground">
                  Após aprovação, sua matrícula será enviada para {form.email}
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60">Completar cadastro</p>
                <p className="text-xs text-muted-foreground">
                  Use sua matrícula em "Completar cadastro de funcionário"
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={() => onNavigate("home")}
            className="w-full py-3 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors"
          >
            Voltar ao início
          </button>
          <p className="text-xs text-muted-foreground mt-4">
            Já recebeu sua matrícula?{" "}
            <button onClick={() => onNavigate("complete-employee")} className="text-accent hover:underline">
              Completar cadastro
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <button
        onClick={() => onNavigate("home")}
        className="self-start flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao início
      </button>

      <div className="w-full max-w-lg">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <BookMarked className="w-4 h-4 text-accent" />
            <p className="text-accent text-[10px] tracking-widest font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>
              SOLICITAÇÃO DE ACESSO
            </p>
          </div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Solicitar acesso como funcionário
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Preencha seus dados. O administrador irá analisar e aprovar sua solicitação.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-7">
          <div className="flex flex-col gap-5">
            <InputField label="NOME COMPLETO" placeholder="Roberto Fernandes" value={form.name} onChange={set("name")} />
            <InputField
              label="E-MAIL INSTITUCIONAL"
              type="email"
              placeholder="roberto@biblioteca.br"
              value={form.email}
              onChange={set("email")}
            />
            <InputField
              label="DATA DE NASCIMENTO"
              type="date"
              placeholder=""
              value={form.birth}
              onChange={set("birth")}
            />
            <div className="p-4 bg-muted rounded text-sm text-muted-foreground flex gap-3">
              <AlertCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>
                Após enviar, o administrador revisará sua solicitação. Você receberá sua matrícula por e-mail para
                completar o cadastro.
              </span>
            </div>
          </div>

          {error && (
            <div className="mt-5 p-3 bg-red-50 border border-red-200 rounded text-xs text-red-600 flex items-center gap-2">
              <XCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!form.name || !form.email || submitting}
            className="mt-8 w-full py-3 bg-primary text-primary-foreground rounded font-medium text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {submitting ? (
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <>
                <SendHorizonal className="w-4 h-4" /> Enviar solicitação
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export function CompleteEmployeePage({ onNavigate, pendingEmployees }) {
  const [email, setEmail] = useState("");
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [step, setStep] = useState("form");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const match = pendingEmployees.find(
      (p) =>
        p.email.toLowerCase() === email.toLowerCase() &&
        p.matricula === matricula &&
        p.status === "Aprovado"
    );
    if (!match) {
      setError("E-mail ou matrícula não encontrados, ou solicitação ainda não aprovada.");
      return;
    }
    setError("");
    setStep("done");
    setTimeout(() => onNavigate("login"), 2000);
  };

  if (step === "done") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Cadastro concluído!
          </h2>
          <p className="text-muted-foreground text-sm">Redirecionando para o login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <button
        onClick={() => onNavigate("login")}
        className="self-start flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao login
      </button>
      <div className="w-full max-w-md">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <BookMarked className="w-4 h-4 text-accent" />
            <p className="text-accent text-[10px] tracking-widest font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>
              COMPLETAR CADASTRO
            </p>
          </div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Finalizar conta de funcionário
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Use a matrícula recebida por e-mail após aprovação.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-7">
          <div className="flex flex-col gap-5">
            <InputField label="E-MAIL" type="email" placeholder="roberto@biblioteca.br" value={email} onChange={setEmail} />
            <InputField
              label="MATRÍCULA RECEBIDA"
              placeholder="BV-2025-001"
              value={matricula}
              onChange={setMatricula}
              hint="Enviada por e-mail após aprovação do administrador."
            />
            <InputField label="SENHA" type="password" placeholder="Mínimo 8 caracteres" value={password} onChange={setPassword} />
            <InputField label="CONFIRMAR SENHA" type="password" placeholder="Repita a senha" value={confirm} onChange={setConfirm} />
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-600 flex items-center gap-2">
                <XCircle className="w-4 h-4 flex-shrink-0" /> {error}
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={!email || !matricula || !password}
            className="mt-8 w-full py-3 bg-primary text-primary-foreground rounded font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            Concluir cadastro
          </button>
        </form>
      </div>
    </div>
  );
}   