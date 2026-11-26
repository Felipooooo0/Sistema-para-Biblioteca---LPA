
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  ADMIN_EMAIL,
  INITIAL_BOOKS,
  INITIAL_HISTORY,
  genMatricula,
} from "../data/libraryData";

import {
  listarAutores,
  listarCategorias,
  listarUsuarios,
  cadastrarUsuario,
  alterarUsuario,
  listarBibliotecarios,
  cadastrarBibliotecario,
  alterarBibliotecario,
  excluirBibliotecario,
  listarEbooks,
  cadastrarEbook,
  alterarEbook,
  excluirEbook,
  listarAvaliacoes,
  cadastrarAvaliacao,
  alterarAvaliacao,
  listarProgressos,
} from "../services/api";

import {
  normalizarEbook,
  montarPayloadEbook,
  normalizarProgresso,
  normalizarBibliotecario,
} from "../utils/bibliotecaAdapters";

const BibliotecaContext = createContext(null);

export function BibliotecaProvider({ children }) {
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [savedBooks, setSavedBooks] = useState([]);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [pendingEmployees, setPendingEmployees] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [apiError, setApiError] = useState(null);

  // ======================================================
  // SESSÃO DO USUÁRIO
  // ======================================================

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const salvo = localStorage.getItem("bv_current_user");
      return salvo ? JSON.parse(salvo) : null;
    } catch {
      return null;
    }
  });

  const [userType, setUserType] = useState(() => {
    return localStorage.getItem("bv_user_type") || null;
  });

  const loggedIn = Boolean(currentUser);

  const salvarSessao = (usuario, role) => {
    setCurrentUser(usuario);
    setUserType(role);

    localStorage.setItem(
      "bv_current_user",
      JSON.stringify(usuario)
    );

    localStorage.setItem("bv_user_type", role);
  };

  // ======================================================
  // ATUALIZAR INFORMAÇÕES DO USUÁRIO
  // ======================================================

  const handleUpdateUser = async ({
    nome,
    email,
    senhaAtual,
    novaSenha
  }) => {
    if (!currentUser) {
      throw new Error("Nenhum usuário está logado.");
    }

    const userId =
      currentUser.user_id ??
      currentUser.User_ID ??
      currentUser.id;

    if (!userId) {
      throw new Error("Não foi possível identificar o usuário.");
    }

    // Busca os usuários cadastrados no banco.
    const listaUsuarios = await listarUsuarios();

    const usuarioBanco = listaUsuarios.find(
      (u) =>
        String(u.user_id ?? u.User_ID ?? u.id) === String(userId)
    );

    if (!usuarioBanco) {
      throw new Error("Usuário não encontrado.");
    }

    const senhaBanco = usuarioBanco.senha ?? usuarioBanco.Senha;

    // A senha atual só é obrigatória quando o usuário deseja
    // cadastrar uma nova senha.
    if (novaSenha) {
      if (!senhaAtual) {
        throw new Error("Informe sua senha atual.");
      }

      if (senhaBanco !== senhaAtual) {
        throw new Error("A senha atual está incorreta.");
      }
    }

    // Monta o payload com os campos que serão atualizados.
    const payload = {
      nome: nome.trim(),
      email: email.trim(),
    };

    if (novaSenha) {
      payload.senha = novaSenha;
    }

    // Envia a atualização para o FastAPI.
    const resposta = await alterarUsuario(userId, payload);

    // Atualiza os dados da sessão sem perder outras informações.
    const usuarioAtualizado = {
      ...currentUser,
      ...(resposta && typeof resposta === "object" ? resposta : {}),
      nome: resposta?.nome ?? resposta?.Nome ?? payload.nome,
      email: resposta?.email ?? resposta?.Email ?? payload.email,
      user_id: userId,
    };

    salvarSessao(usuarioAtualizado, userType);

    return usuarioAtualizado;
  };

  // ======================================================
  // LOGOUT
  // ======================================================

  const handleLogout = () => {
    setCurrentUser(null);
    setUserType(null);

    localStorage.removeItem("bv_current_user");
    localStorage.removeItem("bv_user_type");
  };

  // ======================================================
  // CARREGAR DADOS DA API
  // ======================================================

  const carregarDados = useCallback(async () => {
    setLoadingData(true);
    setApiError(null);

    try {
      const [
        autoresRes,
        categoriasRes,
        ebooksRes,
      ] = await Promise.allSettled([
        listarAutores(),
        listarCategorias(),
        listarEbooks(),
      ]);

      const listaAutores =
        autoresRes.status === "fulfilled" &&
          Array.isArray(autoresRes.value)
          ? autoresRes.value
          : [];

      const listaCategorias =
        categoriasRes.status === "fulfilled" &&
          Array.isArray(categoriasRes.value)
          ? categoriasRes.value
          : [];

      setAuthors(listaAutores);
      setCategories(listaCategorias);

      let livrosNormalizados = INITIAL_BOOKS;

      if (
        ebooksRes.status === "fulfilled" &&
        Array.isArray(ebooksRes.value)
      ) {
        livrosNormalizados = ebooksRes.value.map((item) =>
          normalizarEbook(
            item,
            listaAutores,
            listaCategorias
          )
        );

        setBooks(livrosNormalizados);
      } else if (ebooksRes.status === "rejected") {
        setApiError(
          "Não foi possível conectar ao servidor da API em http://127.0.0.1:8000."
        );
      }

      // Carrega os demais dados.

      const [
        progressosRes,
        avaliacoesRes,
        bibliotecariosRes,
      ] = await Promise.allSettled([
        listarProgressos(),
        listarAvaliacoes(),
        listarBibliotecarios(),
      ]);

      if (
        progressosRes.status === "fulfilled" &&
        Array.isArray(progressosRes.value)
      ) {
        setHistory(
          progressosRes.value.map((p) =>
            normalizarProgresso(
              p,
              livrosNormalizados
            )
          )
        );
      }

      if (
        avaliacoesRes.status === "fulfilled" &&
        Array.isArray(avaliacoesRes.value)
      ) {
        setRatings(
          avaliacoesRes.value.map((av) => ({
            id: av.avac_id ?? av.id,
            bookId:
              av.ebook_id ??
              av.livro_id ??
              av.bookId,
            userId:
              av.user_id ??
              av.usuario_id ??
              av.User_ID,
            rating: Number(
              av.nota ??
              av.rating ??
              0
            ),
            comment:
              av.comentario ??
              av.comment ??
              "",
            ratedAt:
              av.criado_em ??
              av.ratedAt ??
              new Date().toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              }),
              userName: av.nome_usuario ?? av.nome ?? "Leitor",
          }))
        );
      }

      if (
        bibliotecariosRes.status === "fulfilled" &&
        Array.isArray(bibliotecariosRes.value)
      ) {
        setPendingEmployees(
          bibliotecariosRes.value.map(
            normalizarBibliotecario
          )
        );
      }
    } catch (error) {
      console.error(
        "Erro ao carregar os dados da biblioteca:",
        error
      );

      setApiError(
        error.message ||
        "Ocorreu um erro ao carregar os dados."
      );
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  // ======================================================
  // LOGIN
  // ======================================================

  const handleLogin = async (
    typeOrCredentials,
    maybeEmail,
    maybePassword
  ) => {
    const selectedType =
      typeof typeOrCredentials === "string"
        ? typeOrCredentials
        : typeOrCredentials?.type || "client";

    const email =
      typeof typeOrCredentials === "string"
        ? maybeEmail
        : typeOrCredentials?.email;

    const password =
      typeof typeOrCredentials === "string"
        ? maybePassword
        : typeOrCredentials?.password;

    const emailLimpo = (email || "")
      .trim()
      .toLowerCase();

    if (!emailLimpo || !password) {
      throw new Error("Informe o e-mail e a senha.");
    }

    // Login de administrador.

    if (emailLimpo === ADMIN_EMAIL.toLowerCase()) {
      const adminUser = {
        email: ADMIN_EMAIL,
        nome: "Administrador do Sistema",
        name: "Administrador do Sistema",
        role: "admin",
      };

      salvarSessao(adminUser, "admin");

      return adminUser;
    }

    // Busca usuário no banco.

    const listaUsuarios = await listarUsuarios();

    const usuarioEncontrado = listaUsuarios.find(
      (u) =>
        (u.email || u.Email || "")
          .trim()
          .toLowerCase() === emailLimpo
    );

    const senhaBanco =
      usuarioEncontrado?.senha ??
      usuarioEncontrado?.Senha;

    if (
      !usuarioEncontrado ||
      !senhaBanco ||
      senhaBanco !== password
    ) {
      throw new Error("E-mail ou senha incorretos.");
    }

    const userId =
      usuarioEncontrado.user_id ??
      usuarioEncontrado.User_ID ??
      usuarioEncontrado.id;

    // Login como funcionário.

    if (selectedType === "employee") {
      const listaBiblio = await listarBibliotecarios();

      const vinculoBiblio = listaBiblio.find(
        (b) =>
          String(b.user_id ?? b.User_ID) ===
          String(userId)
      );

      if (!vinculoBiblio) {
        throw new Error(
          "Esta conta não possui cadastro de funcionário (Bibliotecário)."
        );
      }

      const funcionarioLogado = {
        ...usuarioEncontrado,
        user_id: userId,
        biblio_id:
          vinculoBiblio.biblio_id ??
          vinculoBiblio.Biblio_ID,
        matricula:
          vinculoBiblio.matricula ??
          vinculoBiblio.Matricula,
        role: "employee",
      };

      salvarSessao(funcionarioLogado, "employee");

      return funcionarioLogado;
    }

    // Login normal como leitor.

    const role =
      usuarioEncontrado.role === "admin"
        ? "admin"
        : "client";

    const leitorLogado = {
      ...usuarioEncontrado,
      user_id: userId,
      role,
    };

    salvarSessao(leitorLogado, role);

    return leitorLogado;
  };

  // ======================================================
  // CADASTRO DE LEITOR
  // ======================================================

  const handleRegisterClient = async ({
    name,
    email,
    birth,
    password,
  }) => {
    const payload = {
      nome: name,
      name,
      email,
      data_nascimento: birth || null,
      birth: birth || null,
      senha: password,
      password,
    };

    const criado = await cadastrarUsuario(payload);

    return criado;
  };

  // ======================================================
  // SALVAR LIVROS
  // ======================================================

  const handleToggleSave = (id) => {
    setSavedBooks((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  // ======================================================
  // CADASTRAR E-BOOK
  // POST /ebooks
  // ======================================================

  const handleAddBook = async (book) => {
    try {
      // Converte os dados da interface para o formato do FastAPI.
      const payload = montarPayloadEbook(
        book,
        authors,
        categories
      );

      console.log(
        "Payload enviado para cadastrar e-book:",
        payload
      );

      // Envia o livro para a API.
      const criado = await cadastrarEbook(payload);

      // Combina os dados enviados com a resposta do backend.
      const dadosLivro = {
        ...book,
        ...payload,
        ...(criado && typeof criado === "object"
          ? criado
          : {}),
      };

      // Garante um ID caso a API não retorne um objeto completo.
      if (
        dadosLivro.ebook_id == null &&
        dadosLivro.EBook_ID == null &&
        dadosLivro.id == null
      ) {
        dadosLivro.id = Date.now();
      }

      const livroNormalizado = normalizarEbook(
        dadosLivro,
        authors,
        categories
      );

      setBooks((prev) => [
        ...prev,
        livroNormalizado,
      ]);

      return livroNormalizado;
    } catch (error) {
      console.error(
        "Erro ao cadastrar e-book:",
        error
      );

      throw error;
    }
  };

  // ======================================================
  // EXCLUIR E-BOOK
  // DELETE /ebooks/:id
  // ======================================================

  const handleDeleteBook = async (id) => {
    await excluirEbook(id);

    setBooks((prev) =>
      prev.filter(
        (b) => String(b.id) !== String(id)
      )
    );

    setSavedBooks((prev) =>
      prev.filter(
        (x) => String(x) !== String(id)
      )
    );
  };

  // ======================================================
  // EDITAR E-BOOK
  // PUT /ebooks/:id
  // ======================================================

  const handleEditBook = async (updated) => {
    try {
      const ebookId =
        updated.id ??
        updated.ebook_id ??
        updated.EBook_ID;

      if (ebookId == null) {
        throw new Error(
          "Não foi possível identificar o ID do livro para edição."
        );
      }

      // Converte os dados para o formato esperado pelo FastAPI.
      const payload = montarPayloadEbook(
        updated,
        authors,
        categories
      );

      console.log(
        "Payload enviado para editar e-book:",
        payload
      );

      // Atualiza o registro no banco.
      const atualizado = await alterarEbook(
        ebookId,
        payload
      );

      // O payload deve prevalecer sobre os IDs antigos do objeto.
      const dadosLivro = {
        ...updated,
        ...payload,
        ...(atualizado && typeof atualizado === "object"
          ? atualizado
          : {}),
      };

      // Garante que o ID original continue presente.
      if (
        dadosLivro.ebook_id == null &&
        dadosLivro.EBook_ID == null &&
        dadosLivro.id == null
      ) {
        dadosLivro.id = ebookId;
      }

      const livroNormalizado = normalizarEbook(
        dadosLivro,
        authors,
        categories
      );

      setBooks((prev) =>
        prev.map((book) =>
          String(book.id) === String(ebookId)
            ? livroNormalizado
            : book
        )
      );

      return livroNormalizado;
    } catch (error) {
      console.error(
        "Erro ao editar e-book:",
        error
      );

      throw error;
    }
  };

  // ======================================================
  // SOLICITAÇÃO DE FUNCIONÁRIO
  // POST /bibliotecarios
  // ======================================================

  const handleSubmitEmployeeRequest = async (
    name,
    email,
    birth
  ) => {
    const payload = {
      nome: name,
      name,
      email,
      data_nascimento: birth || null,
      birth: birth || null,
      status: "Pendente",
    };

    const criado = await cadastrarBibliotecario(
      payload
    );

    const normalizado = normalizarBibliotecario(
      criado && typeof criado === "object"
        ? {
          ...payload,
          ...criado,
        }
        : {
          ...payload,
          id: Date.now(),
        }
    );

    setPendingEmployees((prev) => [
      ...prev,
      normalizado,
    ]);

    return normalizado;
  };

  // ======================================================
  // APROVAR FUNCIONÁRIO
  // PUT /bibliotecarios/:id
  // ======================================================

  const handleApproveEmployee = async (id) => {
    const atual = pendingEmployees.find(
      (e) => String(e.id) === String(id)
    );

    const matriculaGerada =
      atual?.matricula ||
      genMatricula(
        pendingEmployees.filter(
          (x) => x.status === "Aprovado"
        ).length
      );

    const payload = {
      ...(atual?.raw || {}),
      nome: atual?.name,
      email: atual?.email,
      status: "Aprovado",
      aprovado: true,
      matricula: matriculaGerada,
    };

    const atualizado = await alterarBibliotecario(
      id,
      payload
    );

    const normalizado = normalizarBibliotecario({
      ...payload,
      ...(atualizado && typeof atualizado === "object"
        ? atualizado
        : {}),
      id,
      status: "Aprovado",
      matricula:
        atualizado?.matricula ||
        matriculaGerada,
    });

    setPendingEmployees((prev) =>
      prev.map((e) =>
        String(e.id) === String(id)
          ? normalizado
          : e
      )
    );
  };

  // ======================================================
  // RECUSAR FUNCIONÁRIO
  // PUT /bibliotecarios/:id
  // ======================================================

  const handleRejectEmployee = async (id) => {
    const atual = pendingEmployees.find(
      (e) => String(e.id) === String(id)
    );

    try {
      await alterarBibliotecario(id, {
        ...(atual?.raw || {}),
        nome: atual?.name,
        email: atual?.email,
        status: "Recusado",
        aprovado: false,
      });
    } catch {
      await excluirBibliotecario(id);
    }

    setPendingEmployees((prev) =>
      prev.map((e) =>
        String(e.id) === String(id)
          ? {
            ...e,
            status: "Recusado",
          }
          : e
      )
    );
  };

  // ======================================================
  // AVALIAR LIVRO
  // POST /avaliacoes
  // ======================================================


  const handleRateBook = async (bookOrId, rating, comment = "") => {
    try {
      const userId =
        currentUser?.user_id ??
        currentUser?.User_ID ??
        currentUser?.id;

      // Aceita tanto o objeto do livro quanto seu ID.
      const ebookId =
        typeof bookOrId === "object"
          ? (
            bookOrId?.id ??
            bookOrId?.ebook_id ??
            bookOrId?.EBook_ID
          )
          : bookOrId;

      if (userId == null) {
        throw new Error("Não foi possível identificar o usuário logado.");
      }

      if (ebookId == null) {
        throw new Error("Não foi possível identificar o livro.");
      }

      const usuarioId = Number(userId);
      const livroId = Number(ebookId);
      const nota = Number(rating);

      if (
        !Number.isInteger(usuarioId) ||
        !Number.isInteger(livroId) ||
        !Number.isInteger(nota) ||
        nota < 1 ||
        nota > 5
      ) {
        throw new Error("Os dados da avaliação são inválidos.");
      }

      // Procura uma avaliação deste usuário para este livro.
      const avaliacaoExistente = ratings.find(
        (r) =>
          String(r.bookId) === String(livroId) &&
          String(r.userId) === String(usuarioId)
      );

      const payload = {
        nota,
        user_id: usuarioId,
        ebook_id: livroId,
      };

      let resposta;

      if (avaliacaoExistente) {
        // Já existe avaliação: atualiza.
        console.log(
          "Atualizando avaliação:",
          avaliacaoExistente.id,
          payload
        );

        resposta = await alterarAvaliacao(
          avaliacaoExistente.id,
          {
            nota,
            user_id: usuarioId,
          }
        );
      } else {
        // Não existe avaliação: cadastra.
        console.log(
          "Cadastrando nova avaliação:",
          payload
        );

        resposta = await cadastrarAvaliacao(payload);
      }

      const novaAvaliacao = {
        id:
          resposta?.avac_id ??
          resposta?.id ??
          avaliacaoExistente?.id ??
          Date.now(),

        bookId: livroId,
        userId: usuarioId,

        rating: Number(
          resposta?.nota ?? nota
        ),

        comment,

        ratedAt: new Date().toLocaleDateString("pt-BR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      };

      // Atualiza somente a avaliação correspondente.
      setRatings((prev) => {
        const existe = prev.some(
          (r) =>
            String(r.bookId) === String(livroId) &&
            String(r.userId) === String(usuarioId)
        );

        if (existe) {
          return prev.map((r) =>
            String(r.bookId) === String(livroId) &&
              String(r.userId) === String(usuarioId)
              ? novaAvaliacao
              : r
          );
        }

        return [...prev, novaAvaliacao];
      });

      return novaAvaliacao;

    } catch (error) {
      console.error("Erro ao salvar avaliação:", error);
      throw error;
    }
  };

  // ======================================================
  // CONTEXTO
  // ======================================================

  return (
    <BibliotecaContext.Provider
      value={{
        currentUser,
        loggedIn,
        userType,

        authors,
        categories,
        books,
        savedBooks,
        history,
        pendingEmployees,
        ratings,

        loadingData,
        apiError,

        carregarDados,

        handleLogin,
        handleLogout,
        handleRegisterClient,
        handleUpdateUser,

        handleToggleSave,

        handleAddBook,
        handleDeleteBook,
        handleEditBook,

        handleSubmitEmployeeRequest,
        handleApproveEmployee,
        handleRejectEmployee,

        handleRateBook,
      }}
    >
      {children}
    </BibliotecaContext.Provider>
  );
}

export function useBiblioteca() {
  return useContext(BibliotecaContext);
}
