import NewsItem from "./NewsItem";
import {useState, useEffect} from 'react';


const NewsBoard = ({category}) => {
    const [articles,setArticles] = useState([])
    const [loading, setLoading] = useState(true);

   useEffect(() => {
  const fetchNews = async () => {
    setLoading(true); // show loading message
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
    let response = await fetch(url);
    let data = await response.json();
    setArticles(data.articles);
    setLoading(false); // hide loading message
  };
  fetchNews();
}, [category]);


  return (
   <div style={{ textAlign: "center" }}>
  <h2 className="text-center">Latest <span className="badge bg-danger">News</span></h2>

{loading ? (
  <h3 className="text-center my-3">Loading...</h3>
) : (
  articles.map((news, index) => {
    return (
      <NewsItem
        key={index}
        title={news.title}
        description={news.description}
        src={news.urlToImage}
        url={news.url}
      />
    );
  })
)}

</div>

  )
}

export default NewsBoard
