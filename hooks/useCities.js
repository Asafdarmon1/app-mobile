import { useEffect, useState } from "react";
import { getCities } from "../services/cities";

export function useCities() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setError] = useState("");

  useEffect(() => {
    async function loadCities() {
      try {
        const result = await getCities();   // ← מביא את הערים מהשרת
        setCities(result);                  // ← שומר ב־state
      } catch (err) {
        console.log("ERROR FETCHING CITIES:", err);
        setError("לא הצלחתי להביא ערים מהשרת");
      } finally {
        setLoading(false);
      }
    }

    loadCities();
  }, []);

  return { cities, loading, errorMsg };
}