import React from 'react';
import { Box, Button } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PeopleIcon from '@mui/icons-material/People';

const SideActions = ({ onSelect, selected }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: 300 }}>
    <Button
      variant="contained"
      color="error"
      startIcon={
        <DescriptionIcon
          sx={{
            fontSize: '2.5rem !important',
            mr: 0.5
          }}
        />
      }
      sx={{
        height: 100,
        fontWeight: 700,
        fontSize: '1.15rem',
        borderRadius: 3,
        justifyContent: 'center',
        pl: 1,
        backgroundColor: '#e74c3c',
        color: '#fff',
        textTransform: 'none',
        boxShadow: '0 2px 8px 0 rgba(231,76,60,0.10)',
        border: 'none',
        '&:hover': {
          backgroundColor: '#c0392b',
        },
        '& .MuiButton-startIcon': {
          marginRight: '12px',
        }
      }}
      onClick={() => onSelect('applications')}
      fullWidth
    >
      Applications
    </Button>
    <Button
      variant="contained"
      color="primary"
      startIcon={
        <PeopleIcon
          sx={{
            fontSize: '2.5rem !important',
            mr: 0.5
          }}
        />
      }
      sx={{
        height: 100,
        fontWeight: 700,
        fontSize: '1.2rem',
        borderRadius: 3,
        justifyContent: 'center',
        pl: 2,
        backgroundColor: '#2979ff',
        color: '#fff',
        textTransform: 'none',
        boxShadow: '0 2px 8px 0 rgba(41,121,255,0.10)',
        border: 'none',
        '&:hover': {
          backgroundColor: '#1565c0',
        },
        '& .MuiButton-startIcon': {
          marginRight: '12px',
        }
      }}
      onClick={() => onSelect('farmers')}
      fullWidth
    >
      List of Farmer
    </Button>
  </Box>
);

export default SideActions;