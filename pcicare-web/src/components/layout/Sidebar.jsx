import { Box, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import DescriptionIcon from '@mui/icons-material/Description';
import HelpIcon from '@mui/icons-material/Help';
import { useNavigate, useLocation } from 'react-router-dom';

const menu = [
  { key: 'overview', label: 'Overview', icon: <DashboardIcon />, path: '/overview' },
  { key: 'farmers', label: 'List of Farmers', icon: <PeopleIcon />, path: '/farmers' },
  { key: 'applications', label: 'Applications', icon: <DescriptionIcon />, path: '/applications' },
  { key: 'help', label: 'Help', icon: <HelpIcon />, path: '/help' },
];

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 240,
        height: '100vh',
        background: '#fff',
        borderRight: '1px solid #e0e0e0',
        position: 'fixed',
        top: 64,
        left: 0,
        zIndex: 1200,
        pt: 2,
        display: { xs: open ? 'block' : 'none', md: 'block' },
        transition: 'all 0.3s'
      }}
    >
      <List>
        {menu.map((item) => {
          const isActive = location.pathname === item.path; // check current route

          return (
            <ListItemButton
              key={item.key}
              selected={isActive}
              onClick={() => {
                navigate(item.path);
                if (onClose) onClose(); // close drawer on mobile
              }}
              sx={{
                mb: 1,
                borderRadius: 2,
                mx: 1,
                background: isActive ? '#e8f5e9' : 'transparent',
                color: isActive ? '#285430' : '#222',
                '&:hover': { background: '#e8f5e9' }
              }}
            >
              <ListItemIcon sx={{ color: isActive ? '#285430' : '#888' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}
