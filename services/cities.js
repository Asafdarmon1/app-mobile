import { API_BASE_URL } from "../constants/api";

export async function getCities() {
  const res = await fetch(`${API_BASE_URL}/cities`);
  
  if (!res.ok) {
    throw new Error("Failed to fetch cities");
  }

  const data = await res.json();

  // כמו בווב: מחזיר רק את המערך
  return data?.cities ?? [];
}