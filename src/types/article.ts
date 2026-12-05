export interface ArticleSource {
  id: string | null;
  name: string;
}

export interface Article {
  source: ArticleSource;
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface RespArticle {
  status: string;
  totalResults?: number;
  articles?: Article[];
  code?: string;
  message?: string;
}

export interface  PaginationParams {
  pageSize?: number;
  page?: number;
} 

export interface GetEveryArticlesParams extends PaginationParams {
  q?: string;
  searchIn?: 'title' | 'description' | 'content';
  sources?: string;
  domains?: string;
  excludeDomains?: string;
  from?: string;
  to?: string;
  language?: string;
  sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
}

export interface GetArticlesParams extends PaginationParams {
  country?: string;
  category?: string;
  sources?: string;
  q?: string;
}

export interface GetSourcesParams {
  category?: string;
  language?: string;
  country?: string;
}