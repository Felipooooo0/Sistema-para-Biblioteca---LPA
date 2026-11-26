import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarAvaliacoes,
  cadastrarAvaliacao,
  excluirAvaliacao,
  listarUsuarios,
  listarEbooks,
} from "../services/api";

const formularioVazio = {
  nota: "",
  user_id: "",
  ebook_id: "",
};

function Avaliacoes() {
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [ebooks, setEbooks] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("nota");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarDados() {
    setErro("");

    try {
      const [dadosAvaliacoes, dadosUsuarios, dadosEbooks] = await Promise.all([
        listarAvaliacoes(),
        listarUsuarios(),
        listarEbooks(),
      ]);
      setAvaliacoes(dadosAvaliacoes);
      setUsuarios(dadosUsuarios);
      setEbooks(dadosEbooks);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os dados das avaliações.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario((atual) => ({
      ...atual,
      [name]: value,
    }));
  }

  function abrirFormulario() {
    setFormulario(formularioVazio);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setSearchParams({});
  }

  async function salvarAvaliacao(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      const dadosEnvio = {
        nota: Number(formulario.nota),
        user_id: Number(formulario.user_id),
        ebook_id: Number(formulario.ebook_id),
      };

      await cadastrarAvaliacao(dadosEnvio);
      setMensagem("Avaliação cadastrada com sucesso!");

      setFormulario(formularioVazio);
      setSearchParams({});
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar a avaliação.");
    } finally {
      setSalvando(false);
    }
  }

  const avaliacoesFiltradas = avaliacoes.filter((avaliacao) => {
    const valor = avaliacao[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerAvaliacao(avacId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir esta avaliação? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirAvaliacao(avacId);
      setMensagem("Avaliação excluída com sucesso!");
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir a avaliação.");
    }
  }

  function obterNomeUsuario(userId) {
    const user = usuarios.find((u) => u.user_id === userId);
    return user ? user.nome : `Usuário ID: ${userId}`;
  }

  function obterTituloEbook(ebookId) {
    const ebook = ebooks.find((e) => e.ebook_id === ebookId);
    return ebook ? ebook.titulo : `E-Book ID: ${ebookId}`;
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de Avaliações</h1>
          <p>Consulte as avaliações cadastradas ou realize uma nova avaliação.</p>
        </div>

        <Link className="botao botao-secundario" to="/">
          Voltar ao início
        </Link>
      </div>

      {!mostrarFormulario && (
        <button
          className="botao botao-principal"
          onClick={abrirFormulario}
        >
          Cadastrar avaliação
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>Nova avaliação</h2>

          <form onSubmit={salvarAvaliacao}>
            <div className="campos">
              <label>
                Nota (1 a 5)
                <input
                  name="nota"
                  type="number"
                  min="1"
                  max="5"
                  value={formulario.nota}
                  onChange={atualizarCampo}
                  required
                />
              </label>

              <label>
                Usuário
                <select
                  name="user_id"
                  value={formulario.user_id}
                  onChange={atualizarCampo}
                  required
                >
                  <option value="">Selecione um usuário</option>
                  {usuarios.map((u) => (
                    <option key={u.user_id} value={u.user_id}>
                      {u.nome} ({u.email})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                E-Book
                <select
                  name="ebook_id"
                  value={formulario.ebook_id}
                  onChange={atualizarCampo}
                  required
                >
                  <option value="">Selecione um e-book</option>
                  {ebooks.map((e) => (
                    <option key={e.ebook_id} value={e.ebook_id}>
                      {e.titulo}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="acoes-formulario">
              <button
                className="botao botao-principal"
                type="submit"
                disabled={salvando}
              >
                {salvando ? "Salvando..." : "Cadastrar avaliação"}
              </button>

              <button
                className="botao botao-cancelar"
                type="button"
                onClick={fecharFormulario}
              >
                Cancelar
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="filtros">
        <label>
          Filtrar por
          <select
            value={campoFiltro}
            onChange={(evento) => setCampoFiltro(evento.target.value)}
          >
            <option value="avac_id">Código</option>
            <option value="nota">Nota</option>
            <option value="user_id">ID do Usuário</option>
            <option value="ebook_id">ID do E-Book</option>
          </select>
        </label>

        <label>
          Texto para buscar
          <input
            type="text"
            value={textoFiltro}
            onChange={(evento) => setTextoFiltro(evento.target.value)}
            placeholder="Digite o que deseja encontrar"
          />
        </label>

        <button
          type="button"
          className="botao botao-principal"
          onClick={() => setTextoFiltro((texto) => texto.trim())}
        >
          Filtrar
        </button>

        <button
          type="button"
          className="botao botao-secundario"
          onClick={() => {
            setCampoFiltro("nota");
            setTextoFiltro("");
          }}
        >
          Limpar
        </button>
      </section>

      <h2>Avaliações cadastradas</h2>

      {carregando ? (
        <p>Carregando avaliações...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nota</th>
                <th>Usuário</th>
                <th>E-Book</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {avaliacoesFiltradas.map((avaliacao) => (
                <tr key={avaliacao.avac_id}>
                  <td>{avaliacao.avac_id}</td>
                  <td>{avaliacao.nota} ⭐</td>
                  <td>{obterNomeUsuario(avaliacao.user_id)}</td>
                  <td>{obterTituloEbook(avaliacao.ebook_id)}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerAvaliacao(avaliacao.avac_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {avaliacoesFiltradas.length === 0 && (
                <tr>
                  <td colSpan="5">
                    {avaliacoes.length === 0
                      ? "Nenhuma avaliação cadastrada."
                      : "Nenhuma avaliação encontrada para esse filtro."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default Avaliacoes;