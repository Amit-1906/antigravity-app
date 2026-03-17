import React, { useState, useRef } from 'react';
import { useStateContext } from '../context/StateContext';
import { UploadCloud, CheckCircle, AlertTriangle } from 'lucide-react';

const FileUpload = () => {
  const { companies, addCompany, updateCompany } = useStateContext();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null); // 'uploading', 'success', 'error'
  const fileInputRef = useRef(null);

  // Editable table state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const simulateUpload = (file) => {
    setUploadStatus('uploading');
    
    // Simulate OCR and parsing delay
    setTimeout(() => {
      try {
        // Mock extracted data based on file name or random
        const companyName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, ' ') || "New Parsed Company";
        
        addCompany({
          name: companyName,
          revenue: Math.floor(Math.random() * 10000) + 1000,
          liabilities: Math.floor(Math.random() * 5000) + 500,
          debt: Math.floor(Math.random() * 4000) + 100,
          sector: ['Manufacturing', 'Retail', 'IT', 'Energy', 'Pharma'][Math.floor(Math.random() * 5)],
          gstStatus: Math.random() > 0.8 ? "Irregular" : "Regular",
          primaryInsight: "Data extracted from uploaded document. Pending analyst review."
        });
        
        setUploadStatus('success');
        setTimeout(() => setUploadStatus(null), 3000);
      } catch (err) {
        setUploadStatus('error');
      }
    }, 2000);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      simulateUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      simulateUpload(e.target.files[0]);
    }
  };

  // Editable table handlers
  const handleEditClick = (company) => {
    setEditingId(company.id);
    setEditForm({
      name: company.name,
      revenue: company.revenue,
      liabilities: company.liabilities,
      debt: company.debt,
      sector: company.sector
    });
  };

  const handleSaveClick = (id) => {
    updateCompany(id, {
      name: editForm.name,
      revenue: Number(editForm.revenue),
      liabilities: Number(editForm.liabilities),
      debt: Number(editForm.debt),
      sector: editForm.sector
    });
    setEditingId(null);
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Data Ingestion & Raw Data</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Upload PDF, Excel, or CSV to automatically parse and extract key financial metrics.
      </p>
      
      <div 
        className="card" 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{ 
          border: `2px dashed ${isDragging ? 'var(--accent-cyan)' : 'var(--border-focus)'}`, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '3rem 2rem',
          textAlign: 'center',
          backgroundColor: isDragging ? 'rgba(6, 182, 212, 0.05)' : 'var(--bg-card)',
          transition: 'all 0.2s',
          marginBottom: '2rem'
        }}
      >
        <div style={{ padding: '1rem', backgroundColor: 'var(--bg-dark)', borderRadius: '50%', marginBottom: '1rem' }}>
          {uploadStatus === 'uploading' ? (
            <div className="animate-spin text-cyan-500">↻</div>
          ) : uploadStatus === 'success' ? (
            <CheckCircle color="var(--status-safe)" size={32} />
          ) : uploadStatus === 'error' ? (
            <AlertTriangle color="var(--status-high-risk)" size={32} />
          ) : (
            <UploadCloud color="var(--accent-cyan)" size={32} />
          )}
        </div>
        
        <h3 style={{ marginBottom: '0.5rem' }}>
          {uploadStatus === 'uploading' ? 'Parsing document using Intelli-OCR...' : 'Drag & drop financial documents here'}
        </h3>
        
        {!uploadStatus && (
          <>
            <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Support for .pdf, .xlsx, .csv (GST, ITR, Bank Statements)</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileSelect}
              accept=".pdf,.xlsx,.csv"
            />
            <button className="btn btn-primary" onClick={() => fileInputRef.current.click()}>
              Browse Files
            </button>
          </>
        )}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>Raw Extracted Data</h3>
          <span className="status-badge" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Editable</span>
        </div>
        
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Sector</th>
                <th>Revenue (Cr)</th>
                <th>Liabilities (Cr)</th>
                <th>Debt (Cr)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(company => (
                <tr key={company.id}>
                  {editingId === company.id ? (
                    <>
                      <td><input name="name" value={editForm.name} onChange={handleChange} /></td>
                      <td><input name="sector" value={editForm.sector} onChange={handleChange} /></td>
                      <td><input type="number" name="revenue" value={editForm.revenue} onChange={handleChange} /></td>
                      <td><input type="number" name="liabilities" value={editForm.liabilities} onChange={handleChange} /></td>
                      <td><input type="number" name="debt" value={editForm.debt} onChange={handleChange} /></td>
                      <td>
                        <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => handleSaveClick(company.id)}>Save</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={{ fontWeight: 500 }}>{company.name}</td>
                      <td>{company.sector}</td>
                      <td>₹{company.revenue.toLocaleString()}</td>
                      <td>₹{company.liabilities.toLocaleString()}</td>
                      <td>₹{company.debt.toLocaleString()}</td>
                      <td>
                        <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => handleEditClick(company)}>
                          Edit
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
