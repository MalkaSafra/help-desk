
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Stack, 
  Card, 
  CardActionArea, 
  alpha 
} from '@mui/material';
import { 
  ConfirmationNumberOutlined as TicketIcon, 
  Speed as DashboardIcon, 
  LockOutlined as LoginIcon, 
  
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  const menuActions = [
    { 
      title: 'New Ticket', 
      subtitle: 'Need help? Open a new support request', 
      icon: <TicketIcon fontSize="large" />, 
      path: '/new-ticket',
      color: '#007FFF' 
    },
    { 
      title: 'Dashboard', 
      subtitle: 'View your activity and ticket status', 
      icon: <DashboardIcon fontSize="large" />, 
      path: '/dashboard',
      color: '#00D1B2' 
    },
    { 
      title: 'Login', 
      subtitle: 'Access your account and saved data', 
      icon: <LoginIcon fontSize="large" />, 
      path: '/login',
      color: '#7C4DFF' 
    }
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, #f0f7ff 0%, #ffffff 100%)' 
    }}>
      <Container maxWidth="md">
        
        {/* Hero Section */}
        <Stack spacing={2} alignItems="center" textAlign="center" sx={{ mb: 8 }}>
          <Typography 
            variant="overline" 
            sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: 2 }}
          >
           
          </Typography>
          <Typography 
            variant="h2" 
            sx={{ fontWeight: 800, color: '#1A2027', lineHeight: 1.1 }}
          >
            Streamline Your <br />
            <span style={{ color: '#007FFF' }}>Helpdesk Experience</span>
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 500, fontSize: '1.1rem' }}>
            A fast, intuitive, and powerful way to manage your support tickets and stay productive.
          </Typography>
        </Stack>

        {/* Action Cards Container (Flexbox instead of Grid) */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          spacing={3} 
          justifyContent="center"
        >
          {menuActions.map((action, index) => (
            <Card 
              key={index}
              elevation={0}
              sx={{ 
                flex: 1,
                borderRadius: 4, 
                border: '1px solid',
                borderColor: alpha('#E0E3E7', 0.6),
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': { 
                  transform: 'translateY(-8px)',
                  boxShadow: `0 12px 24px ${alpha(action.color, 0.15)}`,
                  borderColor: action.color
                } 
              }}
            >
              <CardActionArea 
                onClick={() => navigate(action.path)} 
                sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
              >
                <Box sx={{ 
                  p: 1.5, 
                  borderRadius: 3, 
                  display: 'flex', 
                  bgcolor: alpha(action.color, 0.1), 
                  color: action.color,
                  mb: 3
                }}>
                  {action.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {action.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {action.subtitle}
                </Typography>
              </CardActionArea>
            </Card>
          ))}
        </Stack>

        {/* Bottom Footer CTA */}
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            New here? <Button onClick={() => navigate('/registration')} sx={{ fontWeight: 700, textTransform: 'none' }}>Create an account</Button>
          </Typography>
        </Box>

      </Container>
    </Box>
  );
}