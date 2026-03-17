import React from 'react';
import { useStateContext } from '../context/StateContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell,
  LineChart, Line, PieChart, Pie, ScatterChart, Scatter, ZAxis
} from 'recharts';

const Dashboard = () => {
  const { companies } = useStateContext();
  
  // Calculate total exposure (debt) per sector for Pie Chart
  const sectorData = companies.reduce((acc, company) => {
    const existing = acc.find(item => item.name === company.sector);
    if (existing) {
      existing.value += company.debt;
    } else {
      acc.push({ name: company.sector, value: company.debt });
    }
    return acc;
  }, []);

  const COLORS = ['#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

  const getRiskColor = (score) => {
    if (score >= 60) return 'var(--status-high-risk)';
    if (score >= 30) return 'var(--status-moderate-risk)';
    return 'var(--status-safe)';
  };

  const lineChartData = companies.map(c => ({
    name: c.name,
    Revenue: c.revenue,
    // Mock Profit = Revenue - Liabilities - 10% Debt
    Profit: Math.max(0, c.revenue - c.liabilities - (c.debt * 0.1))
  }));

  const scatterData = companies.map(c => ({
    name: c.name,
    risk: c.riskScore,
    credit: c.creditScore
  }));

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Dashboard Overview</h2>
      
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="card">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Monitored Entities</p>
          <h3 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>{companies.length}</h3>
        </div>
        <div className="card">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>High Risk Profiles</p>
          <h3 style={{ fontSize: '2rem', marginTop: '0.5rem', color: 'var(--status-high-risk)' }}>
            {companies.filter(c => c.riskScore >= 60).length}
          </h3>
        </div>
        <div className="card">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Exposure</p>
          <h3 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>
            ₹{companies.reduce((sum, c) => sum + (c.debt > 0 ? c.debt : 0), 0).toLocaleString()} Cr
          </h3>
        </div>
        <div className="card">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Average Credit Score</p>
          <h3 style={{ fontSize: '2rem', marginTop: '0.5rem', color: 'var(--accent-cyan)' }}>
            {Math.round(companies.reduce((sum, c) => sum + c.creditScore, 0) / companies.length)}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Bar Chart: Company vs Risk Score */}
        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Risk Score Analysis</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={companies} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 10}} angle={-45} textAnchor="end" height={60} />
              <YAxis stroke="var(--text-secondary)" />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Bar dataKey="riskScore" radius={[4, 4, 0, 0]}>
                {companies.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getRiskColor(entry.riskScore)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart: Revenue & Profit */}
        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Financial Health Trends</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineChartData} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 10}} angle={-45} textAnchor="end" height={60} />
              <YAxis stroke="var(--text-secondary)" />
              <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="Revenue" stroke="var(--accent-blue)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="Profit" stroke="var(--status-safe)" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Pie Chart: Sector Exposure */}
        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Credit Exposure by Sector</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sectorData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {sectorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Scatter Chart: Risk vs Credit Score */}
        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Risk vs. Credit Score Correlation</h3>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis type="number" dataKey="risk" name="Risk Score" unit="" stroke="var(--text-secondary)" />
              <YAxis type="number" dataKey="credit" name="Credit Score" unit="" stroke="var(--text-secondary)" />
              <ZAxis type="category" dataKey="name" name="Company" />
              <RechartsTooltip 
                cursor={{ strokeDasharray: '3 3' }} 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              />
              <Scatter name="Companies" data={scatterData} fill="var(--accent-cyan)">
                {scatterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getRiskColor(entry.risk)} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Raw Data Table summary view */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Corporate Portfolio Overview</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Entity Name</th>
                <th>Sector</th>
                <th>Revenue</th>
                <th>Risk Score</th>
                <th>Credit Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td>{c.sector}</td>
                  <td>₹{c.revenue.toLocaleString()} Cr</td>
                  <td>
                    <span style={{ color: getRiskColor(c.riskScore), fontWeight: 'bold' }}>{c.riskScore}/100</span>
                  </td>
                  <td>{c.creditScore}/900</td>
                  <td>
                    <span style={{
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '999px', 
                      fontSize: '0.75rem',
                      backgroundColor: c.riskScore >= 60 ? 'rgba(239, 68, 68, 0.1)' : c.riskScore >= 30 ? 'rgba(234, 179, 8, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                      color: getRiskColor(c.riskScore),
                      border: `1px solid ${getRiskColor(c.riskScore)}33`
                    }}>
                      {c.riskScore >= 60 ? 'High Risk' : c.riskScore >= 30 ? 'Review Needed' : 'Prime'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
