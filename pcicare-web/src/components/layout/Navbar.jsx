import { Box, AppBar, Toolbar, Typography, IconButton, Avatar, Badge } from '@mui/material';
import {
  Notifications as NotificationsIcon, BarChart as BarChartIcon, GetApp as GetAppIcon,
  Style,
} from '@mui/icons-material';

import PCICWhite from '../../assets/PCICWhite.png';

// Navbar Component
const Navbar = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: '#285430',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', ml: -1, flexGrow: 1 }}>
          <Box
            component="img"
            src={PCICWhite}
            alt="PCIC Logo"
            sx={{ height: 70, width: 70, mr: 1 }}
          />
          <Typography
            variant="body3"
            component="span"
            sx={{
              fontWeight: 900,
              ml: 1,
              color: '#fff',
              fontFamily: 'Poppins, "Helvetica Neue", Arial, sans-serif'
            }}
          >
            Philippine Crop Insurance Corporation |
          </Typography>
          <Typography
            variant='body2'
            component="span"
            sx={{
              fontWeight: 100,
              ml: 1,
              color: '#cececeff',
              fontStyle: 'italic',
              fontFamily: 'Poppins, "Helvetica Neue", Arial, sans-serif'
            }}
          >
            Kasangga ng Magsasaka
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton color="inherit">
            <Badge badgeContent={4} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <IconButton color="inherit">
            <BarChartIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">Admin | IU </Typography>
            <Avatar  sx={{ width: 42, height: 42, backgroundColor: '#838383ff', opacitzy: 0.5 }} variant= "rounded">
              A
            </Avatar>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;