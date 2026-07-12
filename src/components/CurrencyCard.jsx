import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import RemoveIcon from "@mui/icons-material/Remove";

import currencyData from "../utils/currencyData";

function CurrencyCard({ item }) {
  const info = currencyData[item.moneda] || {
    nombre: item.moneda,
    bandera: "💱",
  };

  const tendencia = () => {
    switch (item.estado) {
      case "sube":
        return {
          texto: "Mercado al alza",
          icono: <TrendingUpIcon sx={{ color: "#00C853", fontSize: 34 }} />,
        };

      case "baja":
        return {
          texto: "Mercado a la baja",
          icono: <TrendingDownIcon sx={{ color: "#D50000", fontSize: 34 }} />,
        };

      default:
        return {
          texto: "Mercado estable",
          icono: <RemoveIcon sx={{ color: "#9E9E9E", fontSize: 34 }} />,
        };
    }
  };

  const estado = tendencia();

  return (
    <Card
      sx={{
        background: "#1b1b1b",
        color: "#fff",
        borderRadius: 4,
        border: "1px solid #2d2d2d",
        transition: ".25s",
        cursor: "pointer",

        "&:hover": {
          transform: "translateY(-5px)",
          borderColor: "#D4AF37",
          boxShadow: "0 0 18px rgba(212,175,55,.35)",
        },
      }}
    >
      <CardContent>

        <Typography
          variant="h3"
          align="center"
        >
          {info.bandera}
        </Typography>

        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          mt={1}
        >
          {item.moneda}
        </Typography>

        <Typography
          align="center"
          color="#BDBDBD"
          mb={3}
        >
          {info.nombre}
        </Typography>

        <Typography
          variant="h4"
          align="center"
          color="#D4AF37"
          fontWeight="bold"
        >
          {item.tasa} CUP
        </Typography>

        <Box
          mt={3}
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={1}
        >
          {estado.icono}

          <Typography>
            {estado.texto}
          </Typography>
        </Box>

      </CardContent>
    </Card>
  );
}

export default CurrencyCard;