import { useNavigate } from "react-router-dom";

// Dentro do seu componente:
const navigate = useNavigate();

const handleLogout = () => {
  // Remove os itens que salvamos no login
  localStorage.removeItem("usuarioLogado");
  localStorage.removeItem("biblioId");
  
  // Redireciona o usuário para a tela de login
  navigate("/login");
};