import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout/Layout';
import Home from './pages/Home';
import ExpandedServices from './pages/ExpandedServices';
import CaseStudy from './pages/CaseStudy/CaseStudy';
import SmartBenchmarking from './pages/SmartBenchmarking/SmartBenchmarking';
import MarketingData from './pages/MarketingData';
import { theme } from './styles/theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ExpandedServices />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/smart-benchmarking" element={<SmartBenchmarking />} />
            <Route path="/marketing-data" element={<MarketingData />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
