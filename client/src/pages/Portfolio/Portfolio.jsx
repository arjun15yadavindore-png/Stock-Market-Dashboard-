function Portfolio() {
  const holdings = [
    ["Reliance Industries", "₹2,45,600", "+12.4%"],
    ["Tata Motors", "₹1,85,400", "+8.7%"],
    ["Infosys", "₹1,42,800", "+6.2%"],
    ["HDFC Bank", "₹2,10,500", "-2.1%"],
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">My Portfolio 💼</h1>
      <p className="page-subtitle">
        Track your investments and portfolio performance.
      </p>

      <div className="card-grid">
        <div className="card">
          <div className="card-label">Total Value</div>
          <div className="card-value">₹12,45,680</div>
          <p className="green">+12.8% overall</p>
        </div>

        <div className="card">
          <div className="card-label">Total Invested</div>
          <div className="card-value">₹10,20,000</div>
        </div>

        <div className="card">
          <div className="card-label">Total Returns</div>
          <div className="card-value green">₹2,25,680</div>
        </div>

        <div className="card">
          <div className="card-label">Holdings</div>
          <div className="card-value">12</div>
        </div>
      </div>

      <div className="content-card">
        <h2>Your Holdings</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Stock</th>
                <th>Current Value</th>
                <th>Returns</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {holdings.map((stock) => (
                <tr key={stock[0]}>
                  <td>{stock[0]}</td>
                  <td>{stock[1]}</td>
                  <td className={stock[2].includes("-") ? "red" : "green"}>
                    {stock[2]}
                  </td>
                  <td>
                    <button className="action-button">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;