function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="text-4xl font-bold">
        StockPro Dashboard 🚀
      </h1>

      <p className="mt-2 text-slate-400">
        Here's what's happening with your investments today.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-slate-900 p-6">
          <p className="text-slate-400">Portfolio Value</p>
          <h2 className="mt-3 text-2xl font-bold">₹12,45,680</h2>
          <p className="mt-2 text-emerald-400">+₹8,420</p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <p className="text-slate-400">Today's Profit</p>
          <h2 className="mt-3 text-2xl font-bold">₹5,420</h2>
          <p className="mt-2 text-emerald-400">+2.35%</p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <p className="text-slate-400">Invested Amount</p>
          <h2 className="mt-3 text-2xl font-bold">₹10,20,000</h2>
          <p className="mt-2 text-emerald-400">+12.8%</p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6">
          <p className="text-slate-400">Watchlist</p>
          <h2 className="mt-3 text-2xl font-bold">12 Stocks</h2>
          <p className="mt-2 text-blue-400">3 New</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-slate-900 p-6">
        <h2 className="text-2xl font-bold">
          Market Overview 📈
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-slate-800 p-5">
            <p className="text-slate-400">NIFTY 50</p>
            <h3 className="mt-2 text-xl font-bold">24,850.35</h3>
            <p className="mt-2 text-emerald-400">+1.24%</p>
          </div>

          <div className="rounded-xl bg-slate-800 p-5">
            <p className="text-slate-400">SENSEX</p>
            <h3 className="mt-2 text-xl font-bold">81,332.58</h3>
            <p className="mt-2 text-emerald-400">+0.98%</p>
          </div>

          <div className="rounded-xl bg-slate-800 p-5">
            <p className="text-slate-400">BANK NIFTY</p>
            <h3 className="mt-2 text-xl font-bold">56,420.10</h3>
            <p className="mt-2 text-red-400">-0.32%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;