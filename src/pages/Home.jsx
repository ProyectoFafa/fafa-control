import { useEffect, useState } from "react";
import { Box, Container, Grid } from "@mui/material";

import { supabase } from "../services/supabase";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Dashboard from "../components/Dashboard";
import CurrencyCard from "../components/CurrencyCard";

import theme from "../theme";

const drawerWidth = 260;

function Home() {
  const [tasas, setTasas] = useState([]);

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

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: theme.colors.background,
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
        }}
      >
        <Header />

        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Dashboard total={tasas.length} />

          <Grid container spacing={3}>
            {tasas.map((item) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                lg={3}
                key={item.id}
              >
                <CurrencyCard item={item} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;