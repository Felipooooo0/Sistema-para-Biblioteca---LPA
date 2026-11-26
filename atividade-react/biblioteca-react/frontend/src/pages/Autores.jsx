import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarAutores,
  cadastrarAutor,
  alterarAutor,
  excluirAutor,
} from "../services/api";

const formularioVazio = {
  nome: "",
};

function Autores() {
  const [autores, setAutores] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("nome");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [autorEditando, setAutorEditando] = useState(null);

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarAutores() {
    setErro("");

    try {
      const dados = await listarAutores();
      setAutores(dados);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os autores.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAutores();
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
    setAutorEditando(null);
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setAutorEditando(null);
    setSearchParams({});
  }

  async function salvarAutor(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      if (autorEditando !== null) {
        await alterarAutor(autorEditando, formulario);
        setMensagem("Autor alterado com sucesso!");
      } else {
        await cadastrarAutor(formulario);
        setMensagem("Autor cadastrado com sucesso!");
      }

      setFormulario(formularioVazio);
      setAutorEditando(null);
      setSearchParams({});
      await carregarAutores();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar o autor.");
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(autor) {
    setFormulario({
      nome: autor.nome ?? "",
    });

    setAutorEditando(autor.autor_id);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  const autoresFiltrados = autores.filter((autor) => {
    const valor = autor[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerAutor(autorId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este autor? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirAutor(autorId);
      setMensagem("Autor excluído com sucesso!");
      await carregarAutores();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir o autor.");
    }
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de Autores</h1>
          <p>Consulte os autores cadastrados ou realize um novo cadastro.</p>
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
          Cadastrar autor
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {autorEditando !== null ? "Alterar autor" : "Novo autor"}
          </h2>

          <form onSubmit={salvarAutor}>
            <div className="campos">
              <label>
                Nome
                <input
                  name="nome"
                  value={formulario.nome}
                  onChange={atualizarCampo}
                  maxLength={255}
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
                  : autorEditando !== null
                  ? "Salvar alterações"
                  : "Cadastrar autor"}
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
            <option value="autor_id">Código</option>
            <option value="nome">Nome</option>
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
            setCampoFiltro("nome");
            setTextoFiltro("");
          }}
        >
          Limpar
        </button>
      </section>

      <h2>Autores cadastrados</h2>

      {carregando ? (
        <p>Carregando autores...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nome</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {autoresFiltrados.map((autor) => (
                <tr key={autor.autor_id}>
                  <td>{autor.autor_id}</td>
                  <td>{autor.nome}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(autor)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerAutor(autor.autor_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {autoresFiltrados.length === 0 && (
                <tr>
                  <td colSpan="3">
                    {autores.length === 0
                      ? "Nenhum autor cadastrado."
                      : "Nenhum autor encontrado para esse filtro."}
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

export default Autores;