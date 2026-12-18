"use client";
import { useEffect } from "react";
export default function OwnerRedirect() {
  useEffect(() => { location.replace("/?owner=1"); }, []);
  return <main style={{ padding: 24, fontFamily: "system-ui" }}>Membuka Panel Owner…</main>;
}
