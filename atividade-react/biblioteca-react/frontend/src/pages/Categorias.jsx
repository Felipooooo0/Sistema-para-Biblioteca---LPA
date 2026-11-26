import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarCategorias,
  cadastrarCategoria,
  alterarCategoria,
  excluirCategoria,
} from "../services/api";

const formularioVazio = {
  nome: "",
};

function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("nome");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [categoriaEditando, setCategoriaEditando] = useState(null);

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarCategorias() {
    setErro("");

    try {
      const dados = await listarCategorias();
      setCategorias(dados);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar as categorias.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarCategorias();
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
    setCategoriaEditando(null);
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setCategoriaEditando(null);
    setSearchParams({});
  }

  async function salvarCategoria(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      if (categoriaEditando !== null) {
        await alterarCategoria(categoriaEditando, formulario);
        setMensagem("Categoria alterada com sucesso!");
      } else {
        await cadastrarCategoria(formulario);
        setMensagem("Categoria cadastrada com sucesso!");
      }

      setFormulario(formularioVazio);
      setCategoriaEditando(null);
      setSearchParams({});
      await carregarCategorias();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar a categoria.");
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(categoria) {
    setFormulario({
      nome: categoria.nome ?? "",
    });

    setCategoriaEditando(categoria.ctego_id);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  const categoriasFiltradas = categorias.filter((categoria) => {
    const valor = categoria[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerCategoria(ctegoId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir esta categoria? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirCategoria(ctegoId);
      setMensagem("Categoria excluída com sucesso!");
      await carregarCategorias();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir a categoria.");
    }
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de Categorias</h1>
          <p>Consulte as categorias cadastradas ou realize um novo cadastro.</p>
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
          Cadastrar categoria
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {categoriaEditando !== null ? "Alterar categoria" : "Nova categoria"}
          </h2>

          <form onSubmit={salvarCategoria}>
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
                  : categoriaEditando !== null
                  ? "Salvar alterações"
                  : "Cadastrar categoria"}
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
            <option value="ctego_id">Código</option>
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

      <h2>Categorias cadastradas</h2>

      {carregando ? (
        <p>Carregando categorias...</p>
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
              {categoriasFiltradas.map((categoria) => (
                <tr key={categoria.ctego_id}>
                  <td>{categoria.ctego_id}</td>
                  <td>{categoria.nome}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(categoria)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerCategoria(categoria.ctego_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {categoriasFiltradas.length === 0 && (
                <tr>
                  <td colSpan="3">
                    {categorias.length === 0
                      ? "Nenhuma categoria cadastrada."
                      : "Nenhuma categoria encontrada para esse filtro."}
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

export default Categorias;