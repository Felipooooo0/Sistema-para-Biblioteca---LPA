
import { INITIAL_BOOKS } from "../data/libraryData";

// ======================================================
// FUNÇÕES AUXILIARES
// ======================================================

function obterIdAutor(autor) {
  return autor?.autor_id ?? autor?.Autor_ID ?? autor?.id ?? autor?.id_autor;
}

function obterIdCategoria(categoria) {
  return (
    categoria?.ctego_id ??
    categoria?.Ctego_ID ??
    categoria?.categoria_id ??
    categoria?.id ??
    categoria?.id_categoria
  );
}

function obterNome(item) {
  return item?.nome ?? item?.Nome ?? item?.name ?? "";
}

// ======================================================
// E-BOOKS
// ======================================================

export function normalizarEbook(item, autores = [], categorias = []) {
  const autorIdOriginal =
    item.autor_id ??
    item.Autor_ID ??
    item.author_id ??
    item.autor?.autor_id ??
    null;

  const categoriaIdOriginal =
    item.ctego_id ??
    item.Ctego_ID ??
    item.categoria_id ??
    item.category_id ??
    item.categoria?.ctego_id ??
    null;

  const autorId = autorIdOriginal == null ? null : Number(autorIdOriginal);
  const categoriaId =
    categoriaIdOriginal == null ? null : Number(categoriaIdOriginal);

  const autorObj = autores.find(
    (autor) => Number(obterIdAutor(autor)) === autorId
  );

  const categoriaObj = categorias.find(
    (categoria) => Number(obterIdCategoria(categoria)) === categoriaId
  );

  const capaPadrao =
    INITIAL_BOOKS[0]?.cover ??
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=420&fit=crop&auto=format";

  return {
    id: item.ebook_id ?? item.EBook_ID ?? item.id ?? item.id_ebook,

    title:
      item.titulo ??
      item.Titulo ??
      item.title ??
      "Sem título",

    author:
      item.autor?.nome ??
      item.autor?.Nome ??
      item.author ??
      item.autor_nome ??
      obterNome(autorObj) ??
      "Autor desconhecido",

    autor_id: autorId,

    genre:
      item.categoria?.nome ??
      item.categoria?.Nome ??
      item.genre ??
      item.genero ??
      item.categoria_nome ??
      obterNome(categoriaObj) ??
      "Geral",

    categoria_id: categoriaId,

    rating:
      Number(
        item.rating ??
        item.avaliacao_media ??
        item.media_avaliacao ??
        0
      ) || 0,

    cover:
      item.capa ??
      item.Capa ??
      item.capa_url ??
      item.cover ??
      item.imagem ??
      capaPadrao,

    pages:
      Number(
        item.paginas ??
        item.Paginas ??
        item.pages ??
        item.num_paginas ??
        0
      ) || 0,

    year:
      Number(
        item.ano ??
        item.Ano ??
        item.year ??
        item.ano_publicacao ??
        2025
      ) || 2025,

    description:
      item.descricao ??
      item.Descricao ??
      item.description ??
      item.sinopse ??
      "Sem descrição disponível.",

    raw: item,
  };
}

// Monta o payload exatamente no formato de EBookCreate do FastAPI.
export function montarPayloadEbook(book, autores = [], categorias = []) {
  const nomeAutor = String(
    book.author ?? book.autor ?? ""
  ).trim().toLowerCase();

  const nomeCategoria = String(
    book.genre ?? book.genero ?? ""
  ).trim().toLowerCase();

  const autorEncontrado = autores.find(
    (autor) =>
      obterNome(autor).trim().toLowerCase() === nomeAutor
  );

  const categoriaEncontrada = categorias.find(
    (categoria) =>
      obterNome(categoria).trim().toLowerCase() === nomeCategoria
  );

  const autorIdInformado =
    book.authorId ??
    book.autor_id ??
    book.author_id ??
    obterIdAutor(autorEncontrado);

  const categoriaIdInformado =
    book.categoryId ??
    book.ctego_id ??
    book.categoria_id ??
    book.category_id ??
    obterIdCategoria(categoriaEncontrada);

  const autorId = Number(autorIdInformado);
  const categoriaId = Number(categoriaIdInformado);

  if (!Number.isInteger(autorId) || autorId <= 0) {
    throw new Error(
      "Não foi possível identificar o ID do autor. Selecione um autor novamente."
    );
  }

  if (!Number.isInteger(categoriaId) || categoriaId <= 0) {
    throw new Error(
      "Não foi possível identificar o ID da categoria. Selecione uma categoria novamente."
    );
  }

  const titulo = String(book.title ?? book.titulo ?? "").trim();

  if (!titulo) {
    throw new Error("O título do livro é obrigatório.");
  }

  return {
    titulo,
    autor_id: autorId,
    ctego_id: categoriaId,
    ano: Number(book.year ?? book.ano) || null,
    paginas: Number(book.pages ?? book.paginas) || null,
    descricao: book.description ?? book.descricao ?? null,
    capa: book.cover ?? book.capa ?? null,
  };
}

// ======================================================
// PROGRESSO / HISTÓRICO
// ======================================================

export function normalizarProgresso(item, books = []) {
  const livroId = item.ebook_id ?? item.livro_id ?? item.book_id;

  const bookEncontrado =
    books.find((book) => String(book.id) === String(livroId)) ||
    (item.ebook ? normalizarEbook(item.ebook) : null) ||
    INITIAL_BOOKS[0];

  const statusMap = {
    concluido: "Concluído",
    concluído: "Concluído",
    completed: "Concluído",
    em_leitura: "Em leitura",
    "em leitura": "Em leitura",
    reading: "Em leitura",
    pausado: "Pausado",
    paused: "Pausado",
  };

  const chaveStatus = String(
    item.status ?? item.estado ?? "em_leitura"
  ).toLowerCase();

  return {
    id: item.id ?? item.progresso_id,

    userId:
      item.usuario_id ??
      item.user_id ??
      item.id_usuario ??
      item.usuario?.id ??
      null,

    userEmail: (
      item.usuario_email ??
      item.email ??
      item.usuario?.email ??
      ""
    ).toLowerCase(),

    book: bookEncontrado,

    readAt:
      item.readAt ??
      item.atualizado_em ??
      item.data_atualizacao ??
      item.criado_em ??
      "Recente",

    status: statusMap[chaveStatus] ?? item.status ?? "Em leitura",

    raw: item,
  };
}

// ======================================================
// BIBLIOTECÁRIOS
// ======================================================

export function normalizarBibliotecario(item) {
  const aprovado =
    item.aprovado === true ||
    item.status === "Aprovado" ||
    item.status === "aprovado" ||
    Boolean(item.matricula);

  const recusado =
    item.status === "Recusado" ||
    item.status === "recusado";

  return {
    id:
      item.id ??
      item.bibliotecario_id ??
      item.id_bibliotecario,

    name: item.name ?? item.nome ?? "Funcionário",

    email: item.email ?? "",

    birth:
      item.birth ??
      item.data_nascimento ??
      "",

    requestedAt:
      item.requestedAt ??
      item.criado_em ??
      item.data_solicitacao ??
      new Date().toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),

    status: recusado
      ? "Recusado"
      : aprovado
        ? "Aprovado"
        : "Pendente",

    matricula:
      item.matricula ??
      item.codigo_matricula ??
      "",

    raw: item,
  };
}
