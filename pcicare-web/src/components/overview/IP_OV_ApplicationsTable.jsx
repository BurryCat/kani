import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Box, Chip } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import VisibilityIcon from '@mui/icons-material/Visibility';

const rows = [
  {
    rsbsa: '01-55-33-006-000097',
    farmer: 'Juan Martinez',
    farm: 'Cebu City, Cebu\nRice • 25 Hectares',
    coverage: 'CIC-2025-002\nPPS-2025-001',
    date: 'OR-2025-001\nP30000 2025-07-1',
    status: 'Received from ID',
  },
  {
    rsbsa: '01-55-33-006-000098',
    farmer: 'Maria Santos',
    farm: 'Bohol Province\nRice • 25 Hectares',
    coverage: 'CIC-2025-003\nPPS-2025-002',
    date: 'No OR Issued',
    status: 'Assigned to AFD',
  },
  {
    rsbsa: '01-55-33-006-000099',
    farmer: 'Nicole Raiv Hernandez',
    farm: 'Negros Oriental\nRice • 25 Hectares',
    coverage: 'CIC-2025-004\nPPS-2025-004',
    date: 'OR-2025-001\nP30000 2025-07-2',
    status: 'Received from ID',
  },
  {
    rsbsa: '01-55-33-006-000096',
    farmer: 'Pedro Dela Cruz',
    farm: 'Leyte Province\nRice • 25 Hectares',
    coverage: 'CIC-2025-005\nPPS-2025-004',
    date: 'Pedro Dela Cruz\nP30000 2025-07-2',
    status: 'Forwarded to IP',
  },
  {
    rsbsa: '01-55-33-006-000100',
    farmer: 'Ana Rodriguez',
    farm: 'CDO City, Mis.Or\nRice • 25 Hectares',
    coverage: 'CIC-2025-006\nPPS-2025-006',
    date: 'Ana Rodriguez\nP30000 2025-07-1',
    status: 'Forwarded to IP',
  }
];

const statusColorMap = {
  'Received from ID': { sx: { background: '#fff3e0', color: '#ff9800', fontWeight: 600 } },
  'Assigned to AFD': { sx: { background: '#e8f5e9', color: '#388e3c', fontWeight: 600 } },
  'Forwarded to IP': { sx: { background: '#f3e5f5', color: '#7b1fa2', fontWeight: 600 } }
};

export default function ApplicationsTable() {
  return (
    <TableContainer sx={{ background: 'transparent' }}>
      <Box sx={{ p: 1, pb: 1}}>  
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
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>FARMER INFORMATION</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>COVERAGE</TableCell>
            <TableCell sx={{ fontWeight: 700, background: '#fafafa' }}>DATE SUBMITTED</TableCell>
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
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.farmer}</Typography>
                    <Typography variant="caption" sx={{ color: '#888' }}>{row.farm.split('\n')[0]}</Typography>
                    <br />
                    <Typography variant="caption" sx={{ color: '#888' }}>{row.farm.split('\n')[1]}</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.coverage.split('\n')[0]}</Typography>
                  <Typography variant="caption" sx={{ color: '#888' }}>{row.coverage.split('\n')[1]}</Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <CalendarMonthIcon sx={{ color: '#888', mt: 0.5 }} />
                  <Box>
                    {row.date === 'No OR Issued' ? (
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {row.date}
                      </Typography>
                    ) : (
                      row.date.split('\n').map((line, i) => {
                        if (i === 0) {
                          // First line (OR number or name)
                          return (
                            <Typography key={i} variant="body2" sx={{ fontWeight: 600, display: 'block' }}>
                              {line}
                            </Typography>
                          );
                        } else {
                          // Second line contains amount and date, split them
                          const parts = line.split(' ');
                          const amount = parts[0]; // P300
                          const date = parts[1]; // 002025-07-1
                          return (
                            <Box key={i}>
                              <Typography variant="caption" sx={{ color: '#888', display: 'block' }}>
                                {amount}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#888', display: 'block' }}>
                                {date}
                              </Typography>
                            </Box>
                          );
                        }
                      })
                    )}
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={row.status}
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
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