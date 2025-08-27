import { Box, Typography } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import ScheduleIcon from '@mui/icons-material/Schedule';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SendIcon from '@mui/icons-material/Send';

const stats = [
  {
    title: 'Total Applications',
    value: '4578',
    icon: <DescriptionIcon sx={{ fontSize: 45, color: '#3973b7' }} />,
    iconBg: '#e8effa',
  },
  {
    title: 'Received from IP',
    value: '3456',
    icon: <ScheduleIcon sx={{ fontSize: 45, color: '#f4c542' }} />,
    iconBg: '#fff8e1',
  },
  {
    title: 'Approved',
    value: '245',
    icon: <ReceiptIcon sx={{ fontSize: 45, color: '#34b37c' }} />,
    iconBg: '#e6f6ee',
  },
  {
    title: 'SMS Sent/Notified',
    value: '98',
    icon: <SendIcon sx={{ fontSize: 35, color: '#9300B8' }} />,
    iconBg: '#d47beb54',
  },
];

const StatsCards = () => (
  <Box
    sx={{
      width: '100%',
      background: '#fff',
      borderRadius: 3,
      p: 4,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)',
      minHeight: 120,
      gap: 8,
    }}
  >
    {stats.map((stat, idx) => (
      <Box
        key={stat.title}
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 2.5,
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            background: stat.iconBg,
            borderRadius: 2,
            width: 64,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {stat.icon}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            sx={{
              color: '#888',
              fontWeight: 500,
              fontSize: 18,
              lineHeight: 1.2,
              mb: 0.5,
              whiteSpace: 'nowrap',
            }}
          >
            {stat.title}
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: 32,
              color: '#111',
              lineHeight: 1.1,
            }}
          >
            {stat.value}
          </Typography>
        </Box>
      </Box>
    ))}
  </Box>
);

export default StatsCards;