/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';
import { initialCompanies } from '../data/mockData';

const StateContext = createContext();

// Helper to calculate risk score dynamically
const calculateDynamicRisk = (company) => {
  let risk = 20; // base risk
  
  // Debt to Revenue impact
  if (company.revenue > 0) {
    const debtRatio = company.debt / company.revenue;
    risk += Math.min(debtRatio * 50, 40);
  }

  // Liabilities impact
  if (company.liabilities > company.revenue) {
    risk += 20;
  }

  // Modify purely based on some keywords in primaryInsight as a mock AI effect
  const insight = (company.primaryInsight || "").toLowerCase();
  if (insight.includes("litigation") || insight.includes("delay")) {
    risk += 15;
  }
  if (insight.includes("strong") || insight.includes("prime") || insight.includes("excellent")) {
    risk -= 15;
  }
  if (insight.includes("default")) {
    risk += 30;
  }

  // Cap between 0 and 100
  return Math.max(0, Math.min(100, Math.round(risk)));
};

// Helper to calculate credit score (300 to 900)
const calculateCreditScore = (riskScore) => {
  // Rough inverse proportion
  // Risk 0 = 900
  // Risk 100 = 300
  return Math.round(900 - (riskScore * 6));
};

export const StateProvider = ({ children }) => {
  const [companies, setCompanies] = useState(initialCompanies.map(c => {
    const calculatedRisk = calculateDynamicRisk(c);
    return {
      ...c,
      riskScore: calculatedRisk,
      creditScore: calculateCreditScore(calculatedRisk)
    };
  }));

  const updateCompany = (id, updatedData) => {
    setCompanies(prev => prev.map(company => {
      if (company.id === id) {
        const merged = { ...company, ...updatedData };
        const newRisk = calculateDynamicRisk(merged);
        return {
          ...merged,
          riskScore: newRisk,
          creditScore: calculateCreditScore(newRisk),
          lastUpdated: new Date().toISOString()
        };
      }
      return company;
    }));
  };

  const addCompany = (newCompanyData) => {
    const newCompany = {
      id: `co-${Date.now()}`,
      ...newCompanyData
    };
    newCompany.riskScore = calculateDynamicRisk(newCompany);
    newCompany.creditScore = calculateCreditScore(newCompany.riskScore);
    newCompany.lastUpdated = new Date().toISOString();
    
    setCompanies(prev => [...prev, newCompany]);
  };

  return (
    <StateContext.Provider value={{ companies, updateCompany, addCompany }}>
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
