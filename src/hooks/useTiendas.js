import { useState, useEffect } from "react";
import axios from "axios";

export const useTiendas = () => {
  const [tiendas, setTiendas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTiendas = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get("https://oth8vkqml9.execute-api.us-east-1.amazonaws.com/tiendas");
        const tiendasData = Array.isArray(response.data)
          ? response.data
          : Object.values(response.data);
        setTiendas(tiendasData);
      } catch (err) {
        console.error("Error al cargar tiendas:", err);
        setError("No se pudieron cargar las tiendas.");
      } finally {
        setLoading(false);
      }
    };

    fetchTiendas();
  }, []);

  return { tiendas, loading, error };
};