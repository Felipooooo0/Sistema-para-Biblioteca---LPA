import { Link, useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("biblioId");
    navigate("/admin/login");
  };

  const modulos = [
    {
      titulo: "Autores",
      descricao: "Gerencie os escritores, biografias e dados cadastrais dos autores disponíveis no acervo.",
      rota: "/admin/autores",
      rotaCadastro: "/admin/autores?acao=cadastrar",
      icone: "✍️",
      textoCadastro: "Cadastrar autor",
    },
    {
      titulo: "Categorias",
      descricao: "Organize os gêneros literários, matérias e classificações dos ebooks.",
      rota: "/categorias",
      rotaCadastro: "/admin/categorias?acao=cadastrar",
      icone: "📚",
      textoCadastro: "Cadastrar categoria",
    },
    {
      titulo: "Usuários",
      descricao: "Controle o acesso de alunos e leitores cadastrados na plataforma.",
      rota: "/admin/usuarios",
      rotaCadastro: "/admin/usuarios?acao=cadastrar",
      icone: "👤",
      textoCadastro: "Cadastrar usuário",
    },
    {
      titulo: "Bibliotecários",
      descricao: "Gerencie os profissionais responsáveis pela curadoria e atendimento da biblioteca.",
      rota: "/admin/bibliotecarios",
      rotaCadastro: "/admin/bibliotecarios?acao=cadastrar",
      icone: "🧑‍💼",
      textoCadastro: "Cadastrar bibliotecário",
    },
    {
      titulo: "Ebooks",
      descricao: "Explore o catálogo digital de livros, materiais de estudo e leituras recomendadas.",
      rota: "/admin/ebooks",
      rotaCadastro: "/admin/ebooks?acao=cadastrar",
      icone: "📖",
      textoCadastro: "Cadastrar ebook",
    },
    {
      titulo: "Avaliações",
      descricao: "Acompanhe as notas, resenhas e o feedback dos leitores sobre os materiais.",
      rota: "/admin/avaliacoes",
      rotaCadastro: "/admin/avaliacoes?acao=cadastrar",
      icone: "⭐",
      textoCadastro: "Cadastrar avaliação",
    },
    {
      titulo: "Progresso",
      descricao: "Monitore o andamento das leituras, histórico e métricas de desempenho dos alunos.",
      rota: "/admin/progresso",
      rotaCadastro: "/admin/progresso?acao=cadastrar",
      icone: "📊",
      textoCadastro: "Cadastrar progresso",
    },
    {
      titulo: "Catálogos",
      descricao: "Estruture coleções temáticas e vitrines de livros para facilitar a busca.",
      rota: "/admin/catalogos",
      rotaCadastro: "/admin/catalogos?acao=cadastrar",
      icone: "🗂️",
      textoCadastro: "Cadastrar catálogo",
    },
  ];

  return (
    <main className="home">
      {/* Cabeçalho superior com o botão de Sair */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
        <button 
          onClick={handleLogout} 
          className="botao" 
          style={{ width: "auto", background: "#dc2626", color: "white", border: "none" }}
        >
          Sair da Conta
        </button>
      </div>

      <h1>Sistema de Gestão Escolar</h1>
      <p className="subtitulo">
        Gerencie o acervo digital, usuários, leituras e o acompanhamento escolar de forma simples e organizada.
      </p>

      <section className="cards">
        {modulos.map((modulo) => (
          <article className="card" key={modulo.titulo}>
            <div className="icone">{modulo.icone}</div>
            <h2>{modulo.titulo}</h2>
            <p>{modulo.descricao}</p>

            <div className="botoes-card">
              <Link className="botao botao-principal" to={modulo.rota}>
                Ver {modulo.titulo.toLowerCase()}
              </Link>

              <Link className="botao botao-secundario" to={modulo.rotaCadastro}>
                {modulo.textoCadastro}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Home;