import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Approvals } from './pages/Approvals';
import { Risks } from './pages/Risks';
import { OpenFinance } from './pages/OpenFinance';
import { Governance } from './pages/Governance';
import { Projects } from './pages/Projects';
import { Settings } from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/risks" element={<Risks />} />
          <Route path="/open-finance" element={<OpenFinance />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
