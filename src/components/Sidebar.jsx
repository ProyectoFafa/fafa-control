import { NavLink } from "react-router-dom";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import PaidIcon from "@mui/icons-material/Paid";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import ImageIcon from "@mui/icons-material/Image";
import SettingsIcon from "@mui/icons-material/Settings";

import theme from "../theme";

const drawerWidth = 260;

const menu = [
  {
    texto: "Dashboard",
    ruta: "/",
    icono: <DashboardIcon />,
  },
  {
    texto: "Divisas",
    ruta: "/divisas",
    icono: <CurrencyExchangeIcon />,
  },
  {
    texto: "Operaciones",
    ruta: "/operaciones",
    icono: <PaidIcon />,
  },
  {
    texto: "Clientes",
    ruta: "/clientes",
    icono: <PeopleIcon />,
  },
  {
    texto: "Reportes",
    ruta: "/reportes",
    icono: <BarChartIcon />,
  },
  {
    texto: "Carteles",
    ruta: "/carteles",
    icono: <ImageIcon />,
  },
  {
    texto: "Configuración",
    ruta: "/configuracion",
    icono: <SettingsIcon />,
  },
];

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          background: theme.colors.surface,
          color: theme.colors.text,
          borderRight: `1px solid ${theme.colors.border}`,
        },
      }}
    >
      <Toolbar />

      <Box sx={{ p: 3 }}>
        <Typography
          variant="h5"
          fontWeight="bold"
          color={theme.colors.primary}
        >
          FAFA
        </Typography>

        <Typography color={theme.colors.secondary}>
          Control
        </Typography>
      </Box>

      <List>
        {menu.map((item) => (
          <ListItemButton
            key={item.texto}
            component={NavLink}
            to={item.ruta}
            sx={{
              mx: 1,
              mb: 1,
              borderRadius: 2,
              color: theme.colors.text,

              "&.active": {
                background: theme.colors.primary,
                color: "#000",
              },

              "&.active .MuiListItemIcon-root": {
                color: "#000",
              },

              "&:hover": {
                background: theme.colors.card,
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: theme.colors.primary,
              }}
            >
              {item.icono}
            </ListItemIcon>

            <ListItemText primary={item.texto} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;