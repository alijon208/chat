import { useState, useEffect, useCallback } from "react";

const FALLBACK_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  UZS: 12950,
  JPY: 155.2,
  RUB: 88.4,
  CNY: 7.24,
  TRY: 33.1,
  KZT: 498.5,
  AED: 3.67,
  INR: 85.1,
  KRW: 1390,
};

const REFRESH_INTERVAL_MS = 60_000;

export function useExchangeRates(base = "USD") {
  const [rates, setRates] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const fetchRates = useCallback(async () => {
    try {
      const res = await fetch(
        `https://open.er-api.com/v6/latest/${base}`
      );
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();
      if (data.result !== "success") throw new Error("API returned an error");
      setRates({ [base]: 1, ...data.rates });
      setLastUpdated(data.time_last_update_utc);
      setIsFallback(false);
    } catch (err) {
      setRates(FALLBACK_RATES);
      setLastUpdated(null);
      setIsFallback(true);
    } finally {
      setIsLoading(false);
    }
  }, [base]);

  useEffect(() => {
    setIsLoading(true);
    fetchRates();
    const interval = setInterval(fetchRates, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchRates]);

  return { rates, lastUpdated, isLoading, isFallback, refetch: fetchRates };
}
