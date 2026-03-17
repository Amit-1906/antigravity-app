import React, { useMemo } from 'react';
import { useStateContext } from '../context/StateContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertOctagon, TrendingUp, Search } from 'lucide-react';

const RiskIntelligence = () => {
  const { companies } = useStateContext();

  const getRiskColor = (score) => {
    if (score >= 60) return 'var(--status-high-risk)';
    if (score >= 30) return 'var(--status-moderate-risk)';
    return 'var(--status-safe)';
  };

  // Generate Risk Distribution Data
  const distributionData = useMemo(() => {
    const bins = { 'Safe (0-29)': 0, 'Moderate (30-59)': 0, 'High (60+)': 0 };
    companies.forEach(c => {
      if (c.riskScore >= 60) bins['High (60+)']++;
      else if (c.riskScore >= 30) bins['Moderate (30-59)']++;
      else bins['Safe (0-29)']++;
    });
    return [
      { name: 'Safe (0-29)', count: bins['Safe (0-29)'], color: 'var(--status-safe)' },
      { name: 'Moderate (30-59)', count: bins['Moderate (30-59)'], color: 'var(--status-moderate-risk)' },
      { name: 'High (60+)', count: bins['High (60+)'], color: 'var(--status-high-risk)' }
    ];
  }, [companies]);

  // Generate Anomalies List based on mocked conditions
  const anomalies = useMemo(() => {
    const list = [];
    companies.forEach(c => {
      if (c.debt > c.revenue * 0.8) {
        list.push({ company: c.name, issue: "High Debt-to-Revenue Ratio (>80%)", severity: 'high' });
      }
      if (c.liabilities > c.revenue) {
        list.push({ company: c.name, issue: "Liabilities exceed Total Revenue", severity: 'high' });
      }
      if (c.gstStatus && c.gstStatus.toLowerCase().includes('irregular')) {
        list.push({ company: c.name, issue: "GST Filings Irregular (2A vs 3B mismatch)", severity: 'medium' });
      }
      if (c.primaryInsight && c.primaryInsight.toLowerCase().includes('litigation')) {
        list.push({ company: c.name, issue: "Pending Litigation / e-Courts Dispute", severity: 'high' });
      }
      if (c.primaryInsight && c.primaryInsight.toLowerCase().includes('default')) {
        list.push({ company: c.name, issue: "Historical Default Detected", severity: 'high' });
      }
    });
    return list;
  }, [companies]);

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Risk Intelligence Engine</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Dynamic risk assessment combining quantitative metrics and contextual insights.
      </p>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Distribution Chart */}
        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Portfolio Risk Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distributionData} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" allowDecimals={false} />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                cursor={{ fill: 'var(--bg-card-hover)' }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {distributionData.map((entry, index) => (
                  <Cell key={"cell-" + index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Anomalies Tracker */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <AlertOctagon color="var(--status-high-risk)" size={20} />
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Smart Anomaly Detection</h3>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
            {anomalies.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No high-risk anomalies detected.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {anomalies.map((anomaly, idx) => (
                  <li key={idx} style={{ 
                    padding: '1rem', 
                    backgroundColor: anomaly.severity === 'high' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(234, 179, 8, 0.1)',
                    borderLeft: "4px solid " + (anomaly.severity === 'high' ? 'var(--status-high-risk)' : 'var(--status-moderate-risk)'),
                    borderRadius: '4px'
                  }}>
                    <strong style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
                      {anomaly.company}
                    </strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {anomaly.issue}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Dynamic Risk Scores</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Base Analytics</th>
                <th>Qualitative Signals</th>
                <th>Final Risk Score</th>
                <th>Credit Impact</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    Debt Ratio: {Math.round((c.debt / (c.revenue || 1)) * 100)}%
                  </td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {c.primaryInsight || "None"}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ 
                        display: 'inline-block',
                        width: '12px', height: '12px',
                        borderRadius: '50%',
                        backgroundColor: getRiskColor(c.riskScore)
                      }}></span>
                      <strong style={{ color: getRiskColor(c.riskScore) }}>{c.riskScore} / 100</strong>
                    </div>
                  </td>
                  <td>
                    {c.creditScore < 600 ? 'Negative' : c.creditScore > 750 ? 'Positive' : 'Neutral'}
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

export default RiskIntelligence;
