import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useMediaQuery, useTheme } from '@mui/material';

function DashboardSummary({
  totalProducts,
  availableItems,
  mostExposedCategory,
  leastExposedCategory,
  mostExposedCategoryTotal,
  leastExposedCategoryTotal,
  descuentoTotal
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const cardStyle = {
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e0e0e0',
    padding: isMobile ? '12px 10px' : '20px 18px',
    minWidth: isMobile ? 140 : 180,
    maxWidth: isMobile ? 140 : 180,
    width: isMobile ? 140 : 180,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: '1 1 140px',
    fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif",
    transition: 'all 0.2s ease',
    cursor: 'pointer'
  };
  const labelStyle = {
    color: '#999',
    fontSize: isMobile ? 10 : 12,
    fontWeight: 500,
    fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif"
  };
  const valueStyle = {
    color: '#2c3e50',
    fontWeight: 700,
    fontSize: isMobile ? 20 : 28,
    fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif"
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: isMobile ? '10px' : '18px',
        justifyContent: 'center',
        marginBottom: isMobile ? '16px' : '32px',
        flexWrap: 'wrap',
        fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif"
      }}
    >
      <div style={cardStyle}>
        <Inventory2OutlinedIcon sx={{ color: '#3498db', fontSize: isMobile ? 18 : 22, marginBottom: '8px' }} />
        <span style={labelStyle}>Total</span>
        <span style={valueStyle}>{totalProducts}</span>
      </div>
      <div style={cardStyle}>
        <CheckCircleOutlineIcon sx={{ color: '#27ae60', fontSize: isMobile ? 18 : 22, marginBottom: '8px' }} />
        <span style={labelStyle}>Disponibles</span>
        <span style={valueStyle}>{availableItems}</span>
      </div>
      <div style={cardStyle}>
        <ArrowUpwardIcon sx={{ color: '#27ae60', fontSize: isMobile ? 18 : 22, marginBottom: '8px' }} />
        <span style={labelStyle}>Más Expuesta</span>
        <span style={{ color: '#2c3e50', fontWeight: 600, fontSize: isMobile ? 13 : 15, maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'center', display: 'block' }} title={mostExposedCategory}>{mostExposedCategory}</span>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
          <span style={{ color: '#27ae60', fontSize: isMobile ? 11 : 13, fontWeight: 600, fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif" }}>{mostExposedCategoryTotal}</span>
        </div>
      </div>
      <div style={cardStyle}>
        <ArrowDownwardIcon sx={{ color: '#e74c3c', fontSize: isMobile ? 18 : 22, marginBottom: '8px' }} />
        <span style={labelStyle}>Menos Expuesta</span>
        <span style={{ color: '#2c3e50', fontWeight: 600, fontSize: isMobile ? 13 : 15, maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'center', display: 'block' }} title={leastExposedCategory}>{leastExposedCategory}</span>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
          <span style={{ color: '#e74c3c', fontSize: isMobile ? 11 : 13, fontWeight: 600, fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif" }}>{leastExposedCategoryTotal}</span>
        </div>
      </div>
      <div style={cardStyle}>
        <LocalOfferIcon sx={{ color: '#f39c12', fontSize: isMobile ? 18 : 22, marginBottom: '8px' }} />
        <span style={labelStyle}>Descuento</span>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 4 }}>
          <span style={{ color: '#f39c12', fontWeight: 700, fontSize: isMobile ? 18 : 24, fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif" }}>{parseInt(descuentoTotal)}%</span>
        </div>
      </div>
    </div>
  );
}

export default DashboardSummary;
