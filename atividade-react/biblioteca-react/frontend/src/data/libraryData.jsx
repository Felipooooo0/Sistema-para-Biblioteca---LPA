export const INITIAL_BOOKS = [
  { id: 1, title: "Dom Casmurro", author: "Machado de Assis", genre: "Romance", rating: 4.8, cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=420&fit=crop&auto=format", pages: 256, year: 1899, description: "A história de Bentinho e Capitu, um dos maiores clássicos da literatura brasileira." },
  { id: 2, title: "O Alquimista", author: "Paulo Coelho", genre: "Ficção", rating: 4.6, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=420&fit=crop&auto=format", pages: 208, year: 1988, description: "A jornada de um jovem pastor andaluz em busca de seu tesouro pessoal." },
  { id: 3, title: "Cem Anos de Solidão", author: "Gabriel García Márquez", genre: "Realismo Mágico", rating: 4.9, cover: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=300&h=420&fit=crop&auto=format", pages: 432, year: 1967, description: "A saga da família Buendía e a fundação de Macondo ao longo de sete gerações." },
  { id: 4, title: "A Metamorfose", author: "Franz Kafka", genre: "Ficção", rating: 4.5, cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=420&fit=crop&auto=format", pages: 96, year: 1915, description: "Gregor Samsa acorda transformado em um inseto gigante numa manhã de outono." },
  { id: 5, title: "Sapiens", author: "Yuval Noah Harari", genre: "História", rating: 4.7, cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=420&fit=crop&auto=format", pages: 464, year: 2011, description: "Uma breve história da humanidade, dos primeiros humanos à era moderna." },
  { id: 6, title: "1984", author: "George Orwell", genre: "Distopia", rating: 4.8, cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=420&fit=crop&auto=format", pages: 328, year: 1949, description: "Uma sociedade totalitária onde o Grande Irmão vigia a todos e controla a verdade." },
  { id: 7, title: "Memórias Póstumas", author: "Machado de Assis", genre: "Romance", rating: 4.7, cover: "https://images.unsplash.com/photo-1476275466078-4cdc8f6fc0fc?w=300&h=420&fit=crop&auto=format", pages: 280, year: 1881, description: "Brás Cubas narra sua própria vida depois de morto, com ironia e melancolia." },
  { id: 8, title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", genre: "Fábula", rating: 4.9, cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=420&fit=crop&auto=format", pages: 96, year: 1943, description: "Um príncipe viaja pelo universo em busca de amizade e aprendizado." },
];

export const INITIAL_HISTORY = [
  { book: INITIAL_BOOKS[0], readAt: "12 de junho de 2025", status: "Concluído" },
  { book: INITIAL_BOOKS[2], readAt: "03 de maio de 2025", status: "Concluído" },
  { book: INITIAL_BOOKS[4], readAt: "Presente", status: "Em leitura" },
  { book: INITIAL_BOOKS[5], readAt: "18 de fevereiro de 2025", status: "Pausado" },
  { book: INITIAL_BOOKS[7], readAt: "07 de janeiro de 2025", status: "Concluído" },
];

export const GENRES = ["Todos", "Romance", "Ficção", "História", "Distopia", "Realismo Mágico", "Fábula"];
export const ADMIN_EMAIL = "admin@biblioteca.br";

export function genMatricula(index) {
  return `BV-2025-${String(index + 1).padStart(3, "0")}`;
}   