
import type { QueryClient } from '@tanstack/react-query';
import type { Article } from '@/types/article';

export interface SourceStat {
    name: string;
    count: number;
    percentage: number;
}

export interface ArticleStats {
    totalArticles: number;
    totalSources: number;
    topSources: SourceStat[];
}

export const getArticleStats = (
    queryClient: QueryClient
): ArticleStats => {
    const queries = queryClient.getQueryCache().findAll({
        queryKey: ['articles'],
    });

    const articles = queries
        .filter((query) =>
            ['headlines', 'everything'].includes(
                query.queryKey[1] as string
            )
        )
        .flatMap((query) => {
            const data = query.state.data as
                | { articles?: Article[] }
                | undefined;

            return data?.articles ?? [];
        });

    // Hindari artikel duplikat dari berbagai query
    const uniqueArticles = Array.from(
        new Map(
            articles.map((article) => [article.url, article])
        ).values()
    );

    // Hitung artikel per source
    const sourceCounts = uniqueArticles.reduce(
        (acc, article) => {
            const name = article.source?.name || 'Unknown Source';

            acc[name] = (acc[name] ?? 0) + 1;

            return acc;
        },
        {} as Record<string, number>
    );

    const totalArticles = uniqueArticles.length;

    const topSources = Object.entries(sourceCounts)
        .map(([name, count]) => ({
            name,
            count,
            percentage: totalArticles
                ? Math.round((count / totalArticles) * 100)
                : 0,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    return {
        totalArticles,
        totalSources: Object.keys(sourceCounts).length,
        topSources,
    };
};
