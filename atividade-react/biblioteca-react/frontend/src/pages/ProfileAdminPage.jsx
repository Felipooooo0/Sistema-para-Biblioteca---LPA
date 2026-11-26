import { useState } from "react";
import { Shield, LogOut, CheckCircle, XCircle } from "lucide-react";
import { ADMIN_EMAIL } from "../data/libraryData";
import { BibliotecaProvider, useBiblioteca } from "../context/BibliotecaContext";

export function ProfileAdminPage({ onNavigate, pendingEmployees, onApprove, onReject }) {
    const [activeTab, setActiveTab] = useState("pending");
    const pending = pendingEmployees.filter((p) => p.status === "Pendente");
    const processed = pendingEmployees.filter((p) => p.status !== "Pendente");
    const { currentUser, history, handleLogout } = useBiblioteca();
    const statusColor = {
        "Pendente": "text-amber-700 bg-amber-50 border-amber-200",
        "Aprovado": "text-emerald-700 bg-emerald-50 border-emerald-200",
        "Recusado": "text-red-700 bg-red-50 border-red-200",
    };

    return (
        <div className="min-h-screen bg-background" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <header className="sticky top-0 z-40 bg-primary border-b border-white/10">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-accent" />
                        <span className="font-bold text-sm text-primary-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>Painel Administrativo</span>
                    </div>
                    <button
                        onClick={() => {
                            handleLogout();
                            onNavigate("home");
                        }}
                        className="flex items-center gap-1.5 text-sm text-primary-foreground/60 hover:text-primary-foreground/90 transition-colors"
                    >
                        <LogOut className="w-3.5 h-3.5" /> Sair
                    </button>
                </div>
            </header>

            <div className="bg-primary text-primary-foreground">
                <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-end gap-6">
                    <div className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center">
                        <Shield className="w-8 h-8 text-accent" />
                    </div>
                    <div className="flex-1">
                        <p className="text-accent text-[10px] tracking-widest mb-1" style={{ fontFamily: "'DM Mono', monospace" }}>ADMINISTRADOR DO SISTEMA</p>
                        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Libre Baskerville', serif" }}>Painel de Controle</h1>
                        <p className="text-primary-foreground/60 text-sm mt-0.5">{ADMIN_EMAIL} · Acesso restrito</p>
                    </div>
                    <div className="flex gap-6 text-center">
                        {[{ label: "Pendentes", value: String(pending.length) }, { label: "Aprovados", value: String(pendingEmployees.filter((p) => p.status === "Aprovado").length) }, { label: "Total", value: String(pendingEmployees.length) }].map((s) => (
                            <div key={s.label}><p className="text-xl font-bold" style={{ fontFamily: "'Libre Baskerville', serif" }}>{s.value}</p><p className="text-primary-foreground/50 text-xs">{s.label}</p></div>
                        ))}
                    </div>
                </div>
                <div className="max-w-5xl mx-auto px-6 flex gap-1 border-t border-white/10">
                    {["pending", "processed"].map((tab) => {
                        const labels = { pending: "Solicitações Pendentes", processed: "Processadas" };
                        return (
                            <button key={tab} onClick={() => setActiveTab(tab)} className={`relative flex items-center gap-1.5 px-5 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === tab ? "text-accent border-accent" : "text-primary-foreground/50 border-transparent hover:text-primary-foreground/80"}`}>
                                {labels[tab]}
                                {tab === "pending" && pending.length > 0 && (
                                    <span className="ml-1 px-1.5 py-0.5 bg-accent text-white text-[9px] rounded-full font-bold">{pending.length}</span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-10">
                {activeTab === "pending" && (
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>Solicitações de Funcionários</h2>
                        </div>
                        {pending.length === 0 ? (
                            <div className="text-center py-16 text-muted-foreground text-sm">
                                <CheckCircle className="w-8 h-8 mx-auto mb-3 opacity-30" /> Nenhuma solicitação pendente.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {pending.map((emp) => (
                                    <div key={emp.id} className="bg-card border border-amber-200 rounded-lg p-6">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-primary" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                                                {emp.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-foreground text-sm" style={{ fontFamily: "'Libre Baskerville', serif" }}>{emp.name}</h3>
                                                <p className="text-muted-foreground text-xs mt-0.5">{emp.email}</p>
                                                <p className="text-muted-foreground text-xs">Solicitado em {emp.requestedAt}</p>
                                            </div>
                                            <div className="flex gap-2 flex-shrink-0">
                                                <button onClick={() => onReject(emp.id)} className="flex items-center gap-1.5 px-4 py-2 border border-red-200 text-red-600 text-xs rounded hover:bg-red-50 transition-colors font-medium">
                                                    <XCircle className="w-3.5 h-3.5" /> Recusar
                                                </button>
                                                <button onClick={() => onApprove(emp.id)} className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700 transition-colors font-medium">
                                                    <CheckCircle className="w-3.5 h-3.5" /> Aprovar
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "processed" && (
                    <div>
                        <h2 className="text-lg font-bold text-foreground mb-6" style={{ fontFamily: "'Libre Baskerville', serif" }}>Solicitações Processadas</h2>
                        {processed.length === 0 ? (
                            <div className="text-center py-16 text-muted-foreground text-sm">Nenhuma solicitação processada ainda.</div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {processed.map((emp) => (
                                    <div key={emp.id} className={`bg-card border rounded-lg p-5 flex items-center gap-4 ${emp.status === "Aprovado" ? "border-emerald-200" : "border-red-100"}`}>
                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${emp.status === "Aprovado" ? "bg-emerald-50" : "bg-red-50"}`}>
                                            {emp.status === "Aprovado" ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-red-500" />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-medium text-foreground text-sm" style={{ fontFamily: "'Libre Baskerville', serif" }}>{emp.name}</h3>
                                            <p className="text-muted-foreground text-xs">{emp.email} · {emp.requestedAt}</p>
                                            {emp.status === "Aprovado" && emp.matricula && (
                                                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-xs">
                                                    <span className="text-emerald-600 font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>Matrícula: {emp.matricula}</span>
                                                </div>
                                            )}
                                        </div>
                                        <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full border flex-shrink-0 ${statusColor[emp.status]}`} style={{ fontFamily: "'DM Mono', monospace" }}>{emp.status}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}