import { Navigate, Outlet } from "react-router-dom";

function RotaProtegida() {
  // Aqui você verifica se o usuário está logado. 
  // Geralmente checamos se existe um token ou o usuário salvo no localStorage.
  const usuarioLogado = localStorage.getItem("usuarioLogado"); // ou sessionStorage / contexto de autenticação

  // Se não estiver logado, redireciona para a tela de login
  if (!usuarioLogado) {
    return <Navigate to="/admin/login" replace />;
  }

  // Se estiver logado, renderiza a página que ele tentou acessar
  return <Outlet />;
}

export default RotaProtegida;