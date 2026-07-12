import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { useEffect, useState } from "react";

function EditCurrencyDialog({
  open,
  onClose,
  currency,
  onSave,
}) {
  const [tasa, setTasa] = useState("");
  const [estado, setEstado] = useState("");

  useEffect(() => {
    if (currency) {
      setTasa(currency.tasa);
      setEstado(currency.estado);
    }
  }, [currency]);

  function guardar() {
    onSave({
      ...currency,
      tasa,
      estado,
    });
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Editar {currency?.moneda}
      </DialogTitle>

      <DialogContent>

        <TextField
          margin="normal"
          label="Tasa"
          fullWidth
          value={tasa}
          onChange={(e) => setTasa(e.target.value)}
        />

        <FormControl
          fullWidth
          margin="normal"
        >
          <InputLabel>Estado</InputLabel>

          <Select
            value={estado}
            label="Estado"
            onChange={(e) => setEstado(e.target.value)}
          >
            <MenuItem value="sube">Sube</MenuItem>
            <MenuItem value="baja">Baja</MenuItem>
            <MenuItem value="igual">Estable</MenuItem>
          </Select>

        </FormControl>

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancelar
        </Button>

        <Button
          variant="contained"
          onClick={guardar}
        >
          Guardar
        </Button>

      </DialogActions>

    </Dialog>
  );
}

export default EditCurrencyDialog;