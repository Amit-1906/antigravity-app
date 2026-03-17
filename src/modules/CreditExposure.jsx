import React, { useMemo, useState } from 'react';
import { useStateContext } from '../context/StateContext';
import { 
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, ZAxis
} from 'recharts';
import { IndianRupee } from 'lucide-react';

const CreditExposure = () => {
  const { companies } = useStateContext();
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies.length > 0 ? companies[0].id : null);

  const getRiskColor = (score) => {
    if (score >= 60) return 'var(--status-high-risk)';
    if (score >= 30) return 'var(--status-moderate-risk)';
    return 'var(--status-safe)';
  };

  // Derive Recommendations
  const recommendations = useMemo(() => {
    return companies.map(c => {
      // Base limit = 20% of revenue minus existing debt
      let limit = (c.revenue * 0.2) - c.debt;
      if (limit < 0) limit = 0;
      
      // Adjust limit based on risk Score
      if (c.riskScore > 80) limit = 0; // Reject
      else if (c.riskScore > 60) limit *= 0.5; // Restrict
      
      // Base Interest Rate 8.5%
      let rate = 8.5;
      rate += (c.riskScore * 0.05); // Add up to 5% based on risk
      
      let reasoning = "";
      if (c.riskScore > 80) {
        reasoning = "Credit Rejected. Risk score critically high due to massive debt or severe qualitative alerts.";
      } else if (c.riskScore > 60) {
        reasoning = "Strict limits applied. Risk flagged due to high liabilities/debt exposure.";
        if (c.primaryInsight && c.primaryInsight.toLowerCase().includes('litigation')) {
          reasoning += " Significant concern regarding ongoing legal disputes.";
        }
      } else {
        reasoning = "Prime corporate borrower. Stable financials and healthy credit metrics.";
        if (c.gstStatus === "Regular") {
          reasoning += " Strong GST compliance (GSTR-3B matches 2A/2B).";
        }
      }

      return {
        ...c,
        recommendedLimit: Math.round(limit),
        recommendedRate: Number(rate.toFixed(2)),
        reasoning
      };
    });
  }, [companies]);

  const selectedData = recommendations.find(r => r.id === selectedCompanyId) || recommendations[0];

  const scatterOptionA = recommendations.map(r => ({
    name: r.name,
    limit: r.recommendedLimit,
    risk: r.riskScore
  }));

  const scatterOptionB = recommendations.map(r => ({
    name: r.name,
    rate: r.recommendedRate,
    credit: r.creditScore,
    risk: r.riskScore
  }));

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Credit Exposure & Recommendation</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        AI-driven loan limits and dynamic pricing models based on real-time risk intelligence.
      </p>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Automated Decision Matrix</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Entity</th>
                  <th>Ext. Debt (Cr)</th>
                  <th>Rec. Limit (Cr)</th>
                  <th>Interest Rate</th>
                  <th>Decision Flag</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {recommendations.map(r => (
                  <tr key={r.id} style={{ backgroundColor: r.id === selectedCompanyId ? 'rgba(6, 182, 212, 0.05)' : 'transparent' }}>
                    <td style={{ fontWeight: 500 }}>{r.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>₹{r.debt.toLocaleString()}</td>
                    <td>
                      <strong style={{ color: r.recommendedLimit > 0 ? 'var(--text-primary)' : 'var(--status-high-risk)' }}>
                        ₹{r.recommendedLimit.toLocaleString()} Cr
                      </strong>
                    </td>
                    <td><strong style={{ color: 'var(--accent-cyan)' }}>{r.recommendedRate}%</strong></td>
                    <td>
                      <span style={{
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '4px', 
                        fontSize: '0.75rem',
                        backgroundColor: r.riskScore >= 60 ? 'rgba(239, 68, 68, 0.1)' : r.riskScore >= 30 ? 'rgba(234, 179, 8, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                        color: getRiskColor(r.riskScore)
                      }}>
                        {r.riskScore >= 80 ? 'REJECT' : r.riskScore >= 60 ? 'RESTRICT' : 'APPROVE'}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => setSelectedCompanyId(r.id)}
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selectedData && (
          <div className="card" style={{ gridColumn: 'span 1' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--accent-cyan)' }}>Transparent Reasoning</h3>
            <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>{selectedData.name}</h4>
            <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-dark)', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>
                <IndianRupee size={24} /> {selectedData.recommendedLimit} Cr
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>at {selectedData.recommendedRate}% p.a.</p>
            </div>
            <p style={{ 
              fontSize: '0.9rem', 
              lineHeight: 1.6, 
              color: 'var(--text-secondary)',
              padding: '1rem',
              borderLeft: "4px solid " + getRiskColor(selectedData.riskScore),
              backgroundColor: 'var(--bg-card-hover)',
              borderRadius: '4px'
            }}>
              "{selectedData.reasoning}"
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Recommended Limit vs Risk Score</h3>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis type="number" dataKey="risk" name="Risk Score" unit="" stroke="var(--text-secondary)" />
              <YAxis type="number" dataKey="limit" name="Loan Limit (Cr)" unit="" stroke="var(--text-secondary)" />
              <ZAxis type="category" dataKey="name" name="Company" />
              <RechartsTooltip 
                cursor={{ strokeDasharray: '3 3' }} 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              />
              <Scatter name="Credit" data={scatterOptionA}>
                {scatterOptionA.map((entry, index) => (
                  <Cell key={"cell-" + index} fill={getRiskColor(entry.risk)} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Interest Rate Pricing Model</h3>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis type="number" dataKey="credit" name="Credit Score" unit="" stroke="var(--text-secondary)" domain={[300, 900]} />
              <YAxis type="number" dataKey="rate" name="Interest Rate (%)" unit="" stroke="var(--text-secondary)" domain={[7, 15]} />
              <ZAxis type="category" dataKey="name" name="Company" />
              <RechartsTooltip 
                cursor={{ strokeDasharray: '3 3' }} 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              />
              <Scatter name="Pricing" data={scatterOptionB}>
                {scatterOptionB.map((entry, index) => (
                  <Cell key={"cell-" + index} fill={getRiskColor(entry.risk)} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CreditExposure;
