function News() {
  const news = [
    {
      title: "Indian Stock Market Shows Strong Growth",
      text: "Markets continue to remain positive as investors show strong confidence.",
      time: "2 hours ago",
    },
    {
      title: "Technology Stocks Gain Momentum",
      text: "Technology companies lead the market with strong quarterly performance.",
      time: "5 hours ago",
    },
    {
      title: "Global Markets Remain Positive",
      text: "Global market trends continue to influence Indian equities.",
      time: "1 day ago",
    },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Market News 📰</h1>
      <p className="page-subtitle">
        Latest updates from the financial markets.
      </p>

      <div className="news-grid">
        {news.map((item) => (
          <div className="news-card" key={item.title}>
            <span className="blue">{item.time}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <button className="action-button">Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;