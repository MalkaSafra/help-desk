import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Button, Box, Container, Typography, alpha } from '@mui/material';
import { 
  SmartToyOutlined as LogoIcon,
  Home as HomeIcon, 
  Login as LoginIcon, 
  Dashboard as DashIcon, 
  PersonAdd as RegIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useAuth } from '../context/useAuth';
import { useNavigate } from 'react-router-dom';
import { GlobalContext } from '../context/AuthContext';
import { useContext } from 'react';

export default function MyNavigate() {
  const location = useLocation();
  const { logoutUse } = useAuth();
  const navigate = useNavigate();
  const context = useContext(GlobalContext);
  const isConnected = context?.state?.token != null;

  const handleLogout = () => {
    logoutUse();
    navigate('/');
  };

  // הגדרת הקישורים עם מאפיין שמציין מתי להציג אותם
  const navLinks = [
    { label: 'Home', path: '/', show: true }, // תמיד מוצג
    { label: 'Login', path: '/login', show: !isConnected }, // מוצג רק אם מנותק
    { label: 'Registration', path: '/registration', show: !isConnected }, // מוצג רק אם מנותק
    { label: 'Dashboard', path: '/dashboard', show: isConnected }, // מוצג רק אם מחובר
  ];

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        backgroundColor: alpha('#ffffff', 0.95),
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${alpha('#000000', 0.08)}`,
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)',
        color: '#1a1a1a',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: '70px !important', px: 0 }}>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ 
              bgcolor: 'primary.main', 
              p: 0.8, 
              borderRadius: '10px', 
              display: 'flex',
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
            }}>
              <LogoIcon sx={{ color: 'white' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: -0.5 }}>
              TICKET<span style={{ color: '#1976d2' }}>FLOW</span>
            </Typography>
          </Box>

          <Box component="nav" sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {/* סינון הקישורים לפי מצב החיבור */}
            {navLinks.filter(link => link.show).map((link) => {
              const active = location.pathname === link.path;
              return (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  sx={{
                    px: 2.5,
                    py: 1,
                    borderRadius: '12px',
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? 'primary.main' : 'text.secondary',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    '&::after': active ? {
                      content: '""',
                      position: 'absolute',
                      bottom: 6,
                      left: '25%',
                      width: '50%',
                      height: '3px',
                      backgroundColor: 'primary.main',
                      borderRadius: '10px'
                    } : {},
                    '&:hover': {
                      backgroundColor: alpha('#1976d2', 0.05),
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  {link.label}
                </Button>
              );
            })}

            {/* כפתור התנתקות מוצג רק אם מחובר */}
            {isConnected && (
              <Button
                onClick={handleLogout}
                variant="contained"
                startIcon={<LogoutIcon />}
                sx={{
                  px: 2.5,
                  py: 1,
                  borderRadius: '12px',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  backgroundColor: '#d32f2f', // צבע אדום להתנתקות
                  marginLeft: 2,
                  '&:hover': {
                    backgroundColor: '#b71c1c',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Logout
              </Button>
            )}
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}