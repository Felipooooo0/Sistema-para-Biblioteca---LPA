from datetime import date
from typing import List, Optional
from pydantic import BaseModel, EmailStr


# ==========================================
# AUTOR
# ==========================================
class AutorCreate(BaseModel):
    nome: str


class AutorResponse(BaseModel):
    autor_id: int
    nome: str


# ==========================================
# CATEGORIA
# ==========================================
class CategoriaCreate(BaseModel):
    nome: str


class CategoriaResponse(BaseModel):
    ctego_id: int
    nome: str


# ==========================================
# USUÁRIO
# ==========================================
class UsuarioCreate(BaseModel):
    nome: str
    email: EmailStr
    senha: str
    cpf: str
    data_nasc: date

class UsuarioUpdate(BaseModel):
    nome: Optional[str] = None
    email: Optional[EmailStr] = None
    senha: Optional[str] = None
    cpf: Optional[str] = None
    data_nasc: Optional[date] = None


class UsuarioResponse(BaseModel):
    user_id: int
    nome: str
    email: EmailStr
    cpf: str
    senha: str
    data_nasc: date


# ==========================================
# BIBLIOTECÁRIO
# ==========================================
class BibliotecarioCreate(BaseModel):
    user_id: int


class BibliotecarioResponse(BaseModel):
    biblio_id: int
    user_id: int
    matricula: str


# ==========================================
# E-BOOK
# ==========================================
class EBookCreate(BaseModel):
    titulo: str
    autor_id: int
    ctego_id: int
    ano: Optional[int] = None
    paginas: Optional[int] = None
    descricao: Optional[str] = None
    capa: Optional[str] = None


class EBookResponse(BaseModel):
    ebook_id: int
    titulo: str
    autor_id: int
    ctego_id: int
    ano: Optional[int] = None
    paginas: Optional[int] = None
    descricao: Optional[str] = None
    capa: Optional[str] = None
    rating: float = 0.0
    


# ==========================================
# AVALIAÇÃO
# ==========================================
class AvaliacaoCreate(BaseModel):
    nota: int
    user_id: int
    ebook_id: int


class AvaliacaoResponse(BaseModel):
    avac_id: int
    nota: int
    user_id: int
    ebook_id: int
    nome_usuario: Optional[str] = None

class AvaliacaoUpdate(BaseModel):
    nota: int
    user_id: int

# ==========================================
# PROGRESSO DO LIVRO
# ==========================================
class ProgressoLivroCreate(BaseModel):
    pagina_lidas: int = 0
    atualizacao: date
    user_id: int
    ebook_id: int


class ProgressoLivroResponse(BaseModel):
    progresso_id: int
    pagina_lidas: int
    prcnt_leitura: int  # Calculado no SQL através da função Progresso_Leitura_Porcent
    atualizacao: date
    user_id: int
    ebook_id: int


# ==========================================
# CATÁLOGO
# ==========================================
class CatalogoCreate(BaseModel):
    nome: str
    descricao: Optional[str] = None
    ebooks_ids: List[int]  # Lista com os IDs dos e-books associados

class CatalogoUpdate(BaseModel):
    nome: str
    descricao: Optional[str] = None
    ebooks_ids: List[int]

class CatalogoResponse(BaseModel):
    id_catag: int
    nome: str
    descricao: Optional[str] = None
    ebooks_ids: List[int]

class LoginRequest(BaseModel):
    Adm_ID: int
    Senha_CRUD: str