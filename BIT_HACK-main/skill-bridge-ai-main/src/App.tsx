import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Auth from './pages/Auth';
import UserDashboard from './pages/UserDashboard';
import ExpertDashboard from './pages/ExpertDashboard';
import PostProblem from './pages/PostProblem';
import ExpertsApply from './pages/ExpertsApply';
import MilestoneWorkflow from './pages/MilestoneWorkflow';
import Chat from './pages/Chat';
import ExpertProfile from './pages/ExpertProfile';
import ProblemDetails from './pages/ProblemDetails';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/expert-dashboard" element={<ExpertDashboard />} />
        <Route path="/post-problem" element={<PostProblem />} />
        <Route path="/experts-apply" element={<ExpertsApply />} />
        <Route path="/milestone-workflow" element={<MilestoneWorkflow />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/expert-profile" element={<ExpertProfile />} />
        <Route path="/problem-details" element={<ProblemDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
