import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Box, Chip } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import VisibilityIcon from '@mui/icons-material/Visibility';

const rows = [
  {
    rsbsa: '01-55-33-006-000096',
    farmer: 'Juan Martinez',
    farm: 'Cebu City, Cebu\nRice • 50 Hectares',
    date: '2025 - 06 - 28',
    status: 'Pending Review',
  },
  {
    rsbsa: '01-55-33-006-000097',
    farmer: 'Maria Santos',
    farm: 'Bohol Province\nRice • 30 Hectares',
    date: '2025 - 02 - 18',
    status: 'Assigned to AFD',
  },
  {
    rsbsa: '01-55-33-006-000098',
    farmer: 'Nicole Raiv Hernandez',
    farm: 'Negros Oriental\nRice • 25 Hectares',
    date: '2025 - 04 - 05',
    status: 'Pending Review',
  },
  {
    rsbsa: '01-55-33-006-000099',
    farmer: 'Pedro Dela Cruz',
    farm: 'Leyte Province\nRice • 40 Hectares',
    date: '2025 - 07 - 28',
    status: 'Rejected',
  },
  {
    rsbsa: '01-55-33-006-000100',
    farmer: 'Ana Rodriguez',
    farm: 'CDO City, Mis.Or\nRice • 35 Hectares',
    date: '2025 - 02 - 30',
    status: 'Rejected',
  }
];

const statusColorMap = {
  'Pending Review': { sx: { background: '#fff3e0', color: '#ff9800', fontWeight: 600 } },
  'Assigned to AFD': { sx: { background: '#e8f5e9', color: '#388e3c', fontWeight: 600 } },
  'Rejected': { sx: { background: '#ffebee', color: '#d32f2f', fontWeight: 600 } }
};

export default function IU_ApplicationsTable() {
  return (
    <TableContainer sx={{ background: 'transparent' }}>
      <Box sx={{ p: 1, pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Latest Pending Applications
        </Typography>
        <Typography variant="body2" sx={{ color: '#888', mb: 1 }}>
          Review and Process Farmer Applications
        </Typography>
      </Box>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>RSBSA</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>FARMER DETAILS</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>FARM INFORMATION</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>SUBMISSION DATE</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>STATUS</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>ACTIONS</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, idx) => (
            <TableRow key={idx} hover>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <DescriptionIcon sx={{ color: '#888' }} />
                  <Typography variant="body2">{row.rsbsa}</Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PersonIcon sx={{ color: '#888' }} />
                  <Typography variant="body2">{row.farmer}</Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOnIcon sx={{ color: '#888' }} />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{row.farm.split('\n')[0]}</Typography>
                    <Typography variant="caption" sx={{ color: '#888' }}>{row.farm.split('\n')[1]}</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarMonthIcon sx={{ color: '#888' }} />
                  <Typography variant="body2">{row.date}</Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={row.status}
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    px: 2,
                    py: 0.5,
                    minWidth: '120px',        // Ensures minimum width
                    height: '32px',           // Fixed height for all chips
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...statusColorMap[row.status].sx
                  }}
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <VisibilityIcon sx={{ color: '#1976d2', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: '#1976d2', cursor: 'pointer' }}>
                    View
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}