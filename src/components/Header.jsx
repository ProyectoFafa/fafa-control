import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
} from "@mui/material";

import PublicIcon from "@mui/icons-material/Public";

function Header() {
  const fecha = new Date().toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const hora = new Date().toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <AppBar
      position="static"
      sx={{
        background: "#181818",
        borderBottom: "2px solid #d4af37",
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          py: 1,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              color: "#d4af37",
              fontWeight: "bold",
            }}
          >
            FAFA GLOBAL TRANSFER
          </Typography>

          <Typography
            sx={{
              color: "white",
            }}
          >
            Control de Divisas
          </Typography>
        </Box>

        <Box
          sx={{
            textAlign: "right",
          }}
        >
          <Chip
            icon={<PublicIcon />}
            label="Mercado actualizado"
            color="success"
            sx={{ mb: 1 }}
          />

          <Typography color="white">
            {fecha}
          </Typography>

          <Typography color="white">
            {hora}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;