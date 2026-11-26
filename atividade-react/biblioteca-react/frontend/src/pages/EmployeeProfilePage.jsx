
import { useState, useEffect } from "react";
import {
    ArrowLeft,
    BookMarked,
    LogOut,
    BookPlus,
    Library,
    Clock,
    Star,
    User,
    CheckCircle,
    Plus,
    X,
    Check,
    Pencil,
    Trash2,
} from "lucide-react";

import { InputField, TextAreaField } from "../components/LibraryUI";
import { HistoryList } from "../components/HistoryList";
import { BookCard } from "../components/BookCard";
import { RatingModal } from "../components/RatingModal";
import { useBiblioteca } from "../context/BibliotecaContext";

export function EmployeeProfilePage({
    onNavigate,
    onAddBook,
    onDeleteBook,
    onEditBook,
    books = [],
    savedBooks = [],
    onOpenBook,
    ratings = [],
    onRateBook,
}) {
    const [activeTab, setActiveTab] = useState("add-book");

    const [newBook, setNewBook] = useState({
        title: "",
        authorId: "",
        categoryId: "",
        year: "",
        pages: "",
        description: "",
        cover: "",
    });

    const [bookDone, setBookDone] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [ratingBook, setRatingBook] = useState(null);

    const [bookError, setBookError] = useState("");
    const [savingBook, setSavingBook] = useState(false);

    const [profileData, setProfileData] = useState({
        nome: "",
        email: "",
        senhaAtual: "",
        novaSenha: "",
        confirmarSenha: "",
    });

    const [profileMessage, setProfileMessage] = useState("");
    const [profileError, setProfileError] = useState("");
    const [savingProfile, setSavingProfile] = useState(false);

    const {
        currentUser,
        history,
        handleLogout,
        authors = [],
        categories = [],
        handleUpdateUser,
    } = useBiblioteca();

    const userName =
        currentUser?.nome ||
        currentUser?.Nome ||
        currentUser?.name ||
        "Bibliotecário";

    const userEmail =
        currentUser?.email ||
        currentUser?.Email ||
        "";

    const setB = (key) => (value) =>
        setNewBook((book) => ({
            ...book,
            [key]: value,
        }));

    const savedBooksList = books.filter((book) =>
        savedBooks.includes(book.id)
    );

    useEffect(() => {
        setProfileData((prev) => ({
            ...prev,
            nome:
                currentUser?.nome ??
                currentUser?.Nome ??
                currentUser?.name ??
                "",
            email:
                currentUser?.email ??
                currentUser?.Email ??
                "",
        }));
    }, [currentUser]);

    // ==================================================
    // CADASTRAR LIVRO
    // ==================================================

    const handleAddBook = async (e) => {
        e.preventDefault();

        setBookError("");
        setBookDone(false);

        if (
            !newBook.title.trim() ||
            !newBook.authorId ||
            !newBook.categoryId
        ) {
            setBookError(
                "Preencha o título, o autor e o gênero do livro."
            );
            return;
        }

        try {
            setSavingBook(true);

            await onAddBook({
                title: newBook.title.trim(),
                authorId: Number(newBook.authorId),
                categoryId: Number(newBook.categoryId),
                year: Number(newBook.year) || null,
                pages: Number(newBook.pages) || 0,
                description: newBook.description,
                rating: 0,
                cover: newBook.cover.trim(),
            });

            setNewBook({
                title: "",
                authorId: "",
                categoryId: "",
                year: "",
                pages: "",
                description: "",
                cover: "",
            });

            setBookDone(true);
        } catch (error) {
            setBookError(
                error.message || "Não foi possível cadastrar o livro."
            );
        } finally {
            setSavingBook(false);
        }
    };

    // ==================================================
    // ABRIR EDIÇÃO
    // ==================================================

    function abrirEdicao(book) {
        setBookError("");

        setEditingBook({
            ...book,
            authorId: String(book.autor_id ?? ""),
            categoryId: String(book.categoria_id ?? ""),
            year: book.year ?? "",
            pages: book.pages ?? "",
        });
    }

    // ==================================================
    // SALVAR EDIÇÃO
    // ==================================================

    const handleSaveEdit = async () => {
        if (!editingBook) return;

        setBookError("");

        if (
            !editingBook.title?.trim() ||
            !editingBook.authorId ||
            !editingBook.categoryId
        ) {
            setBookError(
                "Preencha o título, o autor e o gênero do livro."
            );
            return;
        }

        try {
            setSavingBook(true);

            await onEditBook({
                ...editingBook,
                title: editingBook.title.trim(),
                authorId: Number(editingBook.authorId),
                categoryId: Number(editingBook.categoryId),
                year: Number(editingBook.year) || null,
                pages: Number(editingBook.pages) || 0,
            });

            setEditingBook(null);
        } catch (error) {
            setBookError(
                error.message || "Não foi possível atualizar o livro."
            );
        } finally {
            setSavingBook(false);
        }
    };

    // ==================================================
    // ABAS
    // ==================================================

    const TABS = [
        {
            id: "add-book",
            label: "Adicionar Livro",
            icon: <BookPlus className="w-3.5 h-3.5" />,
        },
        {
            id: "manage-books",
            label: "Gerenciar Acervo",
            icon: <Library className="w-3.5 h-3.5" />,
        },
        {
            id: "history",
            label: "Histórico",
            icon: <Clock className="w-3.5 h-3.5" />,
        },
        {
            id: "saved",
            label: "Salvos",
            icon: <Star className="w-3.5 h-3.5" />,
        },
        {
            id: "settings",
            label: "Configurações",
            icon: <User className="w-3.5 h-3.5" />,
        },
    ];

    function getInitials(name = "") {
        const partes = name.trim().split(/\s+/).filter(Boolean);

        if (partes.length === 0) return "US";

        if (partes.length === 1) {
            return partes[0].slice(0, 2).toUpperCase();
        }

        return (
            `${partes[0][0]}${partes[partes.length - 1][0]}`
        ).toUpperCase();
    }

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
                    <div className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center text-2xl font-bold text-accent">
                        {getInitials(userName)}
                    </div>

                    <div className="flex-1">
                        <p className="text-accent text-[10px] tracking-widest mb-1">
                            BIBLIOTECÁRIO
                        </p>

                        <h1 className="text-2xl font-bold">
                            {userName}
                        </h1>

                        <p className="text-primary-foreground/60 text-sm mt-0.5">
                            {userEmail}
                        </p>
                    </div>

                    <div className="flex gap-6 text-center">
                        {[
                            { label: "No acervo", value: String(books.length) },
                            { label: "Salvos", value: String(savedBooks.length) },
                        ].map((item) => (
                            <div key={item.label}>
                                <p
                                    className="text-xl font-bold"
                                    style={{ fontFamily: "'Libre Baskerville', serif" }}
                                >
                                    {item.value}
                                </p>
                                <p className="text-primary-foreground/50 text-xs">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-6 flex gap-1 border-t border-white/10 overflow-x-auto">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                                activeTab === tab.id
                                    ? "text-accent border-accent"
                                    : "text-primary-foreground/50 border-transparent hover:text-primary-foreground/80"
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-10">

                {/* ====================================== */}
                {/* ADICIONAR LIVRO */}
                {/* ====================================== */}

                {activeTab === "add-book" && (
                    <div className="max-w-2xl">
                        <div className="mb-6">
                            <h2
                                className="text-lg font-bold text-foreground"
                                style={{ fontFamily: "'Libre Baskerville', serif" }}
                            >
                                Adicionar Livro ao Acervo
                            </h2>

                            <p className="text-muted-foreground text-sm mt-1">
                                Preencha os dados do livro para incluí-lo no catálogo digital.
                            </p>
                        </div>

                        {bookDone && (
                            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-700 text-sm">
                                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                                Livro adicionado ao acervo com sucesso!
                            </div>
                        )}

                        <form
                            onSubmit={handleAddBook}
                            className="bg-card border border-border rounded-lg p-7"
                        >
                            {bookError && (
                                <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                                    {bookError}
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="sm:col-span-2">
                                    <InputField
                                        label="TÍTULO DO LIVRO"
                                        placeholder="Ex: Grande Sertão: Veredas"
                                        value={newBook.title}
                                        onChange={setB("title")}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-foreground mb-2">
                                        AUTOR
                                    </label>

                                    <select
                                        value={newBook.authorId}
                                        onChange={(e) =>
                                            setB("authorId")(e.target.value)
                                        }
                                        required
                                        className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm text-foreground"
                                    >
                                        <option value="">
                                            Selecione um autor
                                        </option>

                                        {authors.map((author, index) => {
                                            const id =
                                                author.autor_id ??
                                                author.Autor_ID ??
                                                author.id;

                                            const nome =
                                                author.nome ??
                                                author.Nome ??
                                                author.name;

                                            return (
                                                <option
                                                    key={id ?? `autor-${index}`}
                                                    value={id ?? ""}
                                                    disabled={id == null}
                                                >
                                                    {nome ?? "Autor sem nome"}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-foreground mb-2">
                                        GÊNERO
                                    </label>

                                    <select
                                        value={newBook.categoryId}
                                        onChange={(e) =>
                                            setB("categoryId")(e.target.value)
                                        }
                                        required
                                        className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm text-foreground"
                                    >
                                        <option value="">
                                            Selecione uma categoria
                                        </option>

                                        {categories.map((category, index) => {
                                            const id =
                                                category.ctego_id ??
                                                category.Ctego_ID ??
                                                category.categoria_id ??
                                                category.id;

                                            const nome =
                                                category.nome ??
                                                category.Nome ??
                                                category.name;

                                            return (
                                                <option
                                                    key={id ?? `categoria-${index}`}
                                                    value={id ?? ""}
                                                    disabled={id == null}
                                                >
                                                    {nome ?? "Categoria sem nome"}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>

                                <InputField
                                    label="ANO DE PUBLICAÇÃO"
                                    placeholder="Ex: 1956"
                                    value={newBook.year}
                                    onChange={setB("year")}
                                />

                                <InputField
                                    label="NÚMERO DE PÁGINAS"
                                    placeholder="Ex: 750"
                                    value={newBook.pages}
                                    onChange={setB("pages")}
                                />

                                <div className="sm:col-span-2">
                                    <TextAreaField
                                        label="DESCRIÇÃO"
                                        placeholder="Breve sinopse do livro..."
                                        value={newBook.description}
                                        onChange={setB("description")}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <InputField
                                        label="URL DA CAPA (OPCIONAL)"
                                        placeholder="https://..."
                                        value={newBook.cover}
                                        onChange={setB("cover")}
                                        hint="Deixe em branco para usar uma capa padrão."
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={
                                    savingBook ||
                                    !newBook.title.trim() ||
                                    !newBook.authorId ||
                                    !newBook.categoryId
                                }
                                className="mt-8 w-full py-3 bg-primary text-primary-foreground rounded font-medium text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Plus className="w-4 h-4" />
                                {savingBook ? "Salvando..." : "Adicionar ao Acervo"}
                            </button>
                        </form>
                    </div>
                )}

                {/* ====================================== */}
                {/* GERENCIAR ACERVO */}
                {/* ====================================== */}

                {activeTab === "manage-books" && (
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2
                                className="text-lg font-bold text-foreground"
                                style={{ fontFamily: "'Libre Baskerville', serif" }}
                            >
                                Gerenciar Acervo
                            </h2>

                            <p
                                className="text-xs text-muted-foreground"
                                style={{ fontFamily: "'DM Mono', monospace" }}
                            >
                                {books.length} livros
                            </p>
                        </div>

                        {editingBook && (
                            <div
                                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                                style={{
                                    backgroundColor: "rgba(26,42,32,0.75)",
                                    backdropFilter: "blur(4px)",
                                }}
                            >
                                <div className="bg-card border border-border rounded-lg w-full max-w-xl p-7 shadow-2xl max-h-[90vh] overflow-y-auto">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3
                                            className="font-bold text-foreground"
                                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                                        >
                                            Editar Livro
                                        </h3>

                                        <button
                                            onClick={() => setEditingBook(null)}
                                            className="text-muted-foreground hover:text-foreground"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {bookError && (
                                        <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                                            {bookError}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="sm:col-span-2">
                                            <InputField
                                                label="TÍTULO"
                                                placeholder="Título"
                                                value={editingBook.title ?? ""}
                                                onChange={(value) =>
                                                    setEditingBook((prev) => ({
                                                        ...prev,
                                                        title: value,
                                                    }))
                                                }
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-foreground mb-2">
                                                AUTOR
                                            </label>

                                            <select
                                                value={editingBook.authorId}
                                                onChange={(e) =>
                                                    setEditingBook((prev) => ({
                                                        ...prev,
                                                        authorId: e.target.value,
                                                    }))
                                                }
                                                className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm text-foreground"
                                            >
                                                <option value="">
                                                    Selecione um autor
                                                </option>

                                                {authors.map((author, index) => {
                                                    const id =
                                                        author.autor_id ??
                                                        author.Autor_ID ??
                                                        author.id;

                                                    const nome =
                                                        author.nome ??
                                                        author.Nome ??
                                                        author.name;

                                                    return (
                                                        <option
                                                            key={id ?? `autor-edicao-${index}`}
                                                            value={id ?? ""}
                                                            disabled={id == null}
                                                        >
                                                            {nome ?? "Autor sem nome"}
                                                        </option>
                                                    );
                                                })}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-medium text-foreground mb-2">
                                                GÊNERO
                                            </label>

                                            <select
                                                value={editingBook.categoryId}
                                                onChange={(e) =>
                                                    setEditingBook((prev) => ({
                                                        ...prev,
                                                        categoryId: e.target.value,
                                                    }))
                                                }
                                                className="w-full rounded-md border border-border bg-background px-3 py-3 text-sm text-foreground"
                                            >
                                                <option value="">
                                                    Selecione uma categoria
                                                </option>

                                                {categories.map((category, index) => {
                                                    const id =
                                                        category.ctego_id ??
                                                        category.Ctego_ID ??
                                                        category.categoria_id ??
                                                        category.id;

                                                    const nome =
                                                        category.nome ??
                                                        category.Nome ??
                                                        category.name;

                                                    return (
                                                        <option
                                                            key={id ?? `categoria-edicao-${index}`}
                                                            value={id ?? ""}
                                                            disabled={id == null}
                                                        >
                                                            {nome ?? "Categoria sem nome"}
                                                        </option>
                                                    );
                                                })}
                                            </select>
                                        </div>

                                        <InputField
                                            label="ANO"
                                            placeholder="Ano"
                                            value={String(editingBook.year ?? "")}
                                            onChange={(value) =>
                                                setEditingBook((prev) => ({
                                                    ...prev,
                                                    year: value,
                                                }))
                                            }
                                        />

                                        <InputField
                                            label="PÁGINAS"
                                            placeholder="Páginas"
                                            value={String(editingBook.pages ?? "")}
                                            onChange={(value) =>
                                                setEditingBook((prev) => ({
                                                    ...prev,
                                                    pages: value,
                                                }))
                                            }
                                        />

                                        <div className="sm:col-span-2">
                                            <TextAreaField
                                                label="DESCRIÇÃO"
                                                placeholder="Descrição"
                                                value={editingBook.description ?? ""}
                                                onChange={(value) =>
                                                    setEditingBook((prev) => ({
                                                        ...prev,
                                                        description: value,
                                                    }))
                                                }
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <InputField
                                                label="URL DA CAPA"
                                                placeholder="URL da capa"
                                                value={editingBook.cover ?? ""}
                                                onChange={(value) =>
                                                    setEditingBook((prev) => ({
                                                        ...prev,
                                                        cover: value,
                                                    }))
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-3 mt-6">
                                        <button
                                            onClick={() => setEditingBook(null)}
                                            disabled={savingBook}
                                            className="flex-1 py-2.5 border border-border text-muted-foreground text-sm rounded hover:bg-muted transition-colors"
                                        >
                                            Cancelar
                                        </button>

                                        <button
                                            onClick={handleSaveEdit}
                                            disabled={savingBook}
                                            className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm rounded hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <Check className="w-4 h-4" />
                                            {savingBook ? "Salvando..." : "Salvar"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col gap-3">
                            {books.map((book) => (
                                <div
                                    key={book.id}
                                    className="bg-card border border-border rounded-lg p-4 flex items-center gap-4 group hover:shadow-sm transition-shadow"
                                >
                                    <div className="w-10 h-14 rounded overflow-hidden flex-shrink-0 bg-muted">
                                        <img
                                            src={book.cover}
                                            alt={book.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3
                                            className="font-bold text-foreground text-sm leading-tight"
                                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                                        >
                                            {book.title}
                                        </h3>

                                        <p className="text-muted-foreground text-xs mt-0.5">
                                            {book.author} · {book.genre} · {book.year}
                                        </p>
                                    </div>

                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                                        <button
                                            onClick={() => abrirEdicao(book)}
                                            className="flex items-center gap-1.5 px-3 py-1.5 border border-border text-muted-foreground text-xs rounded hover:border-primary hover:text-primary transition-colors"
                                        >
                                            <Pencil className="w-3 h-3" />
                                            Editar
                                        </button>

                                        {deleteConfirm === book.id ? (
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => setDeleteConfirm(null)}
                                                    className="px-2 py-1.5 text-xs border border-border rounded text-muted-foreground hover:bg-muted transition-colors"
                                                >
                                                    Não
                                                </button>

                                                <button
                                                    onClick={async () => {
                                                        try {
                                                            await onDeleteBook(book.id);
                                                            setDeleteConfirm(null);
                                                        } catch (error) {
                                                            setBookError(
                                                                error.message ||
                                                                "Não foi possível excluir o livro."
                                                            );
                                                        }
                                                    }}
                                                    className="px-2 py-1.5 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                                                >
                                                    Deletar
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setDeleteConfirm(book.id)}
                                                className="flex items-center gap-1.5 px-3 py-1.5 border border-red-200 text-red-500 text-xs rounded hover:bg-red-50 transition-colors"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                                Deletar
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ====================================== */}
                {/* HISTÓRICO */}
                {/* ====================================== */}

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
                                {(history ?? []).length} registros
                            </p>
                        </div>

                        <HistoryList
                            ratings={ratings}
                            onRateBook={(book) => setRatingBook(book)}
                            onOpenBook={onOpenBook}
                        />
                    </div>
                )}

                {/* ====================================== */}
                {/* LIVROS SALVOS */}
                {/* ====================================== */}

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

                {/* ====================================== */}
                {/* CONFIGURAÇÕES */}
                {/* ====================================== */}

                {activeTab === "settings" && (
                    <div className="max-w-md">
                        <h2
                            className="text-lg font-bold text-foreground mb-6"
                            style={{ fontFamily: "'Libre Baskerville', serif" }}
                        >
                            Configurações da Conta
                        </h2>

                        {profileMessage && (
                            <div className="mb-5 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
                                {profileMessage}
                            </div>
                        )}

                        {profileError && (
                            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                                {profileError}
                            </div>
                        )}

                        <form
                            onSubmit={async (e) => {
                                e.preventDefault();

                                setProfileMessage("");
                                setProfileError("");

                                if (
                                    !profileData.nome.trim() ||
                                    !profileData.email.trim()
                                ) {
                                    setProfileError(
                                        "Preencha o nome e o e-mail."
                                    );
                                    return;
                                }

                                if (
                                    profileData.novaSenha &&
                                    profileData.novaSenha !== profileData.confirmarSenha
                                ) {
                                    setProfileError(
                                        "A confirmação da nova senha não corresponde."
                                    );
                                    return;
                                }

                                if (
                                    profileData.novaSenha &&
                                    profileData.novaSenha.length < 6
                                ) {
                                    setProfileError(
                                        "A nova senha deve ter pelo menos 6 caracteres."
                                    );
                                    return;
                                }

                                try {
                                    setSavingProfile(true);

                                    await handleUpdateUser({
                                        nome: profileData.nome,
                                        email: profileData.email,
                                        senhaAtual: profileData.senhaAtual,
                                        novaSenha: profileData.novaSenha,
                                    });

                                    setProfileData((prev) => ({
                                        ...prev,
                                        senhaAtual: "",
                                        novaSenha: "",
                                        confirmarSenha: "",
                                    }));

                                    setProfileMessage(
                                        "Informações atualizadas com sucesso!"
                                    );
                                } catch (error) {
                                    setProfileError(
                                        error.message ||
                                        "Não foi possível atualizar seus dados."
                                    );
                                } finally {
                                    setSavingProfile(false);
                                }
                            }}
                            className="flex flex-col gap-5"
                        >
                            <InputField
                                label="NOME COMPLETO"
                                placeholder="Seu nome completo"
                                value={profileData.nome}
                                onChange={(value) =>
                                    setProfileData((prev) => ({
                                        ...prev,
                                        nome: value,
                                    }))
                                }
                            />

                            <InputField
                                label="E-MAIL INSTITUCIONAL"
                                type="email"
                                placeholder="seuemail@biblioteca.br"
                                value={profileData.email}
                                onChange={(value) =>
                                    setProfileData((prev) => ({
                                        ...prev,
                                        email: value,
                                    }))
                                }
                            />

                            <div className="pt-2 border-t border-border">
                                <h3 className="text-sm font-medium text-foreground mb-4">
                                    Alterar senha
                                </h3>

                                <div className="flex flex-col gap-4">
                                    <InputField
                                        label="SENHA ATUAL"
                                        type="password"
                                        placeholder="Digite sua senha atual"
                                        value={profileData.senhaAtual}
                                        onChange={(value) =>
                                            setProfileData((prev) => ({
                                                ...prev,
                                                senhaAtual: value,
                                            }))
                                        }
                                    />

                                    <InputField
                                        label="NOVA SENHA"
                                        type="password"
                                        placeholder="Digite a nova senha"
                                        value={profileData.novaSenha}
                                        onChange={(value) =>
                                            setProfileData((prev) => ({
                                                ...prev,
                                                novaSenha: value,
                                            }))
                                        }
                                    />

                                    <InputField
                                        label="CONFIRMAR NOVA SENHA"
                                        type="password"
                                        placeholder="Digite novamente a nova senha"
                                        value={profileData.confirmarSenha}
                                        onChange={(value) =>
                                            setProfileData((prev) => ({
                                                ...prev,
                                                confirmarSenha: value,
                                            }))
                                        }
                                    />
                                </div>

                                <p className="text-xs text-muted-foreground mt-3">
                                    Se não quiser alterar sua senha, deixe os três campos de senha vazios.
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={savingProfile}
                                className="py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors disabled:opacity-50"
                            >
                                {savingProfile
                                    ? "Salvando..."
                                    : "Salvar alterações"}
                            </button>
                        </form>
                    </div>
                )}
            </div>

            {ratingBook && (
                <RatingModal
                    book={ratingBook}
                    existing={ratings.find(
                        (rating) => rating.bookId === ratingBook.id
                    )}
                    onClose={() => setRatingBook(null)}
                    onSave={(id, rating, comment) => {
                        onRateBook(ratingBook, rating, comment);
                        setRatingBook(null);
                    }}
                />
            )}
        </div>
    );
}
