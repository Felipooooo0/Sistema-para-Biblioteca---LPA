DROP DATABASE IF EXISTS biblioteca_digital;
CREATE DATABASE IF NOT EXISTS biblioteca_digital;
USE biblioteca_digital;

-- ============================================================================
-- ESTRUTURA DO BANCO DE DADOS (TABELAS)
-- ============================================================================

CREATE TABLE Autor (
    Autor_ID INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL
);

CREATE TABLE Categoria (
    Ctego_ID INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL
);

CREATE TABLE Usuario (
    User_ID INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL,
    Email VARCHAR(255) NOT NULL UNIQUE,
    Senha VARCHAR(255) NOT NULL,
    CPF VARCHAR(14) NOT NULL UNIQUE,
    Data_nasc DATE NOT NULL
);

CREATE TABLE Bibliotecario (
    Biblio_ID INT AUTO_INCREMENT PRIMARY KEY,
    User_ID INT NOT NULL UNIQUE,
    Matricula VARCHAR(50) NOT NULL UNIQUE,
    FOREIGN KEY (User_ID) REFERENCES Usuario(User_ID) ON DELETE CASCADE
);

CREATE TABLE EBook (
    EBook_ID INT AUTO_INCREMENT PRIMARY KEY,
    Titulo VARCHAR(255) NOT NULL,
    Autor_ID INT NOT NULL,
    Ctego_ID INT NOT NULL,
    Ano INT,
    Paginas INT,
    Descricao TEXT,
    Capa VARCHAR(512),
    FOREIGN KEY (Autor_ID) REFERENCES Autor(Autor_ID) ON DELETE RESTRICT,
    FOREIGN KEY (Ctego_ID) REFERENCES Categoria(Ctego_ID) ON DELETE RESTRICT
);

CREATE TABLE Avaliacao (
    Avac_ID INT AUTO_INCREMENT PRIMARY KEY,
    Nota INT NOT NULL,
    User_ID INT NOT NULL,
    EBook_ID INT NOT NULL,
    FOREIGN KEY (User_ID) REFERENCES Usuario(User_ID) ON DELETE CASCADE,
    FOREIGN KEY (EBook_ID) REFERENCES EBook(EBook_ID) ON DELETE CASCADE
);

CREATE TABLE Progresso_Livro (
    Progresso_ID INT AUTO_INCREMENT PRIMARY KEY,
    Pagina_Lidas INT DEFAULT 0,
    Atualizacao DATE NOT NULL,
    User_ID INT NOT NULL,
    EBook_ID INT NOT NULL,
    FOREIGN KEY (User_ID) REFERENCES Usuario(User_ID) ON DELETE CASCADE,
    FOREIGN KEY (EBook_ID) REFERENCES EBook(EBook_ID) ON DELETE CASCADE
);

CREATE TABLE Catalogo (
    ID_Catag INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL,
    Descricao TEXT
);

CREATE TABLE Catalogo_EBook (
    ID_Catag INT NOT NULL,
    ID_EBook INT NOT NULL,
    PRIMARY KEY (ID_Catag, ID_EBook),
    FOREIGN KEY (ID_Catag) REFERENCES Catalogo(ID_Catag) ON DELETE CASCADE,
    FOREIGN KEY (ID_EBook) REFERENCES EBook(EBook_ID) ON DELETE CASCADE
);

CREATE TABLE Usuario_Catalogo (
    User_ID INT NOT NULL,
    ID_Catag INT NOT NULL,
    PRIMARY KEY (User_ID, ID_Catag),
    FOREIGN KEY (User_ID) REFERENCES Usuario(User_ID) ON DELETE CASCADE,
    FOREIGN KEY (ID_Catag) REFERENCES Catalogo(ID_Catag) ON DELETE CASCADE
);

CREATE TABLE Bibliotecario_EBook (
    Biblio_ID INT NOT NULL,
    EBook_ID INT NOT NULL,
    PRIMARY KEY (Biblio_ID, EBook_ID),
    FOREIGN KEY (Biblio_ID) REFERENCES Bibliotecario(Biblio_ID) ON DELETE CASCADE,
    FOREIGN KEY (EBook_ID) REFERENCES EBook(EBook_ID) ON DELETE CASCADE
);

CREATE TABLE Administrador (
    Adm_ID INT(5) PRIMARY KEY,
    Biblio_ID INT NOT NULL,
    Senha_CRUD VARCHAR(255) NOT NULL,
    FOREIGN KEY (Biblio_ID) REFERENCES Bibliotecario(Biblio_ID) ON DELETE CASCADE
);

-- ============================================================================
-- INSERÇÃO DE DADOS INICIAIS
-- ============================================================================

-- 1. AUTORES E CATEGORIAS
INSERT INTO Autor (Nome) VALUES
('Machado de Assis'),
('George Orwell'),
('Clarice Lispector'),
('Robert C. Martin'),
('James Clear');

INSERT INTO Categoria (Nome) VALUES
('Ficção Científica'),
('Literatura Brasileira'),
('Engenharia de Software'),
('Desenvolvimento Pessoal');

-- 2. USUÁRIOS (6 usuários para testes variados - senhas em texto normal)
INSERT INTO Usuario (Nome, Email, Senha, CPF, Data_nasc) VALUES
('Carlos Eduardo', 'carlos.eduardo@email.com', 'Carlos@456', '987.654.321-11', '1988-11-23'),
('Ana Silva', 'ana.silva@email.com', 'Ana@123', '123.456.789-00', '1995-04-12'),
('Mariana Costa', 'mariana.costa@email.com', 'Mariana@789', '456.789.123-22', '1992-08-19'),
('Lucas Ferreira', 'lucas.ferreira@email.com', 'Lucas@321', '321.654.987-33', '2000-01-30'),
('Beatriz Almeida', 'beatriz.almeida@email.com', 'Beatriz@654', '654.987.321-44', '1997-06-05'),
('Rafael Oliveira', 'rafael.oliveira@email.com', 'Rafael@987', '789.123.456-55', '1985-03-14');

-- 3. BIBLIOTECÁRIOS E ADMINISTRADORES
INSERT INTO Bibliotecario (User_ID, Matricula) VALUES
(1, 'BIB-2024-001'),
(2, 'BIB-2024-002');

INSERT INTO Administrador (Adm_ID, Biblio_ID, Senha_CRUD) VALUES
(12345, 1, 'BurrBurrBatapim'),
(12346, 2, 'AdminCRUD#2026');

-- 4. EBOOKS (com URLs de imagens online válidas)
INSERT INTO EBook (Titulo, Autor_ID, Ctego_ID, Ano, Paginas, Descricao, Capa) VALUES
('Dom Casmurro', 1, 2, 1899, 256,
 'Romance clássico sobre a dúvida de Bentinho em relação à fidelidade de Capitu.',
 '[https://m.media-amazon.com/images/I/61x1ZHomWUL.jpg](https://m.media-amazon.com/images/I/61x1ZHomWUL.jpg)'),
('1984', 2, 1, 1949, 328,
 'Distopia sobre vigilância totalitária, manipulação da linguagem e controle social sob o Grande Irmão.',
 '[https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSA1c9aV07gxrIZDYBGGzVSxp72PLCCiqSh1Un_qxXLwaQYu5TTuzTFwpbO1OAt0gR2PelyZ20wKkP_c74](https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSA1c9aV07gxrIZDYBGGzVSxp72PLCCiqSh1Un_qxXLwaQYu5TTuzTFwpbO1OAt0gR2PelyZ20wKkP_c74)'),
('A Revolução dos Bichos', 2, 1, 1945, 152,
 'Sátira política em forma de fábula sobre a corrupção do poder em uma fazenda.',
 '[https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTug6zoQv0xnvm-0otEofDjTE2G0NCz4s9YFx7a0PNjcSbcz9aFet0wvNKW9QXNEb9eInbX_e5FoKOpbf8](https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTug6zoQv0xnvm-0otEofDjTE2G0NCz4s9YFx7a0PNjcSbcz9aFet0wvNKW9QXNEb9eInbX_e5FoKOpbf8)'),
('A Hora da Estrela', 3, 2, 1977, 88,
 'Narrativa sensível e cortante sobre a vida de Macabéa, uma jovem nordestina no Rio de Janeiro.',
 '[https://m.media-amazon.com/images/I/810Vj9zyi-L._AC_UF1000,1000_QL80_.jpg](https://m.media-amazon.com/images/I/810Vj9zyi-L._AC_UF1000,1000_QL80_.jpg)'),
('Clean Code', 4, 3, 2008, 464,
 'Guia prático de boas práticas, legibilidade e refatoração para escrever código sustentável.',
 '[https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg](https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg)'),
('Hábitos Atômicos', 5, 4, 2018, 320,
 'Método estruturado para construir bons hábitos, eliminar os ruins e gerar melhorias contínuas.',
 '[https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg](https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg)');

-- 5. AVALIAÇÕES (todos os 6 EBooks avaliados)
INSERT INTO Avaliacao (Nota, User_ID, EBook_ID) VALUES
(5, 1, 1),
(4, 3, 1),
(5, 2, 2),
(5, 4, 2),
(4, 5, 2),
(5, 1, 3),
(4, 6, 3),
(5, 2, 4),
(4, 3, 4),
(5, 4, 5),
(5, 6, 5),
(4, 3, 6),
(5, 5, 6);

-- 6. PROGRESSO DE LEITURA
INSERT INTO Progresso_Livro (Atualizacao, Pagina_Lidas, User_ID, EBook_ID) VALUES
('2026-10-05', 256, 1, 1),
('2026-10-12', 140, 3, 1),
('2026-10-18', 210, 2, 2),
('2026-10-20', 328, 4, 2),
('2026-10-22', 152, 1, 3),
('2026-10-25', 88,  2, 4),
('2026-10-28', 230, 4, 5),
('2026-11-02', 320, 5, 6),
('2026-11-10', 115, 6, 6);

-- 7. CATÁLOGOS E RELACIONAMENTOS (N:N)
INSERT INTO Catalogo (Nome, Descricao) VALUES
('Clássicos Essenciais', 'Obras fundamentais da literatura mundial e brasileira.'),
('Tecnologia e Programação', 'Livros sobre arquitetura, engenharia de software e boas práticas.'),
('Ficção Científica e Distopias', 'Universos especulativos, futuros alternativos e crítica social.'),
('Produtividade e Hábitos', 'Leituras voltadas a foco, rotina e desenvolvimento pessoal.');

INSERT INTO Catalogo_EBook (ID_Catag, ID_EBook) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(2, 5),
(3, 2),
(3, 3),
(4, 6);

INSERT INTO Usuario_Catalogo (User_ID, ID_Catag) VALUES
(1, 1),
(1, 2),
(2, 1),
(2, 3),
(3, 1),
(3, 4),
(4, 2),
(4, 3),
(5, 4),
(6, 2),
(6, 4);

INSERT INTO Bibliotecario_EBook (Biblio_ID, EBook_ID) VALUES
(1, 1),
(1, 3),
(1, 5),
(2, 2),
(2, 4),
(2, 6);

-- ============================================================================
-- PROCEDURES
-- ============================================================================
DELIMITER //

CREATE PROCEDURE sp_BuscarEBookPorTitulo(IN p_Titulo VARCHAR(255))
BEGIN
    SELECT 
        e.EBook_ID, 
        e.Titulo, 
        a.Nome AS Autor, 
        c.Nome AS Categoria, 
        e.Ano
    FROM EBook e
    INNER JOIN Autor a ON e.Autor_ID = a.Autor_ID
    INNER JOIN Categoria c ON e.Ctego_ID = c.Ctego_ID
    WHERE e.Titulo LIKE CONCAT('%', p_Titulo, '%');
END //

CREATE PROCEDURE sp_InserirEBook(
    IN p_Titulo VARCHAR(255),
    IN p_Autor_ID INT,
    IN p_Ctego_ID INT,
    IN p_Ano INT,
    IN p_Paginas INT,
    IN p_Descricao TEXT,
    IN p_Capa VARCHAR(255)
)
BEGIN
    INSERT INTO EBook (Titulo, Autor_ID, Ctego_ID, Ano, Paginas, Descricao, Capa)
    VALUES (p_Titulo, p_Autor_ID, p_Ctego_ID, p_Ano, p_Paginas, p_Descricao, p_Capa);
END //

CREATE PROCEDURE sp_ExcluirAvaliacao(IN p_Avac_ID INT)
BEGIN
    DELETE FROM Avaliacao WHERE Avac_ID = p_Avac_ID;
END //

CREATE PROCEDURE sp_ListarEBooksPorFaixaPaginas(
    IN p_MinPaginas INT,
    IN p_MaxPaginas INT
)
BEGIN
    SELECT EBook_ID, Titulo, Paginas 
    FROM EBook
    WHERE Paginas BETWEEN p_MinPaginas AND p_MaxPaginas;
END //

CREATE PROCEDURE sp_ListarEBooksOrdenadosPorAno(IN p_Ordem VARCHAR(4))
BEGIN
    IF UPPER(p_Ordem) = 'DESC' THEN
        SELECT EBook_ID, Titulo, Ano FROM EBook ORDER BY Ano DESC;
    ELSE
        SELECT EBook_ID, Titulo, Ano FROM EBook ORDER BY Ano ASC;
    END IF;
END //

DELIMITER ;

-- Execução de testes das procedures
CALL sp_BuscarEBookPorTitulo('Dom');
CALL sp_BuscarEBookPorTitulo('1984');
CALL sp_BuscarEBookPorTitulo('Revolução');

CALL sp_InserirEBook('O Alienista', 1, 2, 1882, 112, 'Conto clássico sobre a loucura e a razão.', '[https://m.media-amazon.com/images/I/61+cCiPBnWL.jpg](https://m.media-amazon.com/images/I/61+cCiPBnWL.jpg)');
CALL sp_InserirEBook('Admirável Mundo Novo', 2, 1, 1932, 312, 'Distopia sobre uma sociedade condicionada.', '[https://upload.wikimedia.org/wikipedia/pt/6/62/BraveNewWorld_FirstEdition.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original](https://upload.wikimedia.org/wikipedia/pt/6/62/BraveNewWorld_FirstEdition.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original)');
CALL sp_InserirEBook('Memórias Póstumas de Brás Cubas', 1, 2, 1881, 208, 'Romance narrado por um defunto autor.', '
