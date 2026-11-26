import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarCatalogos,
  cadastrarCatalogo,
  alterarCatalogo,
  excluirCatalogo,
  listarEbooks,
} from "../services/api";

const formularioVazio = {
  nome: "",
  descricao: "",
  ebooks_ids: [],
};

function Catalogos() {
  const [catalogos, setCatalogos] = useState([]);
  const [ebooks, setEbooks] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("nome");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [catalogoEditando, setCatalogoEditando] = useState(null);

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarDados() {
    setErro("");

    try {
      const [dadosCatalogos, dadosEbooks] = await Promise.all([
        listarCatalogos(),
        listarEbooks(),
      ]);
      setCatalogos(dadosCatalogos);
      setEbooks(dadosEbooks);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os catálogos.");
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

  function handleCheckboxEbook(ebookId) {
    setFormulario((atual) => {
      const jaExiste = atual.ebooks_ids.includes(ebookId);
      if (jaExiste) {
        return {
          ...atual,
          ebooks_ids: atual.ebooks_ids.filter((id) => id !== ebookId),
        };
      } else {
        return {
          ...atual,
          ebooks_ids: [...atual.ebooks_ids, ebookId],
        };
      }
    });
  }

  function abrirFormulario() {
    setFormulario(formularioVazio);
    setMensagem("");
    setErro("");
    setCatalogoEditando(null);
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setCatalogoEditando(null);
    setSearchParams({});
  }

  async function salvarCatalogo(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      const dadosEnvio = {
        nome: formulario.nome,
        descricao: formulario.descricao || null,
        ebooks_ids: formulario.ebooks_ids.map(Number),
      };

      if (catalogoEditando !== null) {
        await alterarCatalogo(catalogoEditando, dadosEnvio);
        setMensagem("Catálogo alterado com sucesso!");
      } else {
        await cadastrarCatalogo(dadosEnvio);
        setMensagem("Catálogo cadastrado com sucesso!");
      }

      setFormulario(formularioVazio);
      setCatalogoEditando(null);
      setSearchParams({});
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar o catálogo.");
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(catalogo) {
    setFormulario({
      nome: catalogo.nome ?? "",
      descricao: catalogo.descricao ?? "",
      ebooks_ids: catalogo.ebooks_ids ?? [],
    });

    setCatalogoEditando(catalogo.id_catag);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  const catalogosFiltrados = catalogos.filter((catalogo) => {
    const valor = catalogo[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerCatalogo(idCatag) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este catálogo? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirCatalogo(idCatag);
      setMensagem("Catálogo excluído com sucesso!");
      await carregarDados();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir o catálogo.");
    }
  }

  function obterTitulosEbooks(ebooksIds) {
    if (!ebooksIds || ebooksIds.length === 0) return "Nenhum e-book vinculado";
    return ebooksIds
      .map((id) => {
        const eb = ebooks.find((e) => e.ebook_id === id);
        return eb ? eb.titulo : `ID ${id}`;
      })
      .join(", ");
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de Catálogos</h1>
          <p>Consulte os catálogos cadastrados ou realize um novo cadastro.</p>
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
          Cadastrar catálogo
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {catalogoEditando !== null ? "Alterar catálogo" : "Novo catálogo"}
          </h2>

          <form onSubmit={salvarCatalogo}>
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

              <label style={{ gridColumn: "1 / -1" }}>
                Descrição
                <textarea
                  name="descricao"
                  value={formulario.descricao}
                  onChange={atualizarCampo}
                  rows={3}
                />
              </label>

              <fieldset style={{ gridColumn: "1 / -1", border: "1px solid #ccc", padding: "10px", borderRadius: "4px" }}>
                <legend style={{ fontWeight: "bold", padding: "0 5px" }}>Vincular E-Books</legend>
                <div style={{ maxHeight: "150px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "5px", marginTop: "5px" }}>
                  {ebooks.map((e) => (
                    <label key={e.ebook_id} style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "normal" }}>
                      <input
                        type="checkbox"
                        checked={formulario.ebooks_ids.includes(e.ebook_id)}
                        onChange={() => handleCheckboxEbook(e.ebook_id)}
                      />
                      {e.titulo}
                    </label>
                  ))}
                  {ebooks.length === 0 && <p>Nenhum e-book disponível.</p>}
                </div>
              </fieldset>
            </div>

            <div className="acoes-formulario">
              <button
                className="botao botao-principal"
                type="submit"
                disabled={salvando}
              >
                {salvando
                  ? "Salvando..."
                  : catalogoEditando !== null
                  ? "Salvar alterações"
                  : "Cadastrar catálogo"}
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
            <option value="id_catag">Código</option>
            <option value="nome">Nome</option>
            <option value="descricao">Descrição</option>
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

      <h2>Catálogos cadastrados</h2>

      {carregando ? (
        <p>Carregando catálogos...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nome</th>
                <th>Descrição</th>
                <th>E-Books Vinculados</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {catalogosFiltrados.map((catalogo) => (
                <tr key={catalogo.id_catag}>
                  <td>{catalogo.id_catag}</td>
                  <td>{catalogo.nome}</td>
                  <td>{catalogo.descricao || "-"}</td>
                  <td>{obterTitulosEbooks(catalogo.ebooks_ids)}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(catalogo)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerCatalogo(catalogo.id_catag)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {catalogosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="5">
                    {catalogos.length === 0
                      ? "Nenhum catálogo cadastrado."
                      : "Nenhum catálogo encontrado para esse filtro."}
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

export default Catalogos;