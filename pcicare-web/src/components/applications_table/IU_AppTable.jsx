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
  Checkbox,
  TextField,
  Select,
  MenuItem,
  FormControl,
  Button
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';

const rows = [
  {
    id: 1,
    rsbsa: '01-55-33-008-000096',
    farmer: 'Juan Martinez',
    location: 'Cebu City, Cebu',
    crop: 'Rice • 25 Hectares',
    date: '2025 - 06 - 28',
    status: 'Pending Review',
  },
  {
    id: 2,
    rsbsa: '01-55-33-008-000097',
    farmer: 'Maria Santos',
    location: 'Bohol Province',
    crop: 'Rice • 25 Hectares',
    date: '2025 - 02 - 18',
    status: 'Assigned to AFD',
  },
  {
    id: 3,
    rsbsa: '01-55-33-008-000098',
    farmer: 'Nicole Raiv Hernandez',
    location: 'Negros Oriental',
    crop: 'Rice • 25 Hectares',
    date: '2025 - 04 - 05',
    status: 'Pending Review',
  },
  {
    id: 4,
    rsbsa: '01-55-33-008-000099',
    farmer: 'Pedro Dela Cruz',
    location: 'Leyte Province',
    crop: 'Rice • 25 Hectares',
    date: '2025 - 02 - 28',
    status: 'Rejected',
  },
  {
    id: 5,
    rsbsa: '01-55-33-008-000100',
    farmer: 'Ana Rodriguez',
    location: 'CDO City, Mis.Or',
    crop: 'Rice • 50 Hectares',
    date: '2025 - 02 - 30',
    status: 'Rejected',
  },
  {
    id: 6,
    rsbsa: '01-55-33-008-000101',
    farmer: 'Ana Rodriguez',
    location: 'CDO City, Mis.Or',
    crop: 'Rice • 25 Hectares',
    date: '2025 - 02 - 30',
    status: 'Rejected',
  },
  {
    id: 7,
    rsbsa: '01-55-33-008-000102',
    farmer: 'Ana Rodriguez',
    location: 'CDO City, Mis.Or',
    crop: 'Rice • 25 Hectares',
    date: '2025 - 02 - 30',
    status: 'Rejected',
  }
];

const statusColorMap = {
  'Pending Review': { 
    sx: { 
      background: '#fff8e1', 
      color: '#f57c00', 
      fontWeight: 600,
      border: 'none'
    } 
  },
  'Assigned to AFD': { 
    sx: { 
      background: '#e8f5e9', 
      color: '#2e7d32', 
      fontWeight: 600,
      border: 'none'
    } 
  },
  'Rejected': { 
    sx: { 
      background: '#ffebee', 
      color: '#c62828', 
      fontWeight: 600,
      border: 'none'
    } 
  }
};

export default function ApplicationsTable() {
  const [selectedRows, setSelectedRows] = useState([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchAddress, setSearchAddress] = useState('');
  const [province, setProvince] = useState('All Provinces');
  const [municipality, setMunicipality] = useState('All Municipalities');

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedRows(rows.map(row => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const isAllSelected = selectedRows.length === rows.length;
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < rows.length;

  const clearFilters = () => {
    setDateFrom('');
    setDateTo('');
    setSearchAddress('');
    setProvince('All Provinces');
    setMunicipality('All Municipalities');
  };

  return (
    <Box sx={{ p: 2, background: '#fafafa', minHeight: '100vh' }}>
      {/* Filter Section */}
      <Box sx={{ 
        background: 'white', 
        p: 2, 
        borderRadius: 1, 
        mb: 2,
        border: '1px solid #e0e0e0'
      }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography variant="body2" sx={{ fontWeight: 600, minWidth: 80 }}>
            Date Range:
          </Typography>
          <TextField
            type="date"
            size="small"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            sx={{ minWidth: 150 }}
            InputLabelProps={{ shrink: true }}
          />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            To:
          </Typography>
          <TextField
            type="date"
            size="small"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            sx={{ minWidth: 150 }}
            InputLabelProps={{ shrink: true }}
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography variant="body2" sx={{ fontWeight: 600, minWidth: 100 }}>
            Search Address:
          </Typography>
          <TextField
            size="small"
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            sx={{ minWidth: 200 }}
          />
          
          <Typography variant="body2" sx={{ fontWeight: 600, ml: 2 }}>
            Province:
          </Typography>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <Select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
            >
              <MenuItem value="All Provinces">All Provinces</MenuItem>
              <MenuItem value="Cebu">Cebu</MenuItem>
              <MenuItem value="Bohol">Bohol</MenuItem>
              <MenuItem value="Negros Oriental">Negros Oriental</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Municipality:
          </Typography>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <Select
              value={municipality}
              onChange={(e) => setMunicipality(e.target.value)}
            >
              <MenuItem value="All Municipalities">All Municipalities</MenuItem>
              <MenuItem value="Cebu City">Cebu City</MenuItem>
              <MenuItem value="CDO City">CDO City</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="outlined"
            size="small"
            onClick={clearFilters}
            sx={{ 
              ml: 'auto',
              color: '#666',
              borderColor: '#ddd',
              '&:hover': {
                borderColor: '#ccc',
                background: '#f5f5f5'
              }
            }}
          >
            Clear Filters
          </Button>
        </Box>
      </Box>

      {/* Table */}
      <TableContainer sx={{ 
        background: 'white',
        borderRadius: 1,
        border: '1px solid #e0e0e0'
      }}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: '#f8f9fa' }}>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={handleSelectAll}
                  size="small"
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                RSBSA
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                FARMER DETAILS
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                FARM INFORMATION
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                SUBMISSION DATE
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                STATUS
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#666', fontSize: '0.75rem', py: 2 }}>
                ACTIONS
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow 
                key={row.id} 
                hover
                sx={{ 
                  '&:hover': { background: '#f8f9fa' },
                  borderBottom: '1px solid #f0f0f0'
                }}
              >
                <TableCell sx={{ py: 2 }}>
                  <Checkbox
                    checked={selectedRows.includes(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                    size="small"
                  />
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                    {row.rsbsa}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                    {row.farmer}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                      {row.location}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem' }}>
                      {row.crop}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                    {row.date}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={{
                      fontSize: '0.85rem',
                      height: '30px',
                      width: '150px',
                      borderRadius: 3,
                      alignItems: 'justify-center',
                      ...statusColorMap[row.status].sx
                    }}
                  />
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 0.5,
                      cursor: 'pointer',
                      '&:hover': { color: '#1565c0' }
                    }}>
                      <VisibilityIcon sx={{ color: '#1976d2', fontSize: 18 }} />
                      <Typography variant="body2" sx={{ color: '#1976d2', fontSize: '0.85rem' }}>
                        View
                      </Typography>
                    </Box>
                    <DeleteIcon sx={{ 
                      color: '#d32f2f', 
                      fontSize: 18, 
                      cursor: 'pointer',
                      '&:hover': { color: '#b71c1c' }
                    }} />
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Forward to IP Button */}
      {selectedRows.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Button
            variant="contained"
            sx={{
              background: '#4caf50',
              color: 'white',
              fontWeight: 600,
              px: 3,
              py: 1,
              borderRadius: 2,
              '&:hover': {
                background: '#388e3c'
              }
            }}
          >
            Forward to IP ({selectedRows.length})
          </Button>
        </Box>
      )}
    </Box>
  );
}