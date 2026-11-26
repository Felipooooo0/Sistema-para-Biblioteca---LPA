import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarEbooks,
  cadastrarEbook,
  alterarEbook,
  excluirEbook,
  listarAutores,
  listarCategorias,
} from "../services/api";

const formularioVazio = {
  titulo: "",
  autor_id: "",
  ctego_id: "",
  ano: "",
  paginas: "",
  descricao: "",
  capa: "",
};

function Ebooks() {
  const [ebooks, setEbooks] = useState([]);
  const [autores, setAutores] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("titulo");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [ebookEditando, setEbookEditando] = useState(null);

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarDados() {
    setErro("");

    try {
      const [dadosEbooks, dadosAutores, dadosCategorias] = await Promise.all([
        listarEbooks(),
        listarAutores(),
        listarCategorias(),
      ]);
      setEbooks(dadosEbooks);
      setAutores(dadosAutores);
      setCategorias(dadosCategorias);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os e-books.");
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
    setEbookEditando(null);
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setEbookEditando(null);
    setSearchParams({});
  }

  async function salvarEbook(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      const dadosEnvio = {
        titulo: formulario.titulo,
        autor_id: Number(formulario.autor_id),
        ctego_id: Number(formulario.ctego_id),
        ano: formulario.ano !== "" ? Number(formulario.ano) : null,
        paginas: formulario.paginas !== "" ? Number(formulario.paginas) : null,
        descricao: formulario.descricao || null,
        capa: formulario.capa || null,
      };

      if (ebookEditando !== null) {
        await alterarEbook(ebookEditando, dadosEnvio);
        setMensagem("E-book alterado com sucesso!");
      } else {
        await cadastrarEbook(dadosEnvio);
        setMensagem("E-book cadastrado com sucesso!");
      }

      setFormulario(formularioVazio);
      setEbookEditando(null);
      setSearchParams({});
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar o e-book.");
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(ebook) {
    setFormulario({
      titulo: ebook.titulo ?? "",
      autor_id: ebook.autor_id ?? "",
      ctego_id: ebook.ctego_id ?? "",
      ano: ebook.ano ?? "",
      paginas: ebook.paginas ?? "",
      descricao: ebook.descricao ?? "",
      capa: ebook.capa ?? "",
    });

    setEbookEditando(ebook.ebook_id);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  const ebooksFiltrados = ebooks.filter((ebook) => {
    const valor = ebook[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerEbook(ebookId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este e-book? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirEbook(ebookId);
      setMensagem("E-book excluído com sucesso!");
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir o e-book.");
    }
  }

  function obterNomeAutor(autorId) {
    const autor = autores.find((a) => a.autor_id === autorId);
    return autor ? autor.nome : `Autor ID: ${autorId}`;
  }

  function obterNomeCategoria(ctegoId) {
    const cat = categorias.find((c) => c.ctego_id === ctegoId);
    return cat ? cat.nome : `Categoria ID: ${ctegoId}`;
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de E-Books</h1>
          <p>Consulte os e-books cadastrados ou realize um novo cadastro.</p>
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
          Cadastrar e-book
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {ebookEditando !== null ? "Alterar e-book" : "Novo e-book"}
          </h2>

          <form onSubmit={salvarEbook}>
            <div className="campos">
              <label>
                Título
                <input
                  name="titulo"
                  value={formulario.titulo}
                  onChange={atualizarCampo}
                  maxLength={255}
                  required
                />
              </label>

              <label>
                Autor
                <select
                  name="autor_id"
                  value={formulario.autor_id}
                  onChange={atualizarCampo}
                  required
                >
                  <option value="">Selecione um autor</option>
                  {autores.map((a) => (
                    <option key={a.autor_id} value={a.autor_id}>
                      {a.nome}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Categoria
                <select
                  name="ctego_id"
                  value={formulario.ctego_id}
                  onChange={atualizarCampo}
                  required
                >
                  <option value="">Selecione uma categoria</option>
                  {categorias.map((c) => (
                    <option key={c.ctego_id} value={c.ctego_id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Ano
                <input
                  name="ano"
                  type="number"
                  value={formulario.ano}
                  onChange={atualizarCampo}
                />
              </label>

              <label>
                Páginas
                <input
                  name="paginas"
                  type="number"
                  value={formulario.paginas}
                  onChange={atualizarCampo}
                />
              </label>

              <label>
                Capa (URL ou nome do arquivo)
                <input
                  name="capa"
                  value={formulario.capa}
                  onChange={atualizarCampo}
                  maxLength={255}
                />
              </label>

              <label style={{ gridColumn: "1 / -1" }}>
                Descrição
                <textarea
                  name="descricao"
                  value={formulario.descricao}
                  onChange={atualizarCampo}
                  rows={3}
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
                  : ebookEditando !== null
                  ? "Salvar alterações"
                  : "Cadastrar e-book"}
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
            <option value="ebook_id">Código</option>
            <option value="titulo">Título</option>
            <option value="ano">Ano</option>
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
            setCampoFiltro("titulo");
            setTextoFiltro("");
          }}
        >
          Limpar
        </button>
      </section>

      <h2>E-Books cadastrados</h2>

      {carregando ? (
        <p>Carregando e-books...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Categoria</th>
                <th>Ano</th>
                <th>Páginas</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {ebooksFiltrados.map((ebook) => (
                <tr key={ebook.ebook_id}>
                  <td>{ebook.ebook_id}</td>
                  <td>{ebook.titulo}</td>
                  <td>{obterNomeAutor(ebook.autor_id)}</td>
                  <td>{obterNomeCategoria(ebook.ctego_id)}</td>
                  <td>{ebook.ano ?? "-"}</td>
                  <td>{ebook.paginas ?? "-"}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(ebook)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerEbook(ebook.ebook_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {ebooksFiltrados.length === 0 && (
                <tr>
                  <td colSpan="7">
                    {ebooks.length === 0
                      ? "Nenhum e-book cadastrado."
                      : "Nenhum e-book encontrado para esse filtro."}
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

export default Ebooks;