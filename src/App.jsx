import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StateProvider } from './context/StateContext';
import Layout from './components/Layout';

// Modules
import Dashboard from './modules/Dashboard';
import FileUpload from './modules/FileUpload';
import RiskIntelligence from './modules/RiskIntelligence';
import CreditExposure from './modules/CreditExposure';
import PrimaryInsight from './modules/PrimaryInsight';
import CamGenerator from './modules/CamGenerator';
import IndianContext from './modules/IndianContext';

function App() {
  return (
    <StateProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="upload" element={<FileUpload />} />
            <Route path="risk" element={<RiskIntelligence />} />
            <Route path="credit" element={<CreditExposure />} />
            <Route path="insight" element={<PrimaryInsight />} />
            <Route path="cam" element={<CamGenerator />} />
            <Route path="context" element={<IndianContext />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StateProvider>
  );
}

export default App;
