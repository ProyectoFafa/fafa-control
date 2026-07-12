import { Container, Grid } from "@mui/material";
import { useEffect, useState } from "react";

import { supabase } from "../services/supabase";

import Dashboard from "../components/Dashboard";
import CurrencyCard from "../components/CurrencyCard";
import Layout from "../components/Layout";

function DashboardPage() {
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
    <Layout>
      <Container maxWidth="xl">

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
    </Layout>
  );
}

export default DashboardPage;