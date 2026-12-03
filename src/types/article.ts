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
export interface RespArticleSuccess {
  status: 'ok';
  totalResults: number;
  articles: Article[];
}

export interface RespArticleError {
  status: 'error';
  code: string;
  message: string;
}

export type RespArticle = RespArticleSuccess | RespArticleError;