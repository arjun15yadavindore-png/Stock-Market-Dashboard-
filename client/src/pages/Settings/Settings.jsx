function Settings() {
  return (
    <div className="page-container">
      <h1 className="page-title">Settings ⚙️</h1>
      <p className="page-subtitle">
        Manage your StockPro dashboard preferences.
      </p>

      <div className="content-card">
        <div className="settings-row">
          <div>
            <h3>Dark Mode</h3>
            <p>Use dark theme across the application.</p>
          </div>

          <button className="action-button">Enabled</button>
        </div>

        <div className="settings-row">
          <div>
            <h3>Notifications</h3>
            <p>Receive market and portfolio alerts.</p>
          </div>

          <button className="action-button">Enabled</button>
        </div>

        <div className="settings-row">
          <div>
            <h3>Market Alerts</h3>
            <p>Get notified about important market movements.</p>
          </div>

          <button className="action-button">Active</button>
        </div>
      </div>
    </div>
  );
}

export default Settings;