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

-- ============================================================================
-- 1. AUTORES E CATEGORIAS
-- ============================================================================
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

-- ============================================================================
-- 2. USUÁRIOS (6 usuários para testes variados)
-- ============================================================================
INSERT INTO Usuario (Nome, Email, Senha, CPF, Data_nasc) VALUES
('Carlos Eduardo', 'carlos.eduardo@email.com', '$2y$10$hash_carlos_456', '987.654.321-11', '1988-11-23'),
('Ana Silva', 'ana.silva@email.com', '$2y$10$hash_ana_123', '123.456.789-00', '1995-04-12'),
('Mariana Costa', 'mariana.costa@email.com', '$2y$10$hash_mariana_789', '456.789.123-22', '1992-08-19'),
('Lucas Ferreira', 'lucas.ferreira@email.com', '$2y$10$hash_lucas_321', '321.654.987-33', '2000-01-30'),
('Beatriz Almeida', 'beatriz.almeida@email.com', '$2y$10$hash_beatriz_654', '654.987.321-44', '1997-06-05'),
('Rafael Oliveira', 'rafael.oliveira@email.com', '$2y$10$hash_rafael_987', '789.123.456-55', '1985-03-14');

-- ============================================================================
-- 3. BIBLIOTECÁRIOS E ADMINISTRADORES
-- ============================================================================
INSERT INTO Bibliotecario (User_ID, Matricula) VALUES
(1, 'BIB-2024-001'),
(2, 'BIB-2024-002');

INSERT INTO Administrador (Adm_ID, Biblio_ID, Senha_CRUD) VALUES
(12345, 1, 'BurrBurrBatapim'),
(12346, 2, 'AdminCRUD#2026');

-- ============================================================================
-- 4. EBOOKS (com URLs de imagens online válidas)
-- ============================================================================
INSERT INTO EBook (Titulo, Autor_ID, Ctego_ID, Ano, Paginas, Descricao, Capa) VALUES
('Dom Casmurro', 1, 2, 1899, 256,
 'Romance clássico sobre a dúvida de Bentinho em relação à fidelidade de Capitu.',
 'https://m.media-amazon.com/images/I/61x1ZHomWUL.jpg'),
('1984', 2, 1, 1949, 328,
 'Distopia sobre vigilância totalitária, manipulação da linguagem e controle social sob o Grande Irmão.',
 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSA1c9aV07gxrIZDYBGGzVSxp72PLCCiqSh1Un_qxXLwaQYu5TTuzTFwpbO1OAt0gR2PelyZ20wKkP_c74'),
('A Revolução dos Bichos', 2, 1, 1945, 152,
 'Sátira política em forma de fábula sobre a corrupção do poder em uma fazenda.',
 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTug6zoQv0xnvm-0otEofDjTE2G0NCz4s9YFx7a0PNjcSbcz9aFet0wvNKW9QXNEb9eInbX_e5FoKOpbf8'),
('A Hora da Estrela', 3, 2, 1977, 88,
 'Narrativa sensível e cortante sobre a vida de Macabéa, uma jovem nordestina no Rio de Janeiro.',
 'https://m.media-amazon.com/images/I/810Vj9zyi-L._AC_UF1000,1000_QL80_.jpg'),
('Clean Code', 4, 3, 2008, 464,
 'Guia prático de boas práticas, legibilidade e refatoração para escrever código sustentável.',
 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg'),
('Hábitos Atômicos', 5, 4, 2018, 320,
 'Método estruturado para construir bons hábitos, eliminar os ruins e gerar melhorias contínuas.',
 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg');

-- ============================================================================
-- 5. AVALIAÇÕES (todos os 6 EBooks avaliados)
-- ============================================================================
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

-- ============================================================================
-- 6. PROGRESSO DE LEITURA
-- ============================================================================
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

-- ============================================================================
-- 7. CATÁLOGOS E RELACIONAMENTOS (N:N)
-- ============================================================================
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

-- Busca livros pelo título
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

-- Cadastra um novo livro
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

-- Remove uma avaliação
CREATE PROCEDURE sp_ExcluirAvaliacao(IN p_Avac_ID INT)
BEGIN
    DELETE FROM Avaliacao WHERE Avac_ID = p_Avac_ID;
END //

-- Filtra livros por quantidade de páginas
CREATE PROCEDURE sp_ListarEBooksPorFaixaPaginas(
    IN p_MinPaginas INT,
    IN p_MaxPaginas INT
)
BEGIN
    SELECT EBook_ID, Titulo, Paginas 
    FROM EBook
    WHERE Paginas BETWEEN p_MinPaginas AND p_MaxPaginas;
END //

-- Ordena livros por ano de publicação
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

CALL sp_InserirEBook('O Alienista', 1, 2, 1882, 112, 'Conto clássico sobre a loucura e a razão.', 'https://m.media-amazon.com/images/I/61+cCiPBnWL.jpg');
CALL sp_InserirEBook('Admirável Mundo Novo', 2, 1, 1932, 312, 'Distopia sobre uma sociedade condicionada.', 'https://upload.wikimedia.org/wikipedia/pt/6/62/BraveNewWorld_FirstEdition.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original');
CALL sp_InserirEBook('Memórias Póstumas de Brás Cubas', 1, 2, 1881, 208, 'Romance narrado por um defunto autor.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhpn-ClmEAEf7Dbmag83JyRlZuy4UN4JjC0UWiMkU2zhuc4grdY6ukaLw&s=10');

CALL sp_ExcluirAvaliacao(2);
CALL sp_BuscarEBookPorTitulo('LivroInexistenteXYZ');
CALL sp_BuscarEBookPorTitulo('dOm cAsMuRrO');
CALL sp_ListarEBooksOrdenadosPorAno('desc');

CALL sp_BuscarEBookPorTitulo('1984');
CALL sp_InserirEBook('Fahrenheit 451', 2, 1, 1953, 256, 'Sociedade onde livros são proibidos.', 'https://m.media-amazon.com/images/I/51tAD6LyZ-L.jpg');
CALL sp_ExcluirAvaliacao(1);
CALL sp_ListarEBooksPorFaixaPaginas(100, 300);
CALL sp_ListarEBooksOrdenadosPorAno('ASC');

-- ============================================================================
-- FUNÇÕES (FUNCTIONS)
-- ============================================================================
DELIMITER //

-- Calcula a porcentagem do livro lida pelo usuário
DROP FUNCTION IF EXISTS Progresso_Leitura_Porcent //
CREATE FUNCTION Progresso_Leitura_Porcent(idAluno INT, idLivro INT)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE qtd_pagina_total INT DEFAULT 0;
    DECLARE paginas_lidas INT DEFAULT 0;
    DECLARE prcnt_calculado INT DEFAULT 0;
    
    SELECT Paginas INTO qtd_pagina_total 
    FROM EBook 
    WHERE EBook_ID = idLivro;
    
    SELECT Pagina_Lidas INTO paginas_lidas 
    FROM Progresso_Livro 
    WHERE EBook_ID = idLivro AND User_ID = idAluno;
    
    IF qtd_pagina_total > 0 AND paginas_lidas IS NOT NULL THEN
        SET prcnt_calculado = ROUND((paginas_lidas / qtd_pagina_total) * 100);
        IF prcnt_calculado > 100 THEN
            SET prcnt_calculado = 100;
        END IF;
        RETURN prcnt_calculado;
    ELSE
        RETURN 0;
    END IF;
END //

-- Calcula a média de notas recebidas por um livro
DROP FUNCTION IF EXISTS Media_Avaliacao //
CREATE FUNCTION Media_Avaliacao(idLivro INT)
RETURNS DECIMAL(3,2)
READS SQL DATA
BEGIN   
    DECLARE v_media DECIMAL(3,2) DEFAULT 0.00;
    
    SELECT IFNULL(AVG(Nota), 0) INTO v_media 
    FROM Avaliacao 
    WHERE EBook_ID = idLivro;
    
    RETURN v_media;
END // 

-- Estima o tempo de leitura em dias baseando-se em 20 páginas por dia
DROP FUNCTION IF EXISTS estim_tempo_leitura //
CREATE FUNCTION estim_tempo_leitura(idLivro INT)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE qtd_pagina_total INT DEFAULT 0;
    DECLARE dias_lendo INT DEFAULT 0;
    
    SELECT Paginas INTO qtd_pagina_total 
    FROM EBook 
    WHERE EBook_ID = idLivro;
    
    SET dias_lendo = CEIL(qtd_pagina_total / 20);
    
    RETURN dias_lendo;
END //

-- Retorna o status atual de leitura do usuário
DROP FUNCTION IF EXISTS estado_leitura //
CREATE FUNCTION estado_leitura(idAluno INT, idLivro INT)
RETURNS VARCHAR(25)
READS SQL DATA
BEGIN
    DECLARE registro_existe INT DEFAULT 0;
    DECLARE porcentagem INT DEFAULT 0;
    DECLARE status_resultado VARCHAR(25);

    SELECT COUNT(*) INTO registro_existe 
    FROM Progresso_Livro 
    WHERE User_ID = idAluno AND EBook_ID = idLivro;

    IF registro_existe = 0 THEN
        SET status_resultado = 'Não iniciou';
    ELSE
        SET porcentagem = Progresso_Leitura_Porcent(idAluno, idLivro);
        
        IF porcentagem >= 100 THEN
            SET status_resultado = 'Leu';
        ELSE
            SET status_resultado = 'Lendo';
        END IF;
    END IF;

    RETURN status_resultado;
END //

-- Retorna o total de livros totalmente lidos por um usuário
DROP FUNCTION IF EXISTS total_livros_lidos_usuario //
CREATE FUNCTION total_livros_lidos_usuario(idAluno INT)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE total_lidos INT DEFAULT 0;
    
    SELECT COUNT(*) INTO total_lidos
    FROM Progresso_Livro p
    INNER JOIN EBook e ON p.EBook_ID = e.EBook_ID
    WHERE p.User_ID = idAluno AND p.Pagina_Lidas >= e.Paginas;
    
    RETURN total_lidos;
END //

DELIMITER ;

-- Execução de testes das funções
SELECT Progresso_Leitura_Porcent(1, 1) AS Porcentagem_Lida;
SELECT Media_Avaliacao(1) AS Media_Nota_Livro;
SELECT estim_tempo_leitura(2) AS Dias_Estimados;
SELECT estado_leitura(1, 1) AS Status_Leitura;

SELECT 
    EBook_ID,
    Titulo,
    Media_Avaliacao(EBook_ID) AS Nota_Media,
    estim_tempo_leitura(EBook_ID) AS Dias_Para_Ler
FROM EBook;

SELECT total_livros_lidos_usuario(1) AS Total_Livros_Concluidos;

SELECT 
    User_ID,
    Nome,
    Email,
    total_livros_lidos_usuario(User_ID) AS Qtd_Livros_Lidos
FROM Usuario;

-- ============================================================================
-- VIEWS E SUAS CHAMADAS
-- ============================================================================

-- View do Dashboard de Leitura (contadores de status)
CREATE OR REPLACE VIEW vw_dashboard_leitura AS
SELECT 
    u.User_ID,
    u.Nome AS Nome_Usuario,
    COUNT(DISTINCT CASE 
        WHEN pl.Pagina_Lidas > 0 AND pl.Pagina_Lidas < e.Paginas THEN pl.EBook_ID 
    END) AS Livros_Lendo,
    COUNT(DISTINCT CASE 
        WHEN pl.Pagina_Lidas >= e.Paginas THEN pl.EBook_ID 
    END) AS Livros_Lidos,
    (
        SELECT COUNT(DISTINCT ce.ID_EBook)
        FROM Usuario_Catalogo uc
        INNER JOIN Catalogo_EBook ce ON uc.ID_Catag = ce.ID_Catag
        WHERE uc.User_ID = u.User_ID
    ) AS Livros_Salvos
FROM Usuario u
LEFT JOIN Progresso_Livro pl ON u.User_ID = pl.User_ID
LEFT JOIN EBook e ON pl.EBook_ID = e.EBook_ID
GROUP BY u.User_ID, u.Nome;

-- Consulta da view do Dashboard
SELECT * FROM vw_dashboard_leitura;

-- View da Biblioteca Pessoal do Usuário
CREATE OR REPLACE VIEW vw_meus_livros AS
SELECT DISTINCT
    u.User_ID,
    e.EBook_ID,
    e.Titulo,
    a.Nome AS Autor,
    c.Nome AS Categoria,
    e.Capa,
    CASE 
        WHEN pl.Pagina_Lidas >= e.Paginas THEN 'Lido'
        WHEN pl.Pagina_Lidas > 0 AND pl.Pagina_Lidas < e.Paginas THEN 'Em Andamento'
        WHEN uc.User_ID IS NOT NULL THEN 'Salvo / Favorito'
        ELSE 'Não iniciado'
    END AS Status_Secao,
    IFNULL(pl.Pagina_Lidas, 0) AS Paginas_Lidas,
    e.Paginas AS Total_Paginas,
    Progresso_Leitura_Porcent(u.User_ID, e.EBook_ID) AS Porcentagem_Concluida,
    pl.Atualizacao AS Ultima_Atualizacao
FROM Usuario u
LEFT JOIN Progresso_Livro pl ON u.User_ID = pl.User_ID
LEFT JOIN EBook e ON pl.EBook_ID = e.EBook_ID
LEFT JOIN Autor a ON e.Autor_ID = a.Autor_ID
LEFT JOIN Categoria c ON e.Ctego_ID = c.Ctego_ID
LEFT JOIN Usuario_Catalogo uc ON u.User_ID = uc.User_ID
LEFT JOIN Catalogo_EBook ce ON uc.ID_Catag = ce.ID_Catag AND e.EBook_ID = ce.ID_EBook
WHERE pl.EBook_ID IS NOT NULL OR ce.ID_EBook IS NOT NULL;

-- Consulta da view da Biblioteca Pessoal
SELECT * FROM vw_meus_livros;

-- View do Catálogo Principal para exploração
CREATE OR REPLACE VIEW vw_catalogo_principal AS
SELECT 
    e.EBook_ID,
    e.Titulo,
    a.Nome AS Autor,
    c.Nome AS Categoria,
    e.Ano,
    e.Paginas,
    e.Descricao,
    e.Capa,
    Media_Avaliacao(e.EBook_ID) AS Avaliacao_Media,
    estim_tempo_leitura(e.EBook_ID) AS Dias_Estimados_Leitura
FROM EBook e
INNER JOIN Autor a ON e.Autor_ID = a.Autor_ID
INNER JOIN Categoria c ON e.Ctego_ID = c.Ctego_ID;

-- Consulta da view do Catálogo Principal
SELECT * FROM vw_catalogo_principal;

-- View do Gerenciador do Usuário
CREATE OR REPLACE VIEW vw_gerenciador_usuario AS
SELECT 
    u.User_ID,
    u.Nome AS Nome_Usuario,
    e.EBook_ID,
    e.Titulo,
    cat.Nome AS Nome_Catalogo,
    estado_leitura(u.User_ID, e.EBook_ID) AS Status_Leitura,
    Progresso_Leitura_Porcent(u.User_ID, e.EBook_ID) AS Porcentagem_Progresso,
    Media_Avaliacao(e.EBook_ID) AS Minha_Ou_Geral_Avaliacao
FROM Usuario u
CROSS JOIN EBook e
LEFT JOIN Usuario_Catalogo uc ON u.User_ID = uc.User_ID
LEFT JOIN Catalogo_EBook ce ON uc.ID_Catag = ce.ID_Catag AND e.EBook_ID = ce.ID_EBook
LEFT JOIN Catalogo cat ON ce.ID_Catag = cat.ID_Catag;

-- Consulta da view do Gerenciador do Usuário
SELECT * FROM vw_gerenciador_usuario;

-- View de Configurações da Conta e Perfil
CREATE OR REPLACE VIEW vw_configuracoes_conta AS
SELECT 
    u.User_ID,
    u.Nome,
    u.Email,
    u.CPF,
    u.Data_nasc,
    CASE 
        WHEN b.Biblio_ID IS NOT NULL THEN 'Bibliotecário'
        ELSE 'Leitor'
    END AS Tipo_Perfil,
    b.Matricula AS Matricula_Bibliotecario
FROM Usuario u
LEFT JOIN Bibliotecario b ON u.User_ID = b.User_ID;

-- Consulta da view de Configurações da Conta
SELECT * FROM vw_configuracoes_conta;