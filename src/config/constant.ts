import type { Article } from '@/types/article';

export const DUMMY_ARTICLES: Article[] = [
  {
    source: { id: 'tech-daily', name: 'Tech Daily' },
    author: 'John Doe',
    title: 'Artificial Intelligence Continues to Transform the Technology Industry',
    description:
      'Artificial intelligence is rapidly transforming industries around the world, from healthcare and education to software development and automation. Experts predict that AI will continue to play a significant role in the future.',
    url: 'https://example.com/article-1',
    urlToImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    publishedAt: '2026-12-07T08:00:00Z',
    content: 'Full article content...',
  },
  {
    source: { id: 'global-news', name: 'Global News' },
    author: 'Jane Smith',
    title: 'New Technology Promises to Revolutionize Renewable Energy',
    description:
      'Researchers have developed a promising new technology that could significantly improve renewable energy efficiency.',
    url: 'https://example.com/article-2',
    urlToImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7',
    publishedAt: '2026-12-07T07:30:00Z',
    content: 'Full article content...',
  },
  {
    source: { id: 'daily-tech', name: 'Daily Tech' },
    author: null,
    title: 'The Future of Web Development',
    description: null,
    url: 'https://example.com/article-3',
    urlToImage: null,
    publishedAt: '2026-12-07T06:45:00Z',
    content: null,
  },
  {
    source: { id: 'world-report', name: 'World Report' },
    author: 'Michael Brown',
    title: 'Scientists Discover New Possibilities in Space Exploration',
    description:
      'A groundbreaking discovery could change our understanding of the universe and open new possibilities for future space missions and exploration.',
    url: 'https://example.com/article-4',
    urlToImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',
    publishedAt: '2026-12-06T22:00:00Z',
    content: 'Full article content...',
  },
  {
    source: { id: 'business-insider', name: 'Business Insider' },
    author: 'Sarah Wilson',
    title: 'Global Markets Show Positive Growth',
    description:
      'Global financial markets experienced positive growth this week as investors responded to economic developments and improved business confidence.',
    url: 'https://example.com/article-5',
    urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3',
    publishedAt: '2026-12-06T18:00:00Z',
    content: 'Full article content...',
  },
];