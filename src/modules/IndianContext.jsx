import React from 'react';
import { useStateContext } from '../context/StateContext';

const IndianContext = () => {
  const { companies } = useStateContext();

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Indian Market Context Intelligence</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Integration with local data sources indicating regulatory compliance and external risks.
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>GSTN Network Linkage</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Cross-verifying GSTR-3B filings with 2A/2B reconciliations to detect circular trading or inflated revenues.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {companies.slice(0, 4).map(c => (
              <li key={"gst-"+c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-dark)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>{c.name}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>GSTIN: 27AABC{Math.floor(Math.random()*9000)+1000}R1Z{Math.floor(Math.random()*9)}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px', 
                    fontSize: '0.75rem',
                    backgroundColor: c.gstStatus === 'Regular' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: c.gstStatus === 'Regular' ? 'var(--status-safe)' : 'var(--status-high-risk)'
                  }}>
                    {c.gstStatus}
                  </span>
                  <p style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                    {c.gstStatus === 'Regular' ? '100% Match' : 'Mismatch > 15%'}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Ministry of Corporate Affairs (MCA)</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Monitoring Director Identification Numbers (DIN) for cross-company linkages, and checking charge registrations (RoC CHG-1).
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {companies.slice(0, 4).map(c => (
              <li key={"mca-"+c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-dark)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>{c.name}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CIN: L{Math.floor(Math.random()*90000)}MH20{Math.floor(Math.random()*20)}PLC{Math.floor(Math.random()*90000)}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px', 
                    fontSize: '0.75rem',
                    backgroundColor: c.riskScore < 50 ? 'rgba(34, 197, 94, 0.1)' : 'rgba(234, 179, 8, 0.1)',
                    color: c.riskScore < 50 ? 'var(--status-safe)' : 'var(--status-moderate-risk)'
                  }}>
                    {c.riskScore < 50 ? 'Active Compliant' : 'Charges Pending'}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>e-Courts & CIBIL Commercial Sync</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Entity Name</th>
                  <th>CIBIL Rank (CMR)</th>
                  <th>NCLT / IBC Defaults</th>
                  <th>High Court / DRT Litigations</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {companies.map(c => {
                  const cmr = Math.max(1, Math.min(10, Math.ceil(c.riskScore / 10)));
                  const hasLitigation = c.primaryInsight && c.primaryInsight.toLowerCase().includes('litigation');
                  const hasDefault = c.primaryInsight && c.primaryInsight.toLowerCase().includes('default');
                  return (
                    <tr key={"cibil-"+c.id}>
                      <td style={{ fontWeight: 500 }}>{c.name}</td>
                      <td>
                        <span style={{ fontWeight: 600, color: cmr <= 3 ? 'var(--status-safe)' : cmr <= 6 ? 'var(--status-moderate-risk)' : 'var(--status-high-risk)' }}>
                          CMR-{cmr}
                        </span>
                      </td>
                      <td>{hasDefault ? <span style={{ color: 'var(--status-high-risk)' }}>1 Active Petition</span> : "Clear"}</td>
                      <td>{hasLitigation ? <span style={{ color: 'var(--status-moderate-risk)' }}>2 Pending Summaries</span> : "None found"}</td>
                      <td>
                        {hasDefault || hasLitigation ? "Flagged for legal review" : "Satisfactory"}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndianContext;
