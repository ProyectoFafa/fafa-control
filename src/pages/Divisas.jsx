import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  Box,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";

import Layout from "../components/Layout";
import EditCurrencyDialog from "../components/EditCurrencyDialog";
import { supabase } from "../services/supabase";

function Divisas() {
  const [tasas, setTasas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(null);

  useEffect(() => {
    cargarTasas();
  }, []);

  async function cargarTasas() {
    const { data, error } = await supabase
      .from("tasas")
      .select("*")
      .order("id");

    if (error) {
      console.error(error);
    } else {
      setTasas(data);
    }
  }

  function editar(item) {
    setSelectedCurrency(item);
    setOpen(true);
  }

  async function guardar(currency) {
    const { error } = await supabase
      .from("tasas")
      .update({
        tasa: currency.tasa,
        estado: currency.estado,
      })
      .eq("id", currency.id);

    if (error) {
      console.error(error);
      return;
    }

    setOpen(false);
    cargarTasas();
  }

  const colorEstado = (estado) => {
    if (estado === "sube") return "success";
    if (estado === "baja") return "error";
    return "default";
  };

  const tasasFiltradas = tasas.filter((item) =>
    item.moneda.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <Layout>
      <Container maxWidth="lg">

        <Typography variant="h4" fontWeight="bold" mb={3}>
          Administración de Divisas
        </Typography>

        <Box mb={3}>
          <TextField
            fullWidth
            label="Buscar divisa..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1 }} />,
            }}
          />
        </Box>

        <Paper elevation={5}>

          <Table>

            <TableHead>
              <TableRow>
                <TableCell><b>Moneda</b></TableCell>
                <TableCell><b>Tasa</b></TableCell>
                <TableCell><b>Estado</b></TableCell>
                <TableCell align="center"><b>Acción</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              {tasasFiltradas.map((item) => (

                <TableRow key={item.id}>

                  <TableCell>{item.moneda}</TableCell>

                  <TableCell>{item.tasa}</TableCell>

                  <TableCell>
                    <Chip
                      label={item.estado}
                      color={colorEstado(item.estado)}
                    />
                  </TableCell>

                  <TableCell align="center">

                    <IconButton
                      color="primary"
                      onClick={() => editar(item)}
                    >
                      <EditIcon />
                    </IconButton>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </Paper>

        <EditCurrencyDialog
          open={open}
          onClose={() => setOpen(false)}
          currency={selectedCurrency}
          onSave={guardar}
        />

      </Container>
    </Layout>
  );
}

export default Divisas;