import { Grid, Paper, Typography } from "@mui/material";
import PublicIcon from "@mui/icons-material/Public";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PaidIcon from "@mui/icons-material/Paid";
import SyncIcon from "@mui/icons-material/Sync";

function Dashboard({ total }) {
  const fecha = new Date().toLocaleDateString("es-ES");

  const hora = new Date().toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const cards = [
    {
      titulo: "Divisas activas",
      valor: total,
      icono: <PaidIcon fontSize="large" />,
    },
    {
      titulo: "Mercado",
      valor: "En línea",
      icono: <PublicIcon fontSize="large" />,
    },
    {
      titulo: "Fecha",
      valor: fecha,
      icono: <AccessTimeIcon fontSize="large" />,
    },
    {
      titulo: "Hora",
      valor: hora,
      icono: <SyncIcon fontSize="large" />,
    },
  ];

  return (
    <Grid container spacing={3} mb={4}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card.titulo}>
          <Paper
            elevation={6}
            sx={{
              p: 3,
              background: "#1b1b1b",
              color: "white",
              borderRadius: 4,
              border: "1px solid #D4AF37",
              textAlign: "center",
            }}
          >
            {card.icono}

            <Typography
              mt={2}
              color="#D4AF37"
              fontWeight="bold"
            >
              {card.titulo}
            </Typography>

            <Typography variant="h6">
              {card.valor}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}

export default Dashboard;