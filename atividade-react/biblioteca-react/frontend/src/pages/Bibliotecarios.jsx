import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarBibliotecarios,
  cadastrarBibliotecario,
  alterarBibliotecario,
  excluirBibliotecario,
  listarUsuarios,
} from "../services/api";

const formularioVazio = {
  user_id: "",
};

function Bibliotecarios() {
  const [bibliotecarios, setBibliotecarios] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("matricula");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [biblioEditando, setBiblioEditando] = useState(null);
  const [matriculaEditando, setMatriculaEditando] = useState("");

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarDados() {
    setErro("");

    try {
      const [dadosBiblio, dadosUsuarios] = await Promise.all([
        listarBibliotecarios(),
        listarUsuarios(),
      ]);
      setBibliotecarios(dadosBiblio);
      setUsuarios(dadosUsuarios);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os dados.");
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
    setBiblioEditando(null);
    setSearchParams({ acao: "cadastrar" });
    setMatriculaEditando("");
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setBiblioEditando(null);
    setSearchParams({});
    setMatriculaEditando("");
  }


  async function salvarBibliotecario(evento) {
    evento.preventDefault();

    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      const dadosEnvio = {
        user_id: Number(formulario.user_id),
      };

      if (biblioEditando !== null) {
        await alterarBibliotecario(biblioEditando, dadosEnvio);
        setMensagem("Bibliotecário alterado com sucesso!");
      } else {
        await cadastrarBibliotecario(dadosEnvio);
        setMensagem("Bibliotecário cadastrado com sucesso!");
      }

      setFormulario(formularioVazio);
      setBiblioEditando(null);
      setMatriculaEditando("");
      setSearchParams({});

      await carregarDados();

    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar o bibliotecário.");
    } finally {
      setSalvando(false);
    }
  }


  function prepararEdicao(biblio) {
    setFormulario({
      user_id: biblio.user_id ?? "",
    });

    setMatriculaEditando(biblio.matricula ?? "");
    setBiblioEditando(biblio.biblio_id);

    setMensagem("");
    setErro("");

    setSearchParams({ acao: "cadastrar" });
  }

  const bibliotecariosFiltrados = bibliotecarios.filter((biblio) => {
    const valor = biblio[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerBibliotecario(biblioId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este bibliotecário? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirBibliotecario(biblioId);
      setMensagem("Bibliotecário excluído com sucesso!");
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir o bibliotecário.");
    }
  }

  function obterNomeUsuario(userId) {
    const user = usuarios.find((u) => u.user_id === userId);
    return user ? user.nome : `Usuário ID: ${userId}`;
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de Bibliotecários</h1>
          <p>Consulte os bibliotecários cadastrados ou realize um novo cadastro.</p>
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
          Cadastrar bibliotecário
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {biblioEditando !== null ? "Alterar bibliotecário" : "Novo bibliotecário"}
          </h2>

          <form onSubmit={salvarBibliotecario}>
            <div className="campos">

              <div className="campos">
                {/* Seleção do usuário */}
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

                {/* Matrícula automática */}
                <label>
                  Matrícula

                  <div
                    style={{
                      padding: "10px",
                      border: "1px solid #ccc",
                      borderRadius: "6px",
                      backgroundColor: "#f5f5f5",
                    }}
                  >
                    {biblioEditando !== null ? (
                      <>
                        <strong>{matriculaEditando}</strong>

                        <small style={{ display: "block", marginTop: "5px" }}>
                          A matrícula original será mantida.
                        </small>
                      </>
                    ) : (
                      <>
                        <strong>Gerada automaticamente</strong>

                        <small style={{ display: "block", marginTop: "5px" }}>
                          Exemplo: BIB-{new Date().getFullYear()}-001
                        </small>
                      </>
                    )}
                  </div>
                </label>
              </div>

            </div>

            <div className="acoes-formulario">
              <button
                className="botao botao-principal"
                type="submit"
                disabled={salvando}
              >
                {salvando
                  ? "Salvando..."
                  : biblioEditando !== null
                    ? "Salvar alterações"
                    : "Cadastrar bibliotecário"}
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
            <option value="biblio_id">Código</option>
            <option value="matricula">Matrícula</option>
            <option value="user_id">ID do Usuário</option>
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
            setCampoFiltro("matricula");
            setTextoFiltro("");
          }}
        >
          Limpar
        </button>
      </section>

      <h2>Bibliotecários cadastrados</h2>

      {carregando ? (
        <p>Carregando bibliotecários...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nome do Usuário</th>
                <th>Matrícula</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {bibliotecariosFiltrados.map((biblio) => (
                <tr key={biblio.biblio_id}>
                  <td>{biblio.biblio_id}</td>
                  <td>{obterNomeUsuario(biblio.user_id)}</td>
                  <td>{biblio.matricula}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(biblio)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerBibliotecario(biblio.biblio_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {bibliotecariosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="4">
                    {bibliotecarios.length === 0
                      ? "Nenhum bibliotecário cadastrado."
                      : "Nenhum bibliotecário encontrado para esse filtro."}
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

export default Bibliotecarios;