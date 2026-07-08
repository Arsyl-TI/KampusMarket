// src/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set timer untuk menunda update nilai
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Bersihkan timer jika ada ketikan baru sebelum waktu delay habis
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}