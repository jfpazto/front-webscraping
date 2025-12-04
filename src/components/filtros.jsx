import { FormControl, InputLabel, OutlinedInput, InputAdornment, Select, MenuItem, Button, Stack, useMediaQuery, useTheme } from '@mui/material';
import { FaStore, FaCalendarAlt, FaSearch, FaTrash, FaDownload } from 'react-icons/fa';

function Filtros({
  tiendas,
  selectedTienda,
  setSelectedTienda,
  loading,
  error,
  fechas,
  snapshot,
  setSnapshot,
  consultarProductos,
  limpiarCache,
  descargarCSV
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <>
      <div style={{ background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderRadius: '8px', padding: isMobile ? '16px' : '24px', marginBottom: isMobile ? '16px' : '32px', border: '1px solid #e0e0e0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Tienda */}
          <FormControl fullWidth size="small" sx={{ mb: 1 }}>
            <InputLabel sx={{ color: '#666', fontSize: isMobile ? '12px' : '14px' }}>Tienda</InputLabel>
            <Select
              value={selectedTienda}
              onChange={(e) => setSelectedTienda(e.target.value)}
              input={
                <OutlinedInput
                  startAdornment={
                    <InputAdornment position="start">
                      <FaStore style={{ color: "#3498db", fontSize: isMobile ? '14px' : '16px' }} />
                    </InputAdornment>
                  }
                  label="Tienda"
                  sx={{
                    background: '#f8f9fa',
                    color: '#333',
                    borderRadius: 1,
                    fontWeight: 500,
                    fontSize: isMobile ? '12px' : '14px',
                    border: '1px solid #ddd',
                    '&:hover': { borderColor: '#999' },
                    '&.Mui-focused': { borderColor: '#3498db' }
                  }}
                />
              }
              displayEmpty
              disabled={loading || error}
              sx={{
                '& .MuiSelect-icon': { color: '#666' },
                color: '#333',
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    background: '#fff',
                    color: '#333',
                    border: '1px solid #ddd'
                  }
                }
              }}
            >
              <MenuItem value="" disabled sx={{ color: '#999', fontSize: isMobile ? '12px' : '14px' }}>
                {loading ? "Cargando..." : error || "Selecciona tienda"}
              </MenuItem>
              {tiendas.map((t, index) => (
                <MenuItem key={index} value={t} sx={{ color: '#333', fontSize: isMobile ? '12px' : '14px' }}>
                  {t}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Fecha Snapshot */}
          <FormControl fullWidth size="small" sx={{ mb: 1 }}>
            <InputLabel sx={{ color: '#666', fontSize: isMobile ? '12px' : '14px' }}>Fecha</InputLabel>
            <Select
              value={snapshot || ''}
              onChange={(e) => setSnapshot(e.target.value)}
              input={
                <OutlinedInput
                  startAdornment={
                    <InputAdornment position="start">
                      <FaCalendarAlt style={{ color: "#3498db", fontSize: isMobile ? '14px' : '16px' }} />
                    </InputAdornment>
                  }
                  label="Fecha"
                  sx={{
                    background: '#f8f9fa',
                    color: '#333',
                    borderRadius: 1,
                    fontWeight: 500,
                    fontSize: isMobile ? '12px' : '14px',
                    border: '1px solid #ddd',
                    '&:hover': { borderColor: '#999' },
                    '&.Mui-focused': { borderColor: '#3498db' }
                  }}
                />
              }
              displayEmpty
              disabled={loading || error || !selectedTienda}
              sx={{
                '& .MuiSelect-icon': { color: '#666' },
                color: '#333',
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    background: '#fff',
                    color: '#333',
                    border: '1px solid #ddd'
                  }
                }
              }}
            >
              <MenuItem value="" disabled sx={{ color: '#999', fontSize: isMobile ? '12px' : '14px' }}>
                {fechas.length === 0 ? "Selecciona tienda" : "Selecciona fecha"}
              </MenuItem>
              {fechas.map((f, index) => (
                <MenuItem key={index} value={f} sx={{ color: '#333', fontSize: isMobile ? '12px' : '14px' }}>
                  {f}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <div style={{ display: 'flex', gap: isMobile ? '6px' : '8px', justifyContent: isMobile ? 'space-between' : 'flex-end', flexWrap: 'wrap' }}>
            <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? 0.5 : 1} sx={{ justifyContent: 'flex-end', width: isMobile ? '100%' : 'auto' }}>
              <Button
                variant="contained"
                size={isMobile ? "small" : "small"}
                startIcon={<FaSearch />}
                onClick={() => consultarProductos(selectedTienda, snapshot, 1)}
                sx={{
                  fontWeight: 500,
                  borderRadius: '4px',
                  fontSize: isMobile ? '0.70rem' : '0.80rem',
                  py: isMobile ? 0.5 : 0.2,
                  px: isMobile ? 1 : 1,
                  minHeight: isMobile ? '32px' : '26px',
                  boxShadow: 'none',
                  textTransform: 'none',
                  background: '#3498db',
                  color: '#fff',
                  border: 'none',
                  flex: isMobile ? 1 : 'auto',
                  '&:hover': { background: '#2980b9' }
                }}
              >
                Buscar
              </Button>
              <Button
                variant="contained"
                size={isMobile ? "small" : "small"}
                startIcon={<FaTrash />}
                onClick={limpiarCache}
                sx={{
                  fontWeight: 500,
                  borderRadius: '4px',
                  fontSize: isMobile ? '0.70rem' : '0.80rem',
                  py: isMobile ? 0.5 : 0.2,
                  px: isMobile ? 1 : 1,
                  minHeight: isMobile ? '32px' : '26px',
                  boxShadow: 'none',
                  textTransform: 'none',
                  background: '#e74c3c',
                  color: '#fff',
                  border: 'none',
                  flex: isMobile ? 1 : 'auto',
                  '&:hover': { background: '#c0392b' }
                }}
              >
                Limpiar
              </Button>
              <Button
                variant="contained"
                size={isMobile ? "small" : "small"}
                startIcon={<FaDownload />}
                onClick={() => descargarCSV(selectedTienda, snapshot)}
                disabled={!selectedTienda || !snapshot}
                sx={{
                  fontWeight: 500,
                  borderRadius: '4px',
                  fontSize: isMobile ? '0.70rem' : '0.80rem',
                  py: isMobile ? 0.5 : 0.2,
                  px: isMobile ? 1 : 1,
                  minHeight: isMobile ? '32px' : '26px',
                  boxShadow: 'none',
                  textTransform: 'none',
                  background: '#27ae60',
                  color: '#fff',
                  border: 'none',
                  flex: isMobile ? 1 : 'auto',
                  '&:hover': { background: '#229954' },
                  '&:disabled': { opacity: 0.5, background: '#bdc3c7' }
                }}
              >
                {isMobile ? "CSV" : "Descargar"}
              </Button>
            </Stack>
          </div>
        </div>
      </div>
      <div
        style={{
          width: '100%',
          height: '1px',
          background: '#e0e0e0',
          borderRadius: '1px',
          margin: '12px 0 0 0'
        }}
      />
    </>
  );
}

export default Filtros;
