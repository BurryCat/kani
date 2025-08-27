import React, { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Typography, 
  Box, 
  Chip, 
  IconButton,
  TextField,
  InputAdornment,
  Button,
  Menu,
  MenuItem
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import SendIcon from '@mui/icons-material/Send';
import SearchIcon from '@mui/icons-material/Search';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const rows = [
  {
    id: 1,
    rsbsa: '01-55-33-008-000096',
    farmer: 'Juan Martinez',
    location: 'Cebu City, Cebu',
    crop: 'Rice • 25 hectares',
    coverage: '₱ 50,000.00',
    dateSubmitted: '2025-01-20',
    logbook: 'Enter #',
    status: 'Received from IP',
    statusColor: 'warning'
  },
  {
    id: 2,
    rsbsa: '01-55-33-008-000097',
    farmer: 'Maria Santos',
    location: 'Bohol Province',
    crop: 'Rice • 25 hectares',
    coverage: '₱ 35,000.00',
    dateSubmitted: '2025-01-20',
    logbook: 'LOG-001',
    status: 'Approved Application',
    statusColor: 'success'
  },
  {
    id: 3,
    rsbsa: '01-55-33-008-000098',
    farmer: 'Nicole Raiv Hernandez',
    location: 'Negros Oriental',
    crop: 'Rice • 25 hectares',
    coverage: '₱ 20,000.00',
    dateSubmitted: '2025-01-20',
    logbook: 'Enter #',
    status: 'Received from IP',
    statusColor: 'warning'
  },
  {
    id: 4,
    rsbsa: '01-55-33-008-000099',
    farmer: 'Pedro Dela Cruz',
    location: 'Leyte Province',
    crop: 'Rice • 25 hectares',
    coverage: '₱ 10,000.00',
    dateSubmitted: '2025-01-20',
    logbook: 'LOG-002',
    status: 'Notified',
    statusColor: 'purple'
  },
  {
    id: 5,
    rsbsa: '01-55-33-008-000100',
    farmer: 'Ana Rodriguez',
    location: 'CDO City, Mis.Or',
    crop: 'Rice • 25 hectares',
    coverage: '₱ 70,000.00',
    dateSubmitted: '2025-01-20',
    logbook: 'Enter #',
    status: 'Notified',
    statusColor: 'purple'
  }
];

const statusColorMap = {
  'Received from IP': { 
    color: '#ff9800',
    backgroundColor: '#fff3e0'
  },
  'Approved Application': { 
    color: '#4caf50',
    backgroundColor: '#e8f5e8'
  },
  'Notified': { 
    color: '#9c27b0',
    backgroundColor: '#f3e5f5'
  }
};

export default function ApplicationLogbook() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [anchorEl, setAnchorEl] = useState(null);
  const [logbookValues, setLogbookValues] = useState({});
  
  const statusOptions = [
    'All Status',
    'Received from IP', 
    'Approved Application',
    'Notified'
  ];

  const handleStatusClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleStatusClose = () => {
    setAnchorEl(null);
  };

  const handleStatusSelect = (status) => {
    setSelectedStatus(status);
    setAnchorEl(null);
  };

  const handleLogbookChange = (id, value) => {
    setLogbookValues(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <Box sx={{ p: 3, backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header */}
      <Typography variant="h5" sx={{ 
        fontWeight: 800, 
        color: '#333',
        mb: 3
      }}>
        Application Logbook
      </Typography>

      {/* Search and Filter Bar */}
      <Box sx={{ 
        display: 'flex', 
        gap: 2, 
        mb: 3, 
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <TextField
          placeholder="Search Applications..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="small"
          sx={{ 
            minWidth: 250,
            backgroundColor: 'white',
            '& .MuiOutlinedInput-root': {
              borderRadius: '8px',
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#666', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />
        
        <Button
          variant="outlined"
          size="big"
          onClick={handleStatusClick}
          endIcon={<KeyboardArrowDownIcon />}
          sx={{ 
            borderRadius: '8px',
            textTransform: 'none',
            backgroundColor: 'white',
            color: '#666',
            borderColor: '#ddd',
            minWidth: 160,
            justifyContent: 'space-between',
            '&:hover': {
              backgroundColor: '#f5f5f5'
            }
          }}
        >
          {selectedStatus}
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleStatusClose}
          sx={{
            '& .MuiPaper-root': {
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              minWidth: 160
            }
          }}
        >
          {statusOptions.map((status) => (
            <MenuItem 
              key={status}
              onClick={() => handleStatusSelect(status)}
              selected={selectedStatus === status}
              sx={{
                fontSize: '0.875rem',
                '&.Mui-selected': {
                  backgroundColor: '#e3f2fd',
                  color: '#1976d2',
                  '&:hover': {
                    backgroundColor: '#e3f2fd',
                  }
                }
              }}
            >
              {status}
            </MenuItem>
          ))}
        </Menu>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ color: '#666' }}>
            Date Range
          </Typography>
          <TextField
            placeholder="MM/DD/YYYY"
            size="small"
            sx={{ 
              width: 200,
              backgroundColor: 'white',
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <CalendarTodayIcon sx={{ color: '#666', fontSize: 16 }} />
                </InputAdornment>
              ),
            }}
          />
          <Typography variant="body2" sx={{ color: '#666', fontSize: 12 }}>
            TO
          </Typography>
          <TextField
            placeholder="MM/DD/YYYY"
            size="small"
            sx={{ 
              width: 200,
              backgroundColor: 'white',
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <CalendarTodayIcon sx={{ color: '#666', fontSize: 16 }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Box>

      {/* Table */}
      <TableContainer sx={{ 
        background: 'white',
        borderRadius: '12px',
        border: 'none',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        overflow: 'hidden'
      }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                RSBSA
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                FARMER INFORMATION
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                COVERAGE
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                DATE SUBMITTED
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                LOGBOOK #
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                STATUS
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: '#666', 
                fontSize: '0.75rem', 
                py: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                border: 'none'
              }}>
                ACTIONS
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow 
                key={row.id} 
                sx={{ 
                  '&:hover': { backgroundColor: '#f8f9fa' },
                  borderBottom: index === rows.length - 1 ? 'none' : '1px solid #f0f0f0'
                }}
              >
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DescriptionIcon sx={{ color: '#999', fontSize: 20 }} />
                    <Typography variant="body2" sx={{ 
                      fontSize: '0.875rem',
                      color: '#333'
                    }}>
                      {row.rsbsa}
                    </Typography>
                  </Box>
                </TableCell>
                
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <PersonIcon sx={{ color: '#999', fontSize: 20 }} />
                    <Box>
                      <Typography variant="body2" sx={{ 
                        fontSize: '0.875rem',
                        fontWeight: 800,
                        color: '#333',
                        mb: 0.5
                      }}>
                        {row.farmer}
                      </Typography>
                      <Typography variant="caption" sx={{ 
                        color: '#666', 
                        fontSize: '0.75rem',
                        display: 'block'
                      }}>
                        {row.location}
                      </Typography>
                      <Typography variant="caption" sx={{ 
                        color: '#666', 
                        fontSize: '0.75rem'
                      }}>
                        {row.crop}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: '#333'
                  }}>
                    {row.coverage}
                  </Typography>
                </TableCell>
                
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.875rem',
                    color: '#333'
                  }}>
                    {row.dateSubmitted}
                  </Typography>
                </TableCell>
                
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  {row.logbook === 'Enter #' ? (
                    <TextField
                      placeholder="Enter #"
                      size="small"
                      value={logbookValues[row.id] || ''}
                      onChange={(e) => handleLogbookChange(row.id, e.target.value)}
                      sx={{ 
                        width: 80,
                        '& .MuiOutlinedInput-root': {
                          height: '32px',
                          fontSize: '0.75rem',
                          borderRadius: '6px',
                        },
                        '& input': {
                          padding: '8px 12px',
                          color: '#999'
                        }
                      }}
                    />
                  ) : (
                    <Typography variant="body2" sx={{ 
                      fontSize: '0.875rem',
                      color: '#333',
                      fontWeight: 800
                    }}>
                      {row.logbook}
                    </Typography>
                  )}
                </TableCell>
                
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  <Chip
                    label={row.status}
                    size="small"
                    icon={row.status === 'Received from IP' ? 
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#ff9800', ml: 1 }} /> : 
                      undefined
                    }
                    sx={{
                      borderRadius: '16px',
                      height: '30px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      backgroundColor: statusColorMap[row.status]?.backgroundColor,
                      color: statusColorMap[row.status]?.color,
                      border: 'none',
                      width: 150,
                      justifyContent: 'center',
                      '& .MuiChip-label': {
                        px: 1.5,
                      }
                    }}
                  />
                </TableCell>
                
                <TableCell sx={{ py: 2.5, border: 'none' }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}>
                      <VisibilityIcon sx={{ fontSize: 16, color: '#2196f3' }} />
                      <Typography variant="caption" sx={{ 
                        color: '#2196f3', 
                        fontSize: '0.75rem'
                      }}>
                        View
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}>
                      <EditIcon sx={{ fontSize: 16, color: '#ff9800' }} />
                      <Typography variant="caption" sx={{ 
                        color: '#ff9800', 
                        fontSize: '0.75rem'
                      }}>
                        Process
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}>
                      <SendIcon sx={{ fontSize: 16, color: '#9c27b0' }} />
                      <Typography variant="caption" sx={{ 
                        color: '#9c27b0', 
                        fontSize: '0.75rem'
                      }}>
                        SMS
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}