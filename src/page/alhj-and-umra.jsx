import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';
import {ThemeSwitcher} from '@toolpad/core/DashboardLayout';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import {
  Account,
  AccountPreview,
  AccountPopoverFooter,
  SignOutButton,
} from '@toolpad/core/Account';
// استيراد أدوات RTL
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';
import IconButton from '@mui/material/IconButton';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import Tooltip from '@mui/material/Tooltip';
import GroupsIcon from '@mui/icons-material/Groups'; // للمعتمرين
import CardTravelIcon from '@mui/icons-material/CardTravel'; // للباقات
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Dashboard from './Dashboard';
import Pilgrims from './Pilgrims';
import Packages from './Packages';
import Schedule from './Schedule';

// 1. ترجمة القائمة الجانبية
const NAVIGATION = [
  {
    kind: 'header',
    title: 'القائمة الرئيسية',
  },
  {
    segment: 'dashboard',
    title: 'لوحة التحكم',
    icon: <DashboardIcon />,
    // Use Link component for navigation
    
  },
  {
    segment: 'pilgrims',
    title: 'إدارة المعتمرين',
    icon: <GroupsIcon />,
    
  },
  {
    segment: 'packages',
    title: 'باقات العمرة',
    icon: <CardTravelIcon />,

  },
  {
    segment: 'schedule',
    title: 'الجدول الزمني',
    icon: <CalendarMonthIcon />,
    
  },
];






const demoTheme = createTheme({
  direction: 'rtl',
  cssVariables: {
    colorSchemeSelector: 'data-toolpad-color-scheme',
  },
  colorSchemes: { light: true, dark: true },
  components: {
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          marginRight: '8px',
          marginLeft: '8px',
          transition: 'all 0.3s ease', // إضافة نعومة في الانتقال
          
          // 1. عند مرور الماوس (Hover)
          '&:hover': {
            backgroundColor: '#f0fdf4 !important', // أخضر فاتح جداً
            '& .MuiListItemIcon-root': { color: '#16a34a' }, // الأيقونة
            '& .MuiListItemText-primary': { color: '#16a34a', fontWeight: 'bold' }, // النص
          },
           
          // 2. عند اختيار العنصر (Active/Selected)
          '&.Mui-selected': {
            backgroundColor: '#dcfce7 !important', // أخضر فاتح
            '& .MuiListItemIcon-root': { color: '#15803d' }, // الأيقونة بلون أخضر أغمق
            '& .MuiListItemText-primary': { color: '#15803d', fontWeight: 'bold' }, // النص بلون أخضر أغمق
            
            // عند الوقوف على العنصر المختار
            '&:hover': {
              backgroundColor: '#dcfce7 !important',
            },
          },
        },
      },
    },
  },
});

// 3. إنشاء كاش الـ RTL (ضروري لقلب المسافات والاتجاهات في CSS)
const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

function CustomToolbarActions() {
  return (
    <Stack direction="row" alignItems="center" spacing={0.5}>
      <Tooltip title="حجز جديد">
        <IconButton color="inherit" 
        sx={{ color: 'primary.main' }}
        onClick={() => console.log("فتح صفحة الحجز")}>
          <AddCircleIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="الإشعارات">
        <IconButton  
        sx={{ color: 'text.secondary' }}
        onClick={() => console.log("فتح الإشعارات")}>
          <NotificationsIcon />
        </IconButton>
      </Tooltip>

      <ThemeSwitcher />
      
    </Stack>
  );
}



function AccountSidebarPreview(props) {
  const { handleClick, open, mini } = props;
  return (
    <Stack direction="column" p={0}>
      <Divider />
      <AccountPreview
        variant={mini ? 'condensed' : 'expanded'}
        handleClick={handleClick}
        open={open}
      />
    </Stack>
  );
}

const accounts = [
  {
    id: 1,
    name: 'براء كاشف',
    email: 'baraa@outlook.com',
    image: 'https://avatars.githubusercontent.com/u/19550456',
  },
];

function SidebarFooterAccountPopover() {
  return (
    <Stack direction="column">
      <Typography variant="body2" mx={2} mt={1} textAlign="right">
        الحسابات
      </Typography>
      <MenuList>
        {accounts.map((account) => (
          <MenuItem key={account.id} sx={{ columnGap: 2 }}>
            <ListItemIcon>
              <Avatar sx={{ width: 32, height: 32 }} src={account.image}>{account.name[0]}</Avatar>
            </ListItemIcon>
            <ListItemText
              sx={{ textAlign: 'right' }}
              primary={account.name}
              secondary={account.email}
            />
          </MenuItem>
        ))}
      </MenuList>
      <Divider />
      <AccountPopoverFooter>
        <SignOutButton />
      </AccountPopoverFooter>
    </Stack>
  );
}

function SidebarFooterAccount({ mini }) {
  const PreviewComponent = React.useMemo(() => {
    return function Component(props) {
      return <AccountSidebarPreview {...props} mini={mini} />;
    };
  }, [mini]);

  return (
    <Account
      slots={{
        preview: PreviewComponent,
        popoverContent: SidebarFooterAccountPopover,
      }}
      slotProps={{
        popover: {
          // تعديل تموضع القائمة لتناسب جهة اليمين في الـ RTL
          transformOrigin: { horizontal: 'right', vertical: 'bottom' },
          anchorOrigin: { horizontal: 'left', vertical: 'bottom' },
          slotProps: {
            paper: {
              elevation: 3,
              sx: {
                mt: 1,
                // تعديل شكل السهم الصغير ليكون في الجهة المقابلة
                '&::before': {
                  content: '""',
                  display: 'block',
                  position: 'absolute',
                  bottom: 10,
                  right: 0, // بدلاً من left
                  width: 10,
                  height: 10,
                  bgcolor: 'background.paper',
                  transform: 'translate(50%, -50%) rotate(45deg)',
                },
              },
            },
          },
        },
      }}
    />
  );
}


// ... (the rest of the imports)


// ... (rest of the file is the same until the App component)

export default function Alhj() {
const location = useLocation();
  const navigate = useNavigate(); // هوك التنقل
  const authentication = React.useMemo(() => ({
    signIn: () => {
      // منطق تسجيل الدخول هنا
    },
    signOut: () => {
      // منطق تسجيل الخروج هنا
      console.log("Sign out triggered");
    },
  }), []);

  const router = React.useMemo(() => ({
    pathname: location.pathname,
    searchParams: new URLSearchParams(location.search),
    navigate: (path) => navigate(path), // هذه الوظيفة هي المسؤولة عن التغيير عند الضغط
  }), [location, navigate]);

  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={demoTheme}>
        <div dir="rtl"> {/* التأكد من تغليف التطبيق بـ dir="rtl" */}
          <AppProvider
            navigation={NAVIGATION}
            router={router}
            theme={demoTheme}
            authentication={authentication}
            session={{ user: accounts[0] }}
          >
          <DashboardLayout
              slots={{
                toolbarActions: CustomToolbarActions,
                sidebarFooter: SidebarFooterAccount,
                appTitle: () => null,
              }}
            >
              <Box sx={{ p: 4 }}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/pilgrims" element={<Pilgrims />} />
                  <Route path="/packages" element={<Packages />} />
                  <Route path="/schedule" element={<Schedule />} />
                  {/* توجيه الصفحة الرئيسية إلى لوحة التحكم */}
                  <Route path="/" element={<Dashboard />} /> 
                </Routes>
              </Box>
            </DashboardLayout>
          </AppProvider>
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}



