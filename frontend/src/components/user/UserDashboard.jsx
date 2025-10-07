import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts';

const industries = [
  'Wholesale Distributors',
  'Tobacco',
  'General Bldg Contractors',
  'Biotechnology',
  'Homebuilding',
  'Professional and commercial equipment',
  // ...add more as needed
];

const symbols = [
  'AAPL', 'GOOG', 'MSFT', 'AMZN', 'TSLA',
  // ...add more as needed
];

const subscriptionTiers = [
  'Free', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Pro', 'Elite', 'VIP'
];

const UserDashboard = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);
  const [selectedSymbol, setSelectedSymbol] = useState(symbols[0]);
  const [selectedTier, setSelectedTier] = useState(subscriptionTiers[0]);
  const [volumeData, setVolumeData] = useState([]);
  const [macdData, setMacdData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetch(`/api/stock/volume?symbol=${selectedSymbol}`).then(res => res.json()),
      fetch(`/api/stock/macd?symbol=${selectedSymbol}`).then(res => res.json())
    ])
      .then(([volumeRes, macdRes]) => {
        if (volumeRes.volume) {
          setVolumeData(volumeRes.volume);
        } else {
          setVolumeData([]);
          setError(volumeRes.error || 'No volume data');
        }
        if (macdRes.macd) {
          setMacdData(macdRes.macd);
        } else {
          setMacdData([]);
          setError(macdRes.error || 'No MACD data');
        }
      })
      .catch(e => setError('Failed to fetch stock data'))
      .finally(() => setLoading(false));
  }, [selectedSymbol]);

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <aside className="bg-white p-4 border-end" style={{ width: 280 }}>
        <h4 className="mb-4"><i className="fas fa-sliders-h me-2 text-primary"></i>Navigation & Filters</h4>
        <div className="mb-3">
          <label className="form-label">Select Industry:</label>
          <select className="form-select" value={selectedIndustry} onChange={e => setSelectedIndustry(e.target.value)}>
            {industries.map(ind => <option key={ind}>{ind}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Select Symbol:</label>
          <select className="form-select" value={selectedSymbol} onChange={e => setSelectedSymbol(e.target.value)}>
            {symbols.map(sym => <option key={sym}>{sym}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Choose Subscription:</label>
          <select className="form-select" value={selectedTier} onChange={e => setSelectedTier(e.target.value)}>
            {subscriptionTiers.map(tier => <option key={tier}>{tier}</option>)}
          </select>
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-grow-1 p-4">
        <h2 className="mb-4"><i className="fas fa-chart-line me-2 text-success"></i>{selectedIndustry} Dashboard</h2>
        {/* Cards Row */}
        <div className="row g-4 mb-4">
          <div className="col-12">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title"><i className="fas fa-chart-area me-2 text-info"></i>Volume Chart for {selectedSymbol}</h5>
                <div className="bg-light rounded" style={{ height: 400, padding: 16 }}>
                  {loading ? (
                    <div>Loading chart...</div>
                  ) : error ? (
                    <div className="text-danger">{error}</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={volumeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" minTickGap={30} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="volume" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
                <h5 className="card-title mt-4"><i className="fas fa-chart-line me-2 text-warning"></i>MACD Chart for {selectedSymbol}</h5>
                <div className="bg-light rounded" style={{ height: 400, padding: 16 }}>
                  {loading ? (
                    <div>Loading chart...</div>
                  ) : error ? (
                    <div className="text-danger">{error}</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={350}>
                      <LineChart data={macdData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" minTickGap={30} />
                        <YAxis domain={['auto', 'auto']} />
                        <Tooltip />
                        <Line type="monotone" dataKey="macd" stroke="#1976d2" dot={false} strokeWidth={2} />
                        <Line type="monotone" dataKey="signal" stroke="#ffa726" dot={false} strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title text-success"><i className="fas fa-arrow-up me-2"></i>Bullish Stocks</h5>
                <div className="table-responsive">
                  <table className="table table-sm table-hover align-middle mb-0">
                    <thead className="table-light"><tr><th>Symbol</th><th>Industry</th><th>Volume</th></tr></thead>
                    <tbody>
                      <tr><td>AAPL</td><td>Tech</td><td>1.2M</td></tr>
                      <tr><td>TSLA</td><td>Auto</td><td>900K</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title text-danger"><i className="fas fa-arrow-down me-2"></i>Bearish Stocks</h5>
                <div className="table-responsive">
                  <table className="table table-sm table-hover align-middle mb-0">
                    <thead className="table-light"><tr><th>Symbol</th><th>Industry</th><th>Volume</th></tr></thead>
                    <tbody>
                      <tr><td>GOOG</td><td>Tech</td><td>800K</td></tr>
                      <tr><td>AMZN</td><td>Retail</td><td>700K</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Industry Summary Table */}
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title mb-3"><i className="fas fa-table me-2 text-primary"></i>Industry Summary</h5>
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle mb-0">
                <thead className="table-light"><tr><th>Industry</th><th>Price Change</th><th>Market Cap</th></tr></thead>
                <tbody>
                  <tr><td>Wholesale Distributors</td><td className="text-success">+32%</td><td>$4.8B</td></tr>
                  <tr><td>Tobacco</td><td className="text-success">+16%</td><td>$1.1B</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
