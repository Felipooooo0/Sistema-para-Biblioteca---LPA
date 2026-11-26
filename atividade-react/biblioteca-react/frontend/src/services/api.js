const API_URL = "http://127.0.0.1:8000";





// ==========================================
// AUTORES
// ==========================================
export async function listarAutores() {

    const resposta = await fetch(`${API_URL}/autores`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar os autores.");
    }

    return resposta.json();
}

export async function cadastrarAutor(autor) {
    const resposta = await fetch(`${API_URL}/autores`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(autor),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível cadastrar o autor. Confira os dados informados."
        );
    }

    return dados;
}

export async function alterarAutor(autorId, autor) {
    const resposta = await fetch(`${API_URL}/autores/${autorId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(autor),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível alterar o autor."
        );
    }

    return dados;
}

export async function excluirAutor(autorId) {
    const resposta = await fetch(`${API_URL}/autores/${autorId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir o autor.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}








// ==========================================
// CATEGORIAS
// ==========================================
export async function listarCategorias() {
    const resposta = await fetch(`${API_URL}/categorias`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar as categorias.");
    }

    return resposta.json();
}

export async function cadastrarCategoria(categoria) {
    const resposta = await fetch(`${API_URL}/categorias`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(categoria),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível cadastrar a categoria."
        );
    }

    return dados;
}

export async function alterarCategoria(ctegoId, categoria) {
    const resposta = await fetch(`${API_URL}/categorias/${ctegoId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(categoria),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível alterar a categoria."
        );
    }

    return dados;
}

export async function excluirCategoria(ctegoId) {
    const resposta = await fetch(`${API_URL}/categorias/${ctegoId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir a categoria.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}





// ==========================================
// USUÁRIOS
// ==========================================
export async function listarUsuarios() {
    const resposta = await fetch(`${API_URL}/usuarios`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar os usuários.");
    }

    return resposta.json();
}

export async function cadastrarUsuario(usuario) {
    const resposta = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(usuario),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível cadastrar o usuário."
        );
    }

    return dados;
}

export async function alterarUsuario(userId, usuario) {
    const resposta = await fetch(`${API_URL}/usuarios/${userId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(usuario),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        let mensagem = "Não foi possível alterar o usuário.";

        if (typeof dados.detail === "string") {
            mensagem = dados.detail;
        } else if (Array.isArray(dados.detail)) {
            mensagem = dados.detail
                .map((erro) => {
                    const campo = erro.loc?.slice(1).join(".");
                    return campo
                        ? `${campo}: ${erro.msg}`
                        : erro.msg;
                })
                .join("\n");
        }

        throw new Error(mensagem);
    }

    return dados;
}

export async function excluirUsuario(userId) {
    const resposta = await fetch(`${API_URL}/usuarios/${userId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir o usuário.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}


// ==========================================
// BIBLIOTECÁRIOS
// ==========================================
export async function listarBibliotecarios() {
    const resposta = await fetch(`${API_URL}/bibliotecarios`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar os bibliotecários.");
    }

    return resposta.json();
}

export async function cadastrarBibliotecario(bibliotecario) {
    const resposta = await fetch(`${API_URL}/bibliotecarios`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(bibliotecario),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível cadastrar o bibliotecário."
        );
    }

    return dados;
}

export async function alterarBibliotecario(biblioId, bibliotecario) {
    const resposta = await fetch(`${API_URL}/bibliotecarios/${biblioId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(bibliotecario),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível alterar o bibliotecário."
        );
    }

    return dados;
}

export async function excluirBibliotecario(biblioId) {
    const resposta = await fetch(`${API_URL}/bibliotecarios/${biblioId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir o bibliotecário.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}


// ==========================================
// E-BOOKS
// ==========================================
export async function listarEbooks() {
    const resposta = await fetch(`${API_URL}/ebooks`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar os e-books.");
    }

    return resposta.json();
}

async function tratarErroEbook(resposta, mensagemPadrao) {
    let dados = {};

    try {
        dados = await resposta.json();
    } catch {
        throw new Error(mensagemPadrao);
    }

    if (typeof dados.detail === "string") {
        throw new Error(dados.detail);
    }

    if (Array.isArray(dados.detail)) {
        const mensagens = dados.detail.map((erro) => {
            const campo = Array.isArray(erro.loc)
                ? erro.loc.join(".")
                : "campo";

            return `${campo}: ${erro.msg}`;
        });

        throw new Error(mensagens.join(" | "));
    }

    throw new Error(mensagemPadrao);
}


export async function cadastrarEbook(ebook) {
    const resposta = await fetch(`${API_URL}/ebooks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(ebook),
    });

    if (!resposta.ok) {
        await tratarErroEbook(
            resposta,
            "Não foi possível cadastrar o e-book."
        );
    }

    return resposta.json();
}

export async function alterarEbook(ebookId, ebook) {
    const resposta = await fetch(`${API_URL}/ebooks/${ebookId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(ebook),
    });

    if (!resposta.ok) {
        await tratarErroEbook(
            resposta,
            "Não foi possível alterar o e-book."
        );
    }

    return resposta.json();
}

export async function excluirEbook(ebookId) {
    const resposta = await fetch(`${API_URL}/ebooks/${ebookId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir o e-book.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}


// ==========================================
// AVALIAÇÕES
// ==========================================
export async function listarAvaliacoes() {
    const resposta = await fetch(`${API_URL}/avaliacoes`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar as avaliações.");
    }

    return resposta.json();
}


export async function cadastrarAvaliacao(avaliacao) {
    const resposta = await fetch(`${API_URL}/avaliacoes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(avaliacao),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        let mensagem = "Não foi possível cadastrar a avaliação.";

        if (typeof dados.detail === "string") {
            mensagem = dados.detail;
        } else if (Array.isArray(dados.detail)) {
            mensagem = dados.detail
                .map((erro) => {
                    const campo = erro.loc?.slice(1).join(".");
                    return campo
                        ? `${campo}: ${erro.msg}`
                        : erro.msg;
                })
                .join(" | ");
        }

        throw new Error(mensagem);
    }

    return dados;
}

export async function alterarAvaliacao(avacId, avaliacao) {
    const resposta = await fetch(`${API_URL}/avaliacoes/${avacId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(avaliacao),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        let mensagem = "Não foi possível atualizar a avaliação.";

        if (typeof dados.detail === "string") {
            mensagem = dados.detail;
        } else if (Array.isArray(dados.detail)) {
            mensagem = dados.detail
                .map((erro) => {
                    const campo = erro.loc?.slice(1).join(".");
                    return campo
                        ? `${campo}: ${erro.msg}`
                        : erro.msg;
                })
                .join(" | ");
        }

        throw new Error(mensagem);
    }

    return dados;
}

export async function excluirAvaliacao(avacId) {
    const resposta = await fetch(`${API_URL}/avaliacoes/${avacId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir a avaliação.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}


// ==========================================
// PROGRESSO DO LIVRO
// ==========================================
export async function listarProgressos() {
    const resposta = await fetch(`${API_URL}/progressos`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar os progressos.");
    }

    return resposta.json();
}

export async function cadastrarProgresso(progresso) {
    const resposta = await fetch(`${API_URL}/progressos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(progresso),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível cadastrar o progresso."
        );
    }

    return dados;
}

export async function alterarProgresso(progressoId, progresso) {
    const resposta = await fetch(`${API_URL}/progressos/${progressoId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(progresso),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível alterar o progresso."
        );
    }

    return dados;
}

export async function excluirProgresso(progressoId) {
    const resposta = await fetch(`${API_URL}/progressos/${progressoId}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir o progresso.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}


// ==========================================
// CATÁLOGOS
// ==========================================
export async function listarCatalogos() {
    const resposta = await fetch(`${API_URL}/catalogos`);

    if (!resposta.ok) {
        throw new Error("Não foi possível listar os catálogos.");
    }

    return resposta.json();
}

export async function cadastrarCatalogo(catalogo) {
    const resposta = await fetch(`${API_URL}/catalogos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(catalogo),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível cadastrar o catálogo."
        );
    }

    return dados;
}

export async function alterarCatalogo(idCatag, catalogo) {
    const resposta = await fetch(`${API_URL}/catalogos/${idCatag}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(catalogo),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            typeof dados.detail === "string"
                ? dados.detail
                : "Não foi possível alterar o catálogo."
        );
    }

    return dados;
}

export async function excluirCatalogo(idCatag) {
    const resposta = await fetch(`${API_URL}/catalogos/${idCatag}`, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        let mensagem = "Não foi possível excluir o catálogo.";
        try {
            const dados = await resposta.json();
            if (typeof dados.detail === "string") {
                mensagem = dados.detail;
            }
        } catch {}
        throw new Error(mensagem);
    }

    if (resposta.status === 204) return;
    try {
        return await resposta.json();
    } catch {
        return;
    }
}