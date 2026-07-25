function Trading() {
  return (
    <div className="page-container">
      <h1 className="page-title">Trading Terminal 📈</h1>
      <p className="page-subtitle">
        Buy and sell stocks from your trading dashboard.
      </p>

      <div className="card-grid">
        <div className="card">
          <div className="card-label">Available Balance</div>
          <div className="card-value">₹2,45,680</div>
        </div>

        <div className="card">
          <div className="card-label">Today's Orders</div>
          <div className="card-value">24</div>
        </div>

        <div className="card">
          <div className="card-label">Successful Trades</div>
          <div className="card-value green">18</div>
        </div>

        <div className="card">
          <div className="card-label">Today's P&L</div>
          <div className="card-value green">+₹8,420</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Quick Trade</h2>

        <div className="card-grid">
          <div className="card">
            <h3>Buy Stocks</h3>
            <p className="page-subtitle">
              Place a new buy order.
            </p>
            <button className="action-button">Buy Now</button>
          </div>

          <div className="card">
            <h3>Sell Stocks</h3>
            <p className="page-subtitle">
              Sell stocks from your portfolio.
            </p>
            <button className="action-button">Sell Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Trading;