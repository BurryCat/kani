import React, { useState } from 'react';
import { Box, Typography, IconButton, useTheme, useMediaQuery, Paper } from '@mui/material';
import { Dashboard as DashboardIcon, Menu as MenuIcon } from '@mui/icons-material';

import Sidebar from "../components/layout/Sidebar.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import StatsCards from '../components/overview/StatsCards.jsx';
import OverviewContainer from '../components/overview/OverviewContainer.jsx';
import Footer from '../components/layout/Footer.jsx';
import SideActions from '../components/shared/SideActions.jsx';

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
          width: `calc(100vw - ${isMdUp ? SIDEBAR_WIDTH : 0}px)`, // Ensure full width utilization
        }}
      >

        {/* Main content wrapper with full width */}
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
          {/* Header */}
          <Box sx={{
            width: '100%',
            mb: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}>
            <Typography variant="h5" sx={{ fontWeight: 900, color: '#222' }}>
              <DashboardIcon sx={{ color: '#388e3c', background: '#e8f5e9', borderRadius: 1, fontSize: 32, mr: 1, mb: -1 }} />
              Overview
            </Typography>

            {/* Welcome and Date Cards */}
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: { xs: 'column', lg: 'row' },
                gap: 2,
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  minHeight: 56,
                  display: 'flex',
                  alignItems: 'center',
                  p: 2,
                  borderRadius: 2,
                  flex: { lg: '1 1 60%' },
                  width: '100%',
                  boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)',
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: 16, md: 18, lg: 20 },
                    fontWeight: 500,
                    color: '#285430',
                    fontFamily: 'Poppins, "Helvetica Neue", Arial, sans-serif',
                    letterSpacing: 0.5,
                  }}
                >
                  Welcome back, User1!
                </Typography>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  minHeight: 56,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: { xs: 'flex-start', lg: 'center' },
                  p: 2,
                  borderRadius: 2,
                  flex: { lg: '1 1 40%' },
                  width: '100%',
                  boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)',

                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: '#000000ff',
                    fontWeight: 400,
                    fontSize: { xs: 14, md: 16, lg: 18 },
                  }}
                >
                  August 25, 2025 | Monday | 2:00 PM
                </Typography>
              </Paper>
            </Box>
          </Box>

          {/* Stats Cards */}
          <Box sx={{ width: '100%', mb: 4 }}>
            <StatsCards />
          </Box>

          {/* SideActions + ApplicationsTable Layout */}
          <Box
            sx={{
              width: '100%',
              mb: 8,
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              gap: { xs: 3, lg: 4 },
              flex: 1,
            }}
          >
            {/* SideActions - Hidden on mobile, shown on large screens */}
            <Box
              sx={{
                display: { xs: 'none', lg: 'block' },
                width: { lg: '240px', xl: '280px' },
                flexShrink: 0,
              }}
            >
              <SideActions selected={selectedItem} onSelect={setSelectedItem} />
            </Box>

            {/* Applications Table - Takes remaining space */}
            <Box
              sx={{
                flex: 1,
                borderRadius: 3,
                overflow: 'hidden',
                background: '#fff',
                boxShadow: '0 4px 24px 0 rgba(0,0,0,0.06)',
                minHeight: 420,
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                minWidth: 0, // Prevents flex item from overflowing
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  p: { xs: 1.5, sm: 2, md: 3 },
                  background: '#fff',
                  overflow: 'auto', // Handle horizontal overflow on small screens
                }}
              >
                <OverviewContainer />
              </Box>
            </Box>
          </Box>
          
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