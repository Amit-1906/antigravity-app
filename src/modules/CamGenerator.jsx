import React, { useState } from 'react';
import { useStateContext } from '../context/StateContext';
import { Download, Printer, CheckCircle, AlertTriangle, ShieldX } from 'lucide-react';

const CamGenerator = () => {
  const { companies } = useStateContext();
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies.length > 0 ? companies[0].id : '');

  const selectedCompany = companies.find(c => c.id === selectedCompanyId);

  const handlePrint = () => {
    window.print();
  };

  const getRiskColor = (score) => {
    if (score >= 60) return 'var(--status-high-risk)';
    if (score >= 30) return 'var(--status-moderate-risk)';
    return 'var(--status-safe)';
  };

  // Derive CAM Data
  let limit = 0;
  let rate = 8.5;
  if (selectedCompany) {
    limit = (selectedCompany.revenue * 0.2) - selectedCompany.debt;
    if (limit < 0) limit = 0;
    if (selectedCompany.riskScore > 80) limit = 0;
    else if (selectedCompany.riskScore > 60) limit *= 0.5;
    rate += (selectedCompany.riskScore * 0.05);
  }

  // 5 Cs of Credit Evaluation
  const character = selectedCompany && selectedCompany.creditScore > 700 ? "Strong (High Credit Score)" : "Weak (Low Credit Score or Default History)";
  const capacity = selectedCompany && selectedCompany.revenue > selectedCompany.liabilities * 2 ? "Strong Cash Flow Coverage" : "Constrained capacity to service new debt";
  const capital = selectedCompany && selectedCompany.debt < selectedCompany.revenue * 0.5 ? "Adequate promoter skin-in-the-game" : "Over-leveraged capital structure";
  const collateral = selectedCompany && selectedCompany.sector === 'Manufacturing' ? "Tangible assets available" : "Asset-light model; requires cash-flow backing";
  const conditions = selectedCompany && selectedCompany.riskScore < 50 ? "Favorable macro-economic and sector trends" : "Volatile conditions; strict monitoring required";

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Credit Appraisal Memo Generator</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }} className="hide-on-print">
        Generate and export structured CAMs with AI-driven 5-Cs analysis.
      </p>

      <div className="grid grid-cols-4 gap-6">
        {/* Sidebar Controls (Hidden on Print) */}
        <div className="card hide-on-print" style={{ gridColumn: 'span 1', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Generate CAM</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Select Corporate Client</label>
            <select 
              className="w-full"
              value={selectedCompanyId} 
              onChange={(e) => setSelectedCompanyId(e.target.value)}
            >
              <option value="" disabled>Select Company</option>
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button className="btn btn-primary w-full" onClick={handlePrint}>
              <Printer size={16} /> Print Memo
            </button>
            <button className="btn btn-outline w-full" onClick={() => alert("PDF Download started.")}>
              <Download size={16} /> Export to PDF
            </button>
          </div>
        </div>

        {/* CAM Document View */}
        <div className="card" id="cam-document" style={{ gridColumn: 'span 3', backgroundColor: '#ffffff', color: '#000000' }}>
          {selectedCompany ? (
            <div style={{ padding: '2rem 1rem' }}>
              {/* Header */}
              <div style={{ borderBottom: '2px solid #111827', paddingBottom: '1rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <h1 style={{ color: '#111827', margin: 0, fontSize: '2rem', letterSpacing: '-0.5px' }}>CREDIT APPRAISAL MEMO</h1>
                  <p style={{ color: '#4b5563', margin: '0.5rem 0 0 0' }}>Intelli-Credit Terminal Auto-Generated Report</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: 0, fontWeight: "bold" }}>Date: {new Date().toLocaleDateString()}</p>
                  <p style={{ margin: 0, color: '#4b5563' }}>Confidential</p>
                </div>
              </div>

              {/* Client Summary */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ padding: '0.5rem', backgroundColor: '#f3f4f6', color: '#111827', marginBottom: '1rem' }}>1. EXECUTIVE SUMMARY</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p><strong>Entity Name:</strong> {selectedCompany.name}</p>
                    <p><strong>Sector:</strong> {selectedCompany.sector}</p>
                    <p><strong>GST Status:</strong> {selectedCompany.gstStatus}</p>
                  </div>
                  <div>
                    <p><strong>Requested Decision:</strong> AI Recommended Limit</p>
                    <p><strong>Recommended Limit:</strong> ₹{Math.round(limit).toLocaleString()} Cr</p>
                    <p><strong>Pricing (ROI):</strong> {rate.toFixed(2)}% p.a.</p>
                  </div>
                </div>
              </div>

              {/* Financial Snapshot */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ padding: '0.5rem', backgroundColor: '#f3f4f6', color: '#111827', marginBottom: '1rem' }}>2. FINANCIAL SNAPSHOT</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginBottom: '1rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #d1d5db' }}>
                      <th style={{ padding: '0.5rem', color: '#4b5563' }}>Metric</th>
                      <th style={{ padding: '0.5rem', color: '#4b5563' }}>Value (₹ Cr)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '0.5rem' }}>Total Revenue</td>
                      <td style={{ padding: '0.5rem', fontWeight: "bold" }}>{selectedCompany.revenue.toLocaleString()}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '0.5rem' }}>Total Liabilities</td>
                      <td style={{ padding: '0.5rem' }}>{selectedCompany.liabilities.toLocaleString()}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '0.5rem' }}>Existing Debt</td>
                      <td style={{ padding: '0.5rem' }}>{selectedCompany.debt.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Intelligence & Risk */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ padding: '0.5rem', backgroundColor: '#f3f4f6', color: '#111827', marginBottom: '1rem' }}>3. RISK INTELLIGENCE</h3>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px', width: '150px' }}>
                    <p style={{ margin: '0 0 0.5rem 0', color: '#4b5563' }}>Dynamic Risk Score</p>
                    <h2 style={{ margin: 0, color: getRiskColor(selectedCompany.riskScore), fontSize: '2rem' }}>{selectedCompany.riskScore}</h2>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: '#9ca3af' }}>Scale: 0-100</p>
                  </div>
                  <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px', width: '150px' }}>
                    <p style={{ margin: '0 0 0.5rem 0', color: '#4b5563' }}>Credit Score</p>
                    <h2 style={{ margin: 0, color: '#3b82f6', fontSize: '2rem' }}>{selectedCompany.creditScore}</h2>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: '#9ca3af' }}>Bureau Analytics</p>
                  </div>
                </div>
                {selectedCompany.primaryInsight && (
                  <div style={{ padding: '1rem', backgroundColor: '#ffeeee', borderLeft: '4px solid #ef4444', marginBottom: '1rem' }}>
                    <strong>Analyst / AI Note:</strong> {selectedCompany.primaryInsight}
                  </div>
                )}
              </div>

              {/* The 5 Cs of Credit */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ padding: '0.5rem', backgroundColor: '#f3f4f6', color: '#111827', marginBottom: '1rem' }}>4. THE 5 Cs OF CREDIT</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <li><strong>Character:</strong> {character}</li>
                  <li><strong>Capacity:</strong> {capacity}</li>
                  <li><strong>Capital:</strong> {capital}</li>
                  <li><strong>Collateral:</strong> {collateral}</li>
                  <li><strong>Conditions:</strong> {conditions}</li>
                </ul>
              </div>

              {/* Final Decision */}
              <div>
                <h3 style={{ padding: '0.5rem', backgroundColor: '#f3f4f6', color: '#111827', marginBottom: '1rem' }}>5. FINAL COMMITTEE RECOMMENDATION</h3>
                
                {selectedCompany.riskScore >= 80 ? (
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '2px solid #ef4444', borderRadius: '8px', color: '#ef4444' }}>
                    <ShieldX size={32} />
                    <h2 style={{ margin: 0 }}>PROPOSAL REJECTED</h2>
                  </div>
                ) : selectedCompany.riskScore >= 60 ? (
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '2px solid #eab308', borderRadius: '8px', color: '#ca8a04' }}>
                    <AlertTriangle size={32} />
                    <div>
                      <h2 style={{ margin: 0 }}>APPROVED WITH RESTRICTIONS</h2>
                      <p style={{ margin: 0, color: '#4b5563' }}>Post-disbursement compliance required. Limit capped at ₹{Math.round(limit)} Cr.</p>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', border: '2px solid #22c55e', borderRadius: '8px', color: '#16a34a' }}>
                    <CheckCircle size={32} />
                    <div>
                      <h2 style={{ margin: 0 }}>PROPOSAL APPROVED</h2>
                      <p style={{ margin: 0, color: '#4b5563' }}>Standard prime lending terms apply.</p>
                    </div>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <p style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>Select a company to preview CAM</p>
          )}
        </div>
      </div>

      <style jsx>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #cam-document, #cam-document * {
            visibility: visible;
          }
          #cam-document {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .hide-on-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CamGenerator;
