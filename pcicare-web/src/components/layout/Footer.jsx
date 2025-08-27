import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{
      width: '100%',
      background: '#285430',
      color: '#fff',
      py: 1,
      px: 3,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '0.95rem'
    }}>
      <Typography variant="body2">
        2025 © AgriPro Solutions ver. 1.0
      </Typography>
      <Typography variant="body2">
        Choose Language: <Box component="span" sx={{ background: '#fff', color: '#285430', px: 1, borderRadius: 1, ml: 1 }}>English</Box>
      </Typography>
    </Box>
  );
}