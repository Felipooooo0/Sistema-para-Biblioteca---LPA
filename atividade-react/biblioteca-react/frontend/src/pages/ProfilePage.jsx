
import { useEffect, useState } from "react";
import { ArrowLeft, BookMarked, LogOut, Star } from "lucide-react";
import { useBiblioteca } from "../context/BibliotecaContext";
import { InputField } from "../components/LibraryUI";
import { HistoryList } from "../components/HistoryList";
import { BookCard } from "../components/BookCard";
import { RatingModal } from "../components/RatingModal";

function getInitials(name = "") {
    const partes = name.trim().split(/\s+/).filter(Boolean);

    if (partes.length === 0) return "US";
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();

    return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

export function ProfilePage({
    onNavigate,
    books,
    savedBooks,
    onOpenBook,
    ratings,
    onRateBook,
}) {
    const {
        currentUser,
        history,
        handleLogout,
        handleUpdateUser,
    } = useBiblioteca();

    const [activeTab, setActiveTab] = useState("history");
    const [ratingBook, setRatingBook] = useState(null);

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    const userName =
        currentUser?.nome ||
        currentUser?.Nome ||
        currentUser?.name ||
        "Leitor";

    const userEmail =
        currentUser?.email ||
        currentUser?.Email ||
        "";

    const [formSettings, setFormSettings] = useState({
        name: userName,
        email: userEmail,
        currentPassword: "",
        newPassword: "",
    });

    // Atualiza os campos quando os dados do usuário mudarem.
    useEffect(() => {
        setFormSettings((prev) => ({
            ...prev,
            name:
                currentUser?.nome ||
                currentUser?.Nome ||
                currentUser?.name ||
                "",
            email:
                currentUser?.email ||
                currentUser?.Email ||
                "",
        }));
    }, [currentUser]);

    // Lista de livros salvos.
    const savedBooksList = books.filter((b) =>
        savedBooks.includes(b.id)
    );

    // Identificadores do usuário logado.
    const userIds = [
        currentUser?.id,
        currentUser?.usuario_id,
        currentUser?.user_id,
        currentUser?.id_usuario,
        currentUser?.User_ID,
    ]
        .filter((v) => v !== undefined && v !== null)
        .map((v) => String(v));

    // Histórico pertencente ao usuário logado.
    const userHistory = (history || []).filter((entry) => {
        const entryIds = [
            entry.userId,
            entry.raw?.usuario_id,
            entry.raw?.user_id,
            entry.raw?.id_usuario,
            entry.raw?.id_leitor,
            entry.raw?.leitor_id,
            entry.raw?.User_ID,
            entry.raw?.Usuario_ID,
        ]
            .filter((v) => v !== undefined && v !== null)
            .map((v) => String(v));

        if (userIds.length > 0 && entryIds.length > 0) {
            return entryIds.some((id) => userIds.includes(id));
        }

        const emailA = (userEmail || "").trim().toLowerCase();

        const emailB = (
            entry.userEmail ||
            entry.raw?.email ||
            entry.raw?.Email ||
            entry.raw?.usuario?.email ||
            entry.raw?.usuario?.Email ||
            ""
        )
            .trim()
            .toLowerCase();

        return Boolean(emailA && emailB && emailA === emailB);
    });

    const readCount = userHistory.filter(
        (h) => h.status === "Concluído"
    ).length;

    const readingCount = userHistory.filter(
        (h) => h.status === "Em leitura"
    ).length;

    // Atualiza os campos do formulário.
    const updateField = (field, value) => {
        setFormSettings((prev) => ({
            ...prev,
            [field]: value,
        }));

        setMessage(null);
    };

    // Salva as alterações do perfil.
    const handleSaveSettings = async () => {
        try {
            setMessage(null);

            const nome = formSettings.name.trim();
            const email = formSettings.email.trim();
            const senhaAtual = formSettings.currentPassword;
            const novaSenha = formSettings.newPassword;

            if (!nome) {
                throw new Error("Informe seu nome completo.");
            }

            if (!email) {
                throw new Error("Informe seu e-mail.");
            }

            if (novaSenha && !senhaAtual) {
                throw new Error("Informe sua senha atual.");
            }

            setSaving(true);

            await handleUpdateUser({
                nome,
                email,
                senhaAtual,
                novaSenha,
            });

            // Limpa os campos de senha após salvar.
            setFormSettings((prev) => ({
                ...prev,
                name: nome,
                email,
                currentPassword: "",
                newPassword: "",
            }));

            setMessage({
                type: "success",
                text: "Suas informações foram atualizadas com sucesso!",
            });

        } catch (error) {
            setMessage({
                type: "error",
                text: error.message || "Não foi possível atualizar suas informações.",
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <div
            className="min-h-screen bg-background"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
            <header className="sticky top-0 z-40 bg-primary border-b border-white/10">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <button
                        onClick={() => onNavigate("home")}
                        className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <BookMarked className="w-4 h-4 text-accent" />

                        <span
                            className="font-bold text-sm hidden sm:block"
                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                        >
                            Biblioteca Virtual
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            handleLogout();
                            onNavigate("home");
                        }}
                        className="flex items-center gap-1.5 text-sm text-primary-foreground/60 hover:text-primary-foreground/90 transition-colors"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        Sair
                    </button>
                </div>
            </header>

            <div className="bg-primary text-primary-foreground">
                <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-end gap-6">
                    <div
                        className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center text-2xl font-bold text-accent"
                        style={{ fontFamily: "'Libre Baskerville', serif" }}
                    >
                        {getInitials(userName)}
                    </div>

                    <div className="flex-1">
                        <p
                            className="text-accent text-[10px] tracking-widest mb-1"
                            style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                            LEITOR ATIVO
                        </p>

                        <h1
                            className="text-2xl font-bold"
                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                        >
                            {userName}
                        </h1>

                        <p className="text-primary-foreground/60 text-sm mt-0.5">
                            {userEmail ? `${userEmail} · ` : ""}
                            Conta de leitor
                        </p>
                    </div>

                    <div className="flex gap-6 text-center">
                        {[
                            { label: "Lidos", value: String(readCount) },
                            { label: "Em leitura", value: String(readingCount) },
                            { label: "Salvos", value: String(savedBooks.length) },
                        ].map((s) => (
                            <div key={s.label}>
                                <p
                                    className="text-xl font-bold"
                                    style={{ fontFamily: "'Libre Baskerville', serif" }}
                                >
                                    {s.value}
                                </p>

                                <p className="text-primary-foreground/50 text-xs">
                                    {s.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-6 flex gap-1 border-t border-white/10">
                    {["history", "saved", "settings"].map((tab) => {
                        const labels = {
                            history: "Histórico",
                            saved: "Salvos",
                            settings: "Configurações",
                        };

                        return (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 ${
                                    activeTab === tab
                                        ? "text-accent border-accent"
                                        : "text-primary-foreground/50 border-transparent hover:text-primary-foreground/80"
                                }`}
                            >
                                {labels[tab]}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-10">
                {activeTab === "history" && (
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2
                                className="text-lg font-bold text-foreground"
                                style={{ fontFamily: "'Libre Baskerville', serif" }}
                            >
                                Histórico de Leitura
                            </h2>

                            <p
                                className="text-xs text-muted-foreground"
                                style={{ fontFamily: "'DM Mono', monospace" }}
                            >
                                {userHistory.length} registros
                            </p>
                        </div>

                        <HistoryList
                            ratings={ratings}
                            onRateBook={(b) => setRatingBook(b)}
                            onOpenBook={onOpenBook}
                        />
                    </div>
                )}

                {activeTab === "saved" && (
                    <div>
                        <h2
                            className="text-lg font-bold text-foreground mb-6"
                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                        >
                            Biblioteca Salva
                        </h2>

                        {savedBooksList.length === 0 ? (
                            <div className="text-center py-16 text-muted-foreground text-sm">
                                <Star className="w-8 h-8 mx-auto mb-3 opacity-30" />
                                Nenhum livro salvo ainda. Use a estrela ★ no catálogo para salvar.
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
                                {savedBooksList.map((book) => (
                                    <BookCard
                                        key={book.id}
                                        book={book}
                                        onClick={() => onOpenBook(book)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "settings" && (
                    <div className="max-w-md">
                        <h2
                            className="text-lg font-bold text-foreground mb-6"
                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                        >
                            Configurações da Conta
                        </h2>

                        <div className="flex flex-col gap-5">
                            <InputField
                                label="NOME COMPLETO"
                                placeholder="Seu nome completo"
                                value={formSettings.name}
                                onChange={(v) => updateField("name", v)}
                            />

                            <InputField
                                label="E-MAIL"
                                type="email"
                                placeholder="seu@email.com"
                                value={formSettings.email}
                                onChange={(v) => updateField("email", v)}
                            />

                            <div className="pt-2 border-t border-border">
                                <h3 className="text-sm font-medium text-foreground mb-4">
                                    Alterar senha
                                </h3>

                                <div className="flex flex-col gap-4">
                                    <InputField
                                        label="SENHA ATUAL"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formSettings.currentPassword}
                                        onChange={(v) => updateField("currentPassword", v)}
                                    />

                                    <InputField
                                        label="NOVA SENHA"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formSettings.newPassword}
                                        onChange={(v) => updateField("newPassword", v)}
                                    />
                                </div>
                            </div>

                            {message && (
                                <div
                                    className={`p-3 rounded text-sm ${
                                        message.type === "success"
                                            ? "bg-green-100 text-green-800"
                                            : "bg-red-100 text-red-800"
                                    }`}
                                >
                                    {message.text}
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={handleSaveSettings}
                                disabled={saving}
                                className="py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {saving ? "Salvando..." : "Salvar alterações"}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {ratingBook && (
                <RatingModal
                    book={ratingBook}
                    existing={ratings.find((r) => r.bookId === ratingBook.id)}
                    onClose={() => setRatingBook(null)}
                    onSave={(id, r, c) => {
                        onRateBook(ratingBook, r, c);
                        setRatingBook(null);
                    }}
                />
            )}
        </div>
    );
}
