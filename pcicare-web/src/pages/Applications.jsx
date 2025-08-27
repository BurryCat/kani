import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery, IconButton } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';

import Sidebar from "../components/layout/Sidebar.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from '../components/layout/Footer.jsx';

import ApplicationsContainer from '../components/applications_table/ApplicationsContainer.jsx';

export default function Dashboard() {
  const [selectedItem, setSelectedItem] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const SIDEBAR_WIDTH = 240;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#f5f6fa' }}>
      <Navbar>
        {!isMdUp && (
          <IconButton
            onClick={() => setSidebarOpen((prev) => !prev)}
            sx={{ mr: 2, color: '#fff', display: { md: 'none', xs: 'inline-flex' } }}
          >
            <MenuIcon />
          </IconButton>
        )}
      </Navbar>
      
      <Sidebar
        selectedItem={selectedItem}
        onItemSelect={setSelectedItem}
        open={isMdUp ? true : sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Box
        sx={{
          flexGrow: 1,
          ml: isMdUp ? `${SIDEBAR_WIDTH}px` : 0,
          mt: '64px',
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          flexDirection: 'column',
          background: '#f5f6fa',
          overflow: 'auto',
          width: `calc(100vw - ${isMdUp ? SIDEBAR_WIDTH : 0}px)`,
        }}
      >
        {/* Main content area - now using OverviewContainer for role-based rendering */}
        <Box
          sx={{
            width: '100%',
            px: { xs: 1, sm: 2, md: 3, lg: 4 }, // Responsive padding
            py: 2,
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
          }}
        >
        <ApplicationsContainer />
        </Box>

        {/* Footer */}
        <Box
          sx={{
            position: 'fixed',
            left: 0,
            bottom: 0,
            width: '100vw',
            zIndex: 1302
          }}
        >
          <Footer />
        </Box>
      </Box>
    </Box>
  );
}