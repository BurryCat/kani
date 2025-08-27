import React, { useState } from 'react';
import { Box, Typography, IconButton, useTheme, useMediaQuery, Paper } from '@mui/material';
import { Dashboard as DashboardIcon, Menu as MenuIcon } from '@mui/icons-material';

import IU_StatsCards from './IU_StatsCards.jsx';
import IU_OV_ApplicationsTable from './IU_OV_ApplicationsTable.jsx';
import SideActions from '../shared/SideActions.jsx';

const IUOverview = () => {
  const [selectedItem, setSelectedItem] = useState('applications'); 

  return (
    <>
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
                Welcome back, IU!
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
                {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  weekday: 'long'
                })} | {new Date().toLocaleTimeString('en-US', { 
                  hour: 'numeric', 
                  minute: '2-digit',
                  hour12: true 
                })}
              </Typography>
            </Paper>
          </Box>
        </Box>

        {/* Stats Cards */}
        <Box sx={{ width: '100%', mb: 4 }}>
          <IU_StatsCards />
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
              <IU_OV_ApplicationsTable />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default IUOverview;