import { api } from "@/config/apis";
import type {
    GetArticlesParams,
    GetEveryArticlesParams,
    GetSourcesParams,
    RespArticle
} from "@/types/article";

export const article = {
    getArticles: (params?: GetArticlesParams) => 
        api.get<RespArticle>('top-headlines', { params }),
    getEverything: (params?: GetEveryArticlesParams) => 
        api.get<RespArticle>('everything', { params }),
    getSources: (params?: GetSourcesParams) => 
        api.get<RespArticle>('sources', { params }),
}