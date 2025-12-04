import { Select, MenuItem } from "@mui/material";

const DateDropdown = ({ fechas, value, onChange }) => {
  return (
    <Select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      displayEmpty
      size="small"
      fullWidth
      sx={{ backgroundColor: "white", borderRadius: 2 }}
      disabled={!fechas.length}
    >
      <MenuItem value="" disabled>
        {fechas.length === 0 ? "No hay fechas disponibles" : "Selecciona una fecha"}
      </MenuItem>
      {fechas.map((fecha, index) => (
        <MenuItem key={index} value={fecha}>
          {fecha}
        </MenuItem>
      ))}
    </Select>
  );
};

export default DateDropdown;