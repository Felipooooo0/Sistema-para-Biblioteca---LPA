import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarProgressos,
  cadastrarProgresso,
  alterarProgresso,
  excluirProgresso,
  listarUsuarios,
  listarEbooks,
} from "../services/api";

const formularioVazio = {
  pagina_lidas: "",
  atualizacao: "",
  user_id: "",
  ebook_id: "",
};

function Progresso() {
  const [progressos, setProgressos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [ebooks, setEbooks] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("pagina_lidas");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [progressoEditando, setProgressoEditando] = useState(null);

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarDados() {
    setErro("");

    try {
      const [dadosProgressos, dadosUsuarios, dadosEbooks] = await Promise.all([
        listarProgressos(),
        listarUsuarios(),
        listarEbooks(),
      ]);
      setProgressos(dadosProgressos);
      setUsuarios(dadosUsuarios);
      setEbooks(dadosEbooks);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os dados de progresso.");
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
    setProgressoEditando(null);
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setProgressoEditando(null);
    setSearchParams({});
  }

  async function salvarProgresso(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      const dadosEnvio = {
        pagina_lidas: Number(formulario.pagina_lidas),
        atualizacao: formulario.atualizacao,
        user_id: Number(formulario.user_id),
        ebook_id: Number(formulario.ebook_id),
      };

      if (progressoEditando !== null) {
        await alterarProgresso(progressoEditando, dadosEnvio);
        setMensagem("Progresso alterado com sucesso!");
      } else {
        await cadastrarProgresso(dadosEnvio);
        setMensagem("Progresso cadastrado com sucesso!");
      }

      setFormulario(formularioVazio);
      setProgressoEditando(null);
      setSearchParams({});
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar o progresso.");
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(progresso) {
    setFormulario({
      pagina_lidas: progresso.pagina_lidas ?? "",
      atualizacao: progresso.atualizacao
        ? String(progresso.atualizacao).slice(0, 10)
        : "",
      user_id: progresso.user_id ?? "",
      ebook_id: progresso.ebook_id ?? "",
    });

    setProgressoEditando(progresso.progresso_id);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  const progressosFiltrados = progressos.filter((progresso) => {
    const valor = progresso[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerProgresso(progressoId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este registro de progresso? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirProgresso(progressoId);
      setMensagem("Progresso excluído com sucesso!");
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir o progresso.");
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
          <h1>Progresso de Leitura</h1>
          <p>Consulte o progresso dos leitores ou registre uma atualização.</p>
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
          Registrar progresso
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {progressoEditando !== null ? "Alterar progresso" : "Novo progresso"}
          </h2>

          <form onSubmit={salvarProgresso}>
            <div className="campos">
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

              <label>
                Páginas Lidas
                <input
                  name="pagina_lidas"
                  type="number"
                  min="0"
                  value={formulario.pagina_lidas}
                  onChange={atualizarCampo}
                  required
                />
              </label>

              <label>
                Data da Atualização
                <input
                  name="atualizacao"
                  type="date"
                  value={formulario.atualizacao}
                  onChange={atualizarCampo}
                  required
                />
              </label>
            </div>

            <div className="acoes-formulario">
              <button
                className="botao botao-principal"
                type="submit"
                disabled={salvando}
              >
                {salvando
                  ? "Salvando..."
                  : progressoEditando !== null
                  ? "Salvar alterações"
                  : "Registrar progresso"}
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
            <option value="progresso_id">Código</option>
            <option value="pagina_lidas">Páginas Lidas</option>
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
            setCampoFiltro("pagina_lidas");
            setTextoFiltro("");
          }}
        >
          Limpar
        </button>
      </section>

      <h2>Registros de Progresso</h2>

      {carregando ? (
        <p>Carregando progressos...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Usuário</th>
                <th>E-Book</th>
                <th>Páginas Lidas</th>
                <th>Progresso (%)</th>
                <th>Atualização</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {progressosFiltrados.map((progresso) => (
                <tr key={progresso.progresso_id}>
                  <td>{progresso.progresso_id}</td>
                  <td>{obterNomeUsuario(progresso.user_id)}</td>
                  <td>{obterTituloEbook(progresso.ebook_id)}</td>
                  <td>{progresso.pagina_lidas}</td>
                  <td>{progresso.prcnt_leitura !== undefined ? `${progresso.prcnt_leitura}%` : "-"}</td>
                  <td>{String(progresso.atualizacao).slice(0, 10)}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(progresso)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerProgresso(progresso.progresso_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {progressosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="7">
                    {progressos.length === 0
                      ? "Nenhum progresso registrado."
                      : "Nenhum progresso encontrado para esse filtro."}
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

export default Progresso;