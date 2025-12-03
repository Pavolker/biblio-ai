export interface Book {
  title: string;
  originalTitle?: string;
  year: string;
  genre: string;
  description: string;
  publisher: string;
}

export interface AuthorData {
  name: string;
  citationName: string;
  lifespan: string;
  nationality: string;
  bio: string;
  style: string;
  books: Book[];
}