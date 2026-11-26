import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [admId, setAdmId] = useState("");
  const [senhaCrud, setSenhaCrud] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const resposta = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Adm_ID: Number(admId), // Enviando o Adm_ID correto
          Senha_CRUD: senhaCrud,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.detail || "ID ou senha incorretos.");
      }

      // Salva o indicador de login e o Adm_ID no localStorage
      localStorage.setItem("usuarioLogado", "true");
      localStorage.setItem("admId", dados.Adm_ID);

      navigate("/admin");
    } catch (err) {
      setErro(err.message || "Erro ao conectar com o servidor.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="login-container">
      <main className="login-card">
        <h1>Gestão Escolar</h1>
        <p className="subtitulo-login">Acesse com o seu ID de Administrador (5 dígitos)</p>

        {erro && <div className="mensagem-erro">{erro}</div>}

        <form onSubmit={handleSubmit} className="formulario-login">
          <label>
            ID de Administrador (Adm_ID):
            <input
              type="number"
              value={admId}
              onChange={(e) => setAdmId(e.target.value)}
              placeholder="Ex: 12345"
              required
            />
          </label>

          <label>
            Senha de Acesso (Senha_CRUD):
            <input
              type="password"
              value={senhaCrud}
              onChange={(e) => setSenhaCrud(e.target.value)}
              placeholder="Digite sua senha"
              required
            />
          </label>

          <button type="submit" className="botao botao-principal" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar no Sistema"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Login;