import React, { useState } from 'react';
import { useStateContext } from '../context/StateContext';

const PrimaryInsight = () => {
  const { companies, updateCompany } = useStateContext();
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies.length > 0 ? companies[0].id : null);
  const [insightText, setInsightText] = useState("");

  const selectedCompany = companies.find(c => c.id === selectedCompanyId);

  // Initialize text area when switching companies
  React.useEffect(() => {
    if (selectedCompany) {
      setInsightText(selectedCompany.primaryInsight || "");
    }
  }, [selectedCompanyId, selectedCompany?.primaryInsight]);

  const handleSave = () => {
    if (selectedCompanyId) {
      updateCompany(selectedCompanyId, { primaryInsight: insightText });
      // Show short feedback or just rely on state reactivity
      alert("Qualitative insight applied! AI has dynamically adjusted Risk and Credit scores.");
    }
  };

  const keywordsImpact = [
    { word: "litigation", impact: "+15 Risk" },
    { word: "delay", impact: "+15 Risk" },
    { word: "default", impact: "+30 Risk" },
    { word: "strong", impact: "-15 Risk (Safe)" },
    { word: "excellent", impact: "-15 Risk (Safe)" },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Primary Insight Portal</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Input qualitative observations. AI will instantly parse sentiment and adjust entity risk profiles globally.
      </p>

      <div className="grid grid-cols-3 gap-6">
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Select Entity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {companies.map(c => (
              <button 
                key={c.id} 
                className={"btn " + (selectedCompanyId === c.id ? 'btn-primary' : 'btn-outline')}
                style={{ justifyContent: 'flex-start', textAlign: 'left', padding: '0.75rem 1rem' }}
                onClick={() => setSelectedCompanyId(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          {selectedCompany ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Analyst Notes: {selectedCompany.name}</h3>
                <span className="status-badge" style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-card-hover)' }}>
                  Current Risk: {selectedCompany.riskScore}
                </span>
              </div>
              
              <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: 'rgba(6, 182, 212, 0.05)', borderRadius: '8px', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
                <h4 style={{ fontSize: '0.875rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>AI Keyword Detection System</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  The risk engine detects sentiment and specific keywords to adjust scores in real-time. Try using these words:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {keywordsImpact.map(k => (
                    <span key={k.word} style={{ padding: '0.25rem 0.5rem', backgroundColor: 'var(--bg-dark)', borderRadius: '4px', fontSize: '0.75rem', border: '1px solid var(--border-color)' }}>
                      <strong>{k.word}</strong> <span style={{ color: k.impact.includes('-') ? 'var(--status-safe)' : 'var(--status-high-risk)' }}>({k.impact})</span>
                    </span>
                  ))}
                </div>
              </div>

              <textarea 
                value={insightText}
                onChange={(e) => setInsightText(e.target.value)}
                rows={8}
                style={{ marginBottom: '1rem' }}
                placeholder="Enter field notes, management meeting summaries, or news context here..."
              ></textarea>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-primary" onClick={handleSave}>
                  Apply Insight to Risk Engine
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <p style={{ color: 'var(--text-muted)' }}>Select an entity to assign insights.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrimaryInsight;
