import { Box, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import DescriptionIcon from '@mui/icons-material/Description';
import HelpIcon from '@mui/icons-material/Help';

const menu = [
  { key: 'overview', label: 'Overview', icon: <DashboardIcon /> },
  { key: 'farmers', label: 'List of Farmers', icon: <PeopleIcon /> },
  { key: 'applications', label: 'Applications', icon: <DescriptionIcon /> },
  { key: 'help', label: 'Help', icon: <HelpIcon /> },
];

export default function Sidebar({ selectedItem, onItemSelect, open, onClose }) {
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
        {menu.map((item) => (
          <ListItemButton
            key={item.key}
            selected={selectedItem === item.key}
            onClick={() => onItemSelect(item.key)}
            sx={{
              mb: 1,
              borderRadius: 2,
              mx: 1,
              background: selectedItem === item.key ? '#e8f5e9' : 'transparent',
              color: selectedItem === item.key ? '#285430' : '#222',
              '&:hover': { background: '#e8f5e9' }
            }}
          >
            <ListItemIcon sx={{ color: selectedItem === item.key ? '#285430' : '#888' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}