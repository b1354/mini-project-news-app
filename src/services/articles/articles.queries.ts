import type { GetArticlesParams, GetEveryArticlesParams, GetSourcesParams } from "@/types/article";
import { useQuery } from "@tanstack/react-query";
import { article } from "./articles.service";


export const articleKeys = {
  all: ['articles'] as const,
  generate: (key: string, params?: GetArticlesParams) =>
    [...articleKeys.all, key, params] as const,
};

export const useArticles = (params?: GetArticlesParams) => {
    return useQuery({
        queryKey: articleKeys.generate('headlines', params),
        queryFn: () => article.getArticles(params),
    })
}

export const useEveryArticle = (params?: GetEveryArticlesParams) => {
    return useQuery({
        queryKey: articleKeys.generate('everything', params),
        queryFn: () => article.getEverything(params),
    })
}

export const useArticleSources = (params?: GetSourcesParams) => {
    return useQuery({
        queryKey: articleKeys.generate('sources', params),
        queryFn: () => article.getSources(params),
    })
}