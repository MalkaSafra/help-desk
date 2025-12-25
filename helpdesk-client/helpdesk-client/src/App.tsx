import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './pages/login';
import { GlobalContext } from './context/AuthContext';
import ProtectedRoute from './guards/ProtectedRoute';
import Dashboard from './pages/dashboard';
import MyNavigate from './components/navigate';
import Registration from './pages/registration';
import NotFoundPage from './pages/notFound';
import { useContext } from 'react';
import TicketDetails from './pages/ticket';
import HomePage from './pages/home';
import NewTicket from './pages/new-ticket';
import { Box } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const App = () => {
  const context = useContext(GlobalContext);
  const isConnected = context?.state?.token != null;
const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
      <BrowserRouter>
      
        
        {/* 1. ממשק הניווט (תמיד מוצג) */}
        <MyNavigate />
        <Routes>
          <Route path="/ticket/:ticketId" element={<TicketDetails />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<ProtectedRoute isOk={!isConnected}><Registration /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute isOk={isConnected}><Dashboard /></ProtectedRoute>} />
          <Route path="/new-ticket" element={<ProtectedRoute isOk={isConnected&&context?.state?.user?.role==='customer'}><NewTicket /></ProtectedRoute>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
     
      </BrowserRouter>
      
      </QueryClientProvider>
    </>
  );
};

export default App;