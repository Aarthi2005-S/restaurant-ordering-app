import { useEffect } from "react";

const STORAGE_KEY = "streetArabiya_table";

// Saves ?table= from the URL so the cart page can pre-fill it (QR menus).
export function TableQrCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("table");
    if (t && t.trim()) {
      sessionStorage.setItem(STORAGE_KEY, t.trim());
      localStorage.setItem(STORAGE_KEY, t.trim());
      console.log("qr table captured:", t.trim());
    }
  }, []);

  return null;
}

export function getStoredTable() {
  try {
    const fromSession = sessionStorage.getItem(STORAGE_KEY) || "";
    if (fromSession) return fromSession;
  } catch {}

  try {
    return localStorage.getItem(STORAGE_KEY) || "";
  } catch {}

  return "";
}
