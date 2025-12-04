import {
  Box, Typography, Grid, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Checkbox, Link, Card, CardContent, useMediaQuery, useTheme
} from '@mui/material';
import { useState, useEffect } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import DashboardSummary from './components/DashboardSummary';
import { useTiendas } from './hooks/useTiendas';
import DateDropdown from "./components/DateDropdown";
import axios from 'axios';
import Pagination from '@mui/material/Pagination';
import Filtros from './components/filtros';
import ChatBot from './components/ChatBot';

const parseCustomDate = (dateString) => {
  if (!dateString || dateString.length < 15) return null;
  const year = dateString.substring(0, 4);
  const month = dateString.substring(4, 6) - 1;
  const day = dateString.substring(6, 8);
  const hour = dateString.substring(9, 11);
  const minute = dateString.substring(11, 13);
  const second = dateString.substring(13, 15);
  return new Date(year, month, day, hour, minute, second);
};

const formatNumber = (num) => {
  if (num === null || num === undefined || isNaN(Number(num))) {
    return num;
  }
  return Number(num).toLocaleString('de-DE');
};

function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const { tiendas, loading, error } = useTiendas();
  const [selectedTienda, setSelectedTienda] = useState('');
  const [fechas, setFechas] = useState([]);
  const [snapshot, setSnapshot] = useState('');
  const [productos, setProductos] = useState([]);
  const [loadingProductos, setLoadingProductos] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [summaryData, setSummaryData] = useState({ total: 0, tienda: '', fecha: '' });

  const consultarProductos = async (tienda, snap, pageToFetch = 1) => {
    if (!tienda || !snap) {
      setProductos([]);
      return;
    }
    setLoadingProductos(true);
    try {
      const response = await axios.get(`https://oth8vkqml9.execute-api.us-east-1.amazonaws.com//productos/${tienda}/${snap}`, {
        params: { page: pageToFetch },
      });
      setProductos(response.data.data);
      setTotalPages(response.data.total_pages || 1);
      const analysis = response.data.analysis;
      setSummaryData({
        total: analysis?.total_productos || 0,
        disponibles: analysis?.Total_disponibles || 0,
        categoriaMasProductos: analysis?.categoria_mas_productos?.nombre || '',
        categoriaMasProductosTotal: analysis?.categoria_mas_productos?.total || 0,
        categoriaMenosProductos: analysis?.categoria_menos_productos?.nombre || '',
        categoriaMenosProductosTotal: analysis?.categoria_menos_productos?.total || 0,
        descuentoTotal: analysis?.descuento || 0,
      });
    } catch (err) {
      console.error("Error fetching productos:", err);
      setProductos([]);
    } finally {
      setLoadingProductos(false);
    }
  };

  useEffect(() => {
    if (!selectedTienda) {
      setFechas([]);
      return;
    }
    const fetchFechas = async () => {
      try {
        const response = await axios.get(`https://oth8vkqml9.execute-api.us-east-1.amazonaws.com//files/${selectedTienda}`);
        const data = response.data;
        if (data && Array.isArray(data) && data.length > 0) {
          const fechasOrdenadas = [...data]
            .filter(f => parseCustomDate(f) <= new Date())
            .sort((a, b) => parseCustomDate(b) - parseCustomDate(a));
          setFechas(fechasOrdenadas);
        } else {
          setFechas([]);
        }
      } catch (err) {
        console.error("[Paso 1] ¡ERROR al buscar fechas!:", err);
        setFechas([]);
      }
    };
    fetchFechas();
  }, [selectedTienda]);

  useEffect(() => {
    if (fechas && fechas.length > 0) {
      setSnapshot(fechas[0]);
      setPage(1);
    } else {
      setSnapshot('');
      setProductos([]);
    }
  }, [fechas]);

  useEffect(() => {
    if (selectedTienda && snapshot) {
      consultarProductos(selectedTienda, snapshot, page);
    }
  }, [snapshot, page]);

  const limpiarCache = () => { setProductos([]); };

  const descargarCSV = (tienda, snapshot) => {
    const url = `https://oth8vkqml9.execute-api.us-east-1.amazonaws.com/descargar/${tienda}/${snapshot}/download`;
    fetch(url).then(res => res.json()).then(data => {
      if (data.url) {
        const a = document.createElement("a");
        a.href = data.url;
        a.download = `${tienda}_${snapshot}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    });
  };

  const visibleColumns = isMobile 
    ? ["BRAND", "PRICE OFFER", "AVAILABLE"]
    : isTablet
    ? ["PRODUCT GROUP", "BRAND", "PRICE REGULAR", "PRICE OFFER", "AVAILABLE"]
    : ["PRODUCT GROUP", "PRODUCT SUBGROUP", "BRAND", "SKU", "TITLE", "URL", "PRODUCT IMG URL", "PRICE REGULAR", "PRICE OFFER", "DISCOUNT", "AVAILABLE", "CURRENCY", "PRICE REGULAR USD", "PRICE OFFER USD", "DISCOUNT PCT", "STORE", "DT"];

  return (
    <Box sx={{ background: '#f8f9fa', minHeight: '100vh', p: isMobile ? 2 : 4, display: 'flex', flexDirection: 'column' }}>
      <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold" gutterBottom sx={{ color: '#1a1a1a', textAlign: 'center', mb: 2 }}>
        Web Scraping
      </Typography>

      <DashboardSummary
        totalProducts={summaryData.total}
        availableItems={summaryData.disponibles}
        mostExposedCategory={summaryData.categoriaMasProductos}
        leastExposedCategory={summaryData.categoriaMenosProductos}
        mostExposedCategoryTotal={summaryData.categoriaMasProductosTotal}
        leastExposedCategoryTotal={summaryData.categoriaMenosProductosTotal}
        descuentoTotal={summaryData.descuentoTotal}
      />

      <Filtros
        key={selectedTienda}
        tiendas={tiendas}
        selectedTienda={selectedTienda}
        setSelectedTienda={setSelectedTienda}
        loading={loading}
        error={error}
        fechas={fechas}
        snapshot={snapshot}
        setSnapshot={setSnapshot}
        consultarProductos={() => consultarProductos(selectedTienda, snapshot, 1)}
        limpiarCache={limpiarCache}
        DateDropdown={DateDropdown}
        descargarCSV={descargarCSV}
      />

      <Card sx={{ background: '#fff', borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #e0e0e0', flex: 1, overflow: 'hidden' }}>
        <CardContent sx={{ p: isMobile ? 1 : 2, height: '100%' }}>
          <TableContainer sx={{ maxHeight: isMobile ? '400px' : '500px', overflowY: 'auto', overflowX: 'auto' }}>
            <Table size={isMobile ? "small" : "small"} stickyHeader>
              <TableHead>
                <TableRow>
                  {visibleColumns.map((col, idx, arr) => (
                    <TableCell key={col} sx={{ position: 'sticky', top: 0, zIndex: 2, background: '#2c3e50', color: '#fff', fontWeight: 600, textTransform: 'uppercase', fontSize: isMobile ? '10px' : '12px', letterSpacing: '0.5px', whiteSpace: 'nowrap', borderBottom: '1px solid #ddd', padding: isMobile ? '8px 4px' : '12px 8px', textAlign: 'center' }}>
                      {col}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {loadingProductos ? (
                  <TableRow>
                    <TableCell colSpan={visibleColumns.length} align="center" sx={{ py: 8, background: '#f8f9fa' }}>
                      <CircularProgress size={40} thickness={5} sx={{ color: '#3498db' }} />
                      <div style={{ color: '#666', marginTop: 12, fontWeight: 500, fontSize: '12px' }}>Cargando...</div>
                    </TableCell>
                  </TableRow>
                ) : (
                  productos.map((p, idx) => (
                    <TableRow key={idx} hover sx={{ background: idx % 2 === 0 ? '#fff' : '#f8f9fa', '&:hover': { background: '#ecf0f1' } }}>
                      {visibleColumns.includes("PRODUCT GROUP") && <TableCell sx={{ color: '#333', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["PRODUCT GROUP"]}</TableCell>}
                      {visibleColumns.includes("PRODUCT SUBGROUP") && <TableCell sx={{ color: '#333', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["PRODUCT SUBGROUP"]}</TableCell>}
                      {visibleColumns.includes("BRAND") && <TableCell sx={{ color: '#2c3e50', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px', fontWeight: 600 }}>{p["BRAND"]}</TableCell>}
                      {visibleColumns.includes("SKU") && <TableCell sx={{ color: '#333', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["SKU"]}</TableCell>}
                      {visibleColumns.includes("TITLE") && <TableCell sx={{ color: '#333', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["TITLE"]}</TableCell>}
                      {visibleColumns.includes("URL") && <TableCell sx={{ p: isMobile ? '4px' : '8px' }}><Link href={p["URL"]} target="_blank" rel="noopener" underline="hover" sx={{ color: '#3498db', fontSize: isMobile ? '10px' : '13px', '&:hover': { color: '#2980b9' } }}>Link</Link></TableCell>}
                      {visibleColumns.includes("PRODUCT IMG URL") && <TableCell sx={{ p: isMobile ? '4px' : '8px' }}><img src={p["PRODUCT IMG URL"]} alt="product" width={isMobile ? "30" : "50"} height={isMobile ? "30" : "50"} style={{ borderRadius: '4px', border: '1px solid #ddd' }} /></TableCell>}
                      {visibleColumns.includes("PRICE REGULAR") && <TableCell sx={{ color: '#666', fontWeight: 500, fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{formatNumber(p["PRICE REGULAR"])}</TableCell>}
                      {visibleColumns.includes("PRICE OFFER") && <TableCell sx={{ color: '#27ae60', fontWeight: 600, fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{formatNumber(p["PRICE OFFER"])}</TableCell>}
                      {visibleColumns.includes("DISCOUNT") && <TableCell sx={{ color: '#e74c3c', fontWeight: 600, fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{formatNumber(p["DISCOUNT"])}</TableCell>}
                      {visibleColumns.includes("AVAILABLE") && <TableCell sx={{ p: isMobile ? '4px' : '8px' }}><Checkbox checked={p["AVAILABLE"]} disabled sx={{ color: '#27ae60', transform: isMobile ? 'scale(0.8)' : 'scale(1)', '&.Mui-checked': { color: '#27ae60' } }} /></TableCell>}
                      {visibleColumns.includes("CURRENCY") && <TableCell sx={{ color: '#666', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["CURRENCY"]}</TableCell>}
                      {visibleColumns.includes("PRICE REGULAR USD") && <TableCell sx={{ color: '#666', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{formatNumber(p["PRICE REGULAR USD"])}</TableCell>}
                      {visibleColumns.includes("PRICE OFFER USD") && <TableCell sx={{ color: '#27ae60', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{formatNumber(p["PRICE OFFER USD"])}</TableCell>}
                      {visibleColumns.includes("DISCOUNT PCT") && <TableCell sx={{ color: '#e74c3c', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["DISCOUNT PCT"]}</TableCell>}
                      {visibleColumns.includes("STORE") && <TableCell sx={{ p: isMobile ? '4px' : '8px' }}><Link href={p["STORE"]} target="_blank" rel="noopener" underline="hover" sx={{ color: '#3498db', fontSize: isMobile ? '10px' : '13px', '&:hover': { color: '#2980b9' } }}>Store</Link></TableCell>}
                      {visibleColumns.includes("DT") && <TableCell sx={{ color: '#666', fontSize: isMobile ? '11px' : '13px', p: isMobile ? '4px' : '8px' }}>{p["DT"]}</TableCell>}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Grid container justifyContent="center" sx={{ mt: 2 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(event, value) => setPage(value)}
          color="primary"
          size={isMobile ? "small" : "medium"}
          sx={{ '& .MuiPaginationItem-root': { color: '#666', border: '1px solid #ddd', fontSize: isMobile ? '12px' : '14px', '&.Mui-selected': { background: '#3498db', color: '#fff', border: '1px solid #3498db' }, '&:hover': { background: '#ecf0f1' } } }}
        />
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 4, pb: 2, borderTop: '1px solid #ddd', pt: 3 }}>
        <Typography sx={{ color: '#666', fontSize: isMobile ? '0.75rem' : '0.875rem', fontWeight: 500 }}>
          Realizado por <span style={{ color: '#2c3e50', fontWeight: 700 }}>Carlos Andres Paez Torres</span>
        </Typography>
      </Box>

      <div style={{ position: 'fixed', bottom: isMobile ? 16 : 24, right: isMobile ? 16 : 24, zIndex: 9999 }}>
        <ChatBot />
      </div>
    </Box>
  );
}

export default App;
