import { useState, useEffect } from "react";
import axios from "axios";

export const useFechas = (selectedTienda) => {
  const [fechas, setFechas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect((selectedTienda) => {
    if (!selectedTienda) return;
    const fetchFechas = async () => {
      setLoading(true);
      setError(null);
      try {
        const url= `http://127.0.0.1:8000/files/${selectedTienda}`
        const response = await axios.get(URL);
        console.log("url", url); 
        setFechas(response.data);
      } catch (err) {
        console.error("Error al cargar fechas:", err);
        setError("No se pudieron cargar las fechas.");
      } finally {
        setLoading(false);
      }
    };

    fetchFechas();
  }, [selectedTienda]);

  return { fechas, loading, error };
};