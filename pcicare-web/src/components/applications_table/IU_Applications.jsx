import React, { useState } from 'react';
import { Box } from '@mui/material';


import IU_StatsCards from '../overview/IU_StatsCards.jsx';
import IU_AppTable from './IU_AppTable.jsx';


const IU_Applications = () => {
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

        {/* Stats Cards */}
        <Box sx={{ width: '100%', mb: 4 }}>
          <IU_StatsCards />
        </Box>

        {/* SideActions + ApplicationsTable Layout */}
        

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
              <IU_AppTable />
            </Box>
          </Box>
        </Box>
    </>
  );
};

export default IU_Applications;