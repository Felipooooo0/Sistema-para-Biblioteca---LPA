import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  listarUsuarios,
  cadastrarUsuario,
  alterarUsuario,
  excluirUsuario,
} from "../services/api";

const formularioVazio = {
  nome: "",
  email: "",
  senha: "",
  cpf: "",
  data_nasc: "",
};

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [campoFiltro, setCampoFiltro] = useState("nome");
  const [textoFiltro, setTextoFiltro] = useState("");
  const [formulario, setFormulario] = useState(formularioVazio);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [usuarioEditando, setUsuarioEditando] = useState(null);

  const mostrarFormulario = searchParams.get("acao") === "cadastrar";

  async function carregarUsuarios() {
    setErro("");

    try {
      const dados = await listarUsuarios();
      setUsuarios(dados);
    } catch (erro) {
      setErro(erro.message || "Não foi possível carregar os usuários.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarUsuarios();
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
    setUsuarioEditando(null);
    setSearchParams({ acao: "cadastrar" });
  }

  function fecharFormulario() {
    setFormulario(formularioVazio);
    setUsuarioEditando(null);
    setSearchParams({});
  }

  async function salvarUsuario(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro("");
    setMensagem("");

    try {
      if (usuarioEditando !== null) {
        await alterarUsuario(usuarioEditando, formulario);
        setMensagem("Usuário alterado com sucesso!");
      } else {
        await cadastrarUsuario(formulario);
        setMensagem("Usuário cadastrado com sucesso!");
      }

      setFormulario(formularioVazio);
      setUsuarioEditando(null);
      setSearchParams({});
      await carregarUsuarios();
    } catch (erro) {
      setErro(erro.message || "Não foi possível salvar o usuário.");
    } finally {
      setSalvando(false);
    }
  }

  function prepararEdicao(usuario) {
    setFormulario({
      nome: usuario.nome ?? "",
      email: usuario.email ?? "",
      senha: "",
      cpf: usuario.cpf ?? "",
      data_nasc: usuario.data_nasc
        ? String(usuario.data_nasc).slice(0, 10)
        : "",
    });

    setUsuarioEditando(usuario.user_id);
    setMensagem("");
    setErro("");
    setSearchParams({ acao: "cadastrar" });
  }

  const usuariosFiltrados = usuarios.filter((usuario) => {
    const valor = usuario[campoFiltro];

    if (valor === null || valor === undefined) {
      return false;
    }

    return String(valor)
      .toLowerCase()
      .includes(textoFiltro.trim().toLowerCase());
  });

  async function removerUsuario(userId) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este usuário? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirUsuario(userId);
      setMensagem("Usuário excluído com sucesso!");
      await carregarUsuarios();
    } catch (erro) {
      setErro(erro.message || "Não foi possível excluir o usuário.");
    }
  }

  return (
    <main className="pagina">
      <div className="topo-pagina">
        <div>
          <h1>Cadastro de Usuários</h1>
          <p>Consulte os usuários cadastrados ou realize um novo cadastro.</p>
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
          Cadastrar usuário
        </button>
      )}

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {mostrarFormulario && (
        <section className="formulario">
          <h2>
            {usuarioEditando !== null ? "Alterar usuário" : "Novo usuário"}
          </h2>

          <form onSubmit={salvarUsuario}>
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

              <label>
                E-mail
                <input
                  name="email"
                  type="email"
                  value={formulario.email}
                  onChange={atualizarCampo}
                  maxLength={255}
                  required
                />
              </label>

              <label>
                Senha
                <input
                  name="senha"
                  type="password"
                  value={formulario.senha}
                  onChange={atualizarCampo}
                  maxLength={255}
                  required
                />
              </label>

              <label>
                CPF
                <input
                  name="cpf"
                  value={formulario.cpf}
                  onChange={atualizarCampo}
                  maxLength={14}
                  required
                />
              </label>

              <label>
                Data de Nascimento
                <input
                  name="data_nasc"
                  type="date"
                  value={formulario.data_nasc}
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
                  : usuarioEditando !== null
                  ? "Salvar alterações"
                  : "Cadastrar usuário"}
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
            <option value="user_id">Código</option>
            <option value="nome">Nome</option>
            <option value="email">E-mail</option>
            <option value="cpf">CPF</option>
            <option value="data_nasc">Data de Nascimento</option>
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

      <h2>Usuários cadastrados</h2>

      {carregando ? (
        <p>Carregando usuários...</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>CPF</th>
                <th>Data de Nascimento</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {usuariosFiltrados.map((usuario) => (
                <tr key={usuario.user_id}>
                  <td>{usuario.user_id}</td>
                  <td>{usuario.nome}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.cpf}</td>
                  <td>{String(usuario.data_nasc).slice(0, 10)}</td>
                  <td>
                    <button
                      type="button"
                      className="botao botao-editar"
                      onClick={() => prepararEdicao(usuario)}
                    >
                      Alterar
                    </button>

                    <button
                      type="button"
                      className="botao botao-excluir"
                      onClick={() => removerUsuario(usuario.user_id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {usuariosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="6">
                    {usuarios.length === 0
                      ? "Nenhum usuário cadastrado."
                      : "Nenhum usuário encontrado para esse filtro."}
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

export default Usuarios;