import NewsFeed from '@/components/news/NewsFeed'
import Layout from './Layout'
import NewsBookmark from '@/components/news/NewsBookmark'

const Index = () => {
  return (
    <>
      <Layout>
        <NewsFeed />
        <NewsBookmark />
      </Layout>
    </>
  )
}

export default Index