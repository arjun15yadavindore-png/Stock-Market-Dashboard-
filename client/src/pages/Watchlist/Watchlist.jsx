function Watchlist() {
  const stocks = [
    ["TCS", "₹3,845.20", "+2.45%"],
    ["Apple Inc.", "$195.42", "+1.87%"],
    ["Tesla", "$248.60", "-0.54%"],
    ["NVIDIA", "$142.35", "+3.21%"],
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">My Watchlist ⭐</h1>
      <p className="page-subtitle">
        Keep an eye on stocks you are interested in.
      </p>

      <div className="content-card">
        <h2>Tracked Stocks</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Price</th>
                <th>Change</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {stocks.map((stock) => (
                <tr key={stock[0]}>
                  <td>{stock[0]}</td>
                  <td>{stock[1]}</td>
                  <td className={stock[2].includes("-") ? "red" : "green"}>
                    {stock[2]}
                  </td>
                  <td>
                    <button className="action-button">Trade</button>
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

export default Watchlist;