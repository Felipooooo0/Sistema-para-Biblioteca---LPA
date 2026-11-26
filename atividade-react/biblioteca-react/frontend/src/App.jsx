import { BrowserRouter, Routes, Route, Outlet, useNavigate, useParams } from "react-router-dom";

// Páginas do Figma (Interface Principal)
import { BibliotecaProvider, useBiblioteca } from "./context/BibliotecaContext";
import { HomePage } from "./pages/HomePage";
import { BookDetailPage } from "./pages/BookDetailPage.jsx";
import { LoginPage } from "./pages/LoginPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { RegisterClientPage, RegisterEmployeePage, CompleteEmployeePage } from "./pages/RegisterPages";
import { ProfilePage } from "./pages/ProfilePage";
import { EmployeeProfilePage } from "./pages/EmployeeProfilePage";
import { ProfileAdminPage } from "./pages/ProfileAdminPage";

// Páginas do CRUD Administrativo (Isoladas em /admin)
import AdminHome from "./pages/Home";
import Autores from "./pages/Autores";
import Categorias from "./pages/Categorias";
import Usuarios from "./pages/Usuarios";
import Bibliotecarios from "./pages/Bibliotecarios";
import Ebooks from "./pages/Ebooks";
import Avaliacoes from "./pages/Avaliacoes";
import Progresso from "./pages/Progresso";
import Catalogos from "./pages/Catalogos";
import RotaProtegida from "./routes/ProtectedRoute";
import AdminLogin from "./pages/login";

function VitrineLayout() {
  return (
    <div className="figma-theme">
      <Outlet />
    </div>
  );
}

function AdminCrudLayout() {
  return (
    <div className="admin-crud-scope">
      <Outlet />
    </div>
  );
}


function BookDetailRoute() {
  const navigateRouter = useNavigate();
  const { id } = useParams();

  const {
    books,
    savedBooks,
    handleToggleSave,
    ratings,
    handleRateBook,
    currentUser,
    loggedIn,
  } = useBiblioteca();

  const book = books.find((b) => String(b.id) === String(id)) || books[0];

  if (!book) return null;

  const userId =
    currentUser?.user_id ??
    currentUser?.User_ID ??
    currentUser?.id;

  // Só procura uma avaliação se houver alguém logado.
  // Além disso, verifica se ela pertence à conta atual.
  const myRating = loggedIn
    ? ratings.find(
      (r) =>
        String(r.bookId) === String(book.id) &&
        String(r.userId) === String(userId)
    )
    : undefined;

  const handleRequestLogin = () => {
    navigateRouter("/entrar");
  };

  return (
    <BookDetailPage
      book={book}
      onBack={() => navigateRouter(-1)}
      isSaved={savedBooks.includes(book.id)}
      onToggleSave={() => handleToggleSave(book.id)}
      myRating={myRating}
      loggedIn={loggedIn}
      onRequestLogin={handleRequestLogin}
      onSaveRating={(_, r, c) => {
        if (!loggedIn) {
          navigateRouter("/entrar");
          return;
        }

        return handleRateBook(book, r, c);
      }}
    />
  );
}

function AppRoutes() {
  const navigateRouter = useNavigate();
  const {
    loggedIn,
    userType,
    books,
    savedBooks,
    pendingEmployees,
    ratings,
    handleLogin,
    handleLogout,
    handleToggleSave,
    handleAddBook,
    handleDeleteBook,
    handleEditBook,
    handleSubmitEmployeeRequest,
    handleApproveEmployee,
    handleRejectEmployee,
    handleRateBook,
    categories,
  } = useBiblioteca();

  const mapPageToPath = (p) => {
    const mapa = {
      home: "/",
      login: "/entrar",
      "forgot-password": "/esqueci-senha",
      "register-client": "/cadastro",
      "register-employee": "/solicitar-funcionario",
      "complete-employee": "/completar-funcionario",
      profile: "/perfil",
      "profile-employee": "/painel-funcionario",
      "profile-admin": "/painel-admin",
    };
    return mapa[p] || "/";
  };

  const handleNavigate = (p) => {
    navigateRouter(mapPageToPath(p));
    window.scrollTo(0, 0);
  };

  const handleOpenBook = (book) => {
    navigateRouter(`/livro/${book.id}`);
    window.scrollTo(0, 0);
  };

  const sharedBookProps = { books, savedBooks, onToggleSave: handleToggleSave, ratings };

  return (
    <Routes>
      {/* ─── ÁREA DA VITRINE (ESTILO FIGMA) ─── */}
      <Route element={<VitrineLayout />}>
        <Route
          path="/"
          element={
            <HomePage
              onNavigate={handleNavigate}
              loggedIn={loggedIn}
              userType={userType}
              books={books}
              savedBooks={savedBooks}
              onToggleSave={handleToggleSave}
              onOpenBook={handleOpenBook}
              categories={categories}
            />
          }
        />
        <Route path="/livro/:id" element={<BookDetailRoute />} />
        <Route path="/entrar" element={<LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />} />
        <Route path="/esqueci-senha" element={<ForgotPasswordPage onNavigate={handleNavigate} />} />
        <Route path="/cadastro" element={<RegisterClientPage onNavigate={handleNavigate} />} />
        <Route
          path="/solicitar-funcionario"
          element={<RegisterEmployeePage onNavigate={handleNavigate} onSubmitRequest={handleSubmitEmployeeRequest} />}
        />
        <Route
          path="/completar-funcionario"
          element={<CompleteEmployeePage onNavigate={handleNavigate} pendingEmployees={pendingEmployees} />}
        />
        <Route
          path="/perfil"
          element={<ProfilePage onNavigate={handleNavigate} {...sharedBookProps} onOpenBook={handleOpenBook} onRateBook={handleRateBook} />}
        />
        <Route
          path="/painel-funcionario"
          element={
            <EmployeeProfilePage
              onNavigate={handleNavigate}
              onAddBook={handleAddBook}
              onDeleteBook={handleDeleteBook}
              onEditBook={handleEditBook}
              {...sharedBookProps}
              onOpenBook={handleOpenBook}
              onRateBook={handleRateBook}
            />
          }
        />
        <Route
          path="/painel-admin"
          element={
            <ProfileAdminPage
              onNavigate={handleNavigate}
              pendingEmployees={pendingEmployees}
              onApprove={handleApproveEmployee}
              onReject={handleRejectEmployee}
            />
          }
        />
      </Route>

      {/* ─── ÁREA DO CRUD (ESTILO APP.CSS) ─── */}
      <Route element={<AdminCrudLayout />}>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<RotaProtegida />}>
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/autores" element={<Autores />} />
          <Route path="/admin/categorias" element={<Categorias />} />
          <Route path="/admin/usuarios" element={<Usuarios />} />
          <Route path="/admin/bibliotecarios" element={<Bibliotecarios />} />
          <Route path="/admin/ebooks" element={<Ebooks />} />
          <Route path="/admin/avaliacoes" element={<Avaliacoes />} />
          <Route path="/admin/progresso" element={<Progresso />} />
          <Route path="/admin/catalogos" element={<Catalogos />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BibliotecaProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </BibliotecaProvider>
  );
}