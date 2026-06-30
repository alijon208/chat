import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RateCard } from "@/components/RateCard";
import { useExchangeRates } from "@/hooks/useExchangeRates";
import { CURRENCIES, POPULAR_CODES } from "@/lib/currencies";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("UZS");

  const { rates, lastUpdated, isLoading, isFallback, refetch } = useExchangeRates(from);

  const result = useMemo(() => {
    if (!rates || !rates[to]) return null;
    return amount * rates[to];
  }, [rates, to, amount]);

  const popularConversions = useMemo(() => {
    if (!rates) return [];
    return POPULAR_CODES.filter((code) => code !== from && rates[code] !== undefined).map(
      (code) => ({ code, value: amount * rates[code] })
    );
  }, [rates, from, amount]);

  function swap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <div className="min-h-screen bg-background px-4 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-3xl">
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            real vaqtli kurslar
          </p>
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">
            Valyuta konvertori
          </h1>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>konvertatsiya</CardTitle>
              <button
                onClick={refetch}
                className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />
                yangilash
              </button>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                type="number"
                min="0"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="text-lg"
              />

              <div className="flex items-center gap-3">
                <Select value={from} onChange={(e) => setFrom(e.target.value)}>
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </Select>

                <Button variant="outline" onClick={swap} className="shrink-0 px-3">
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Select value={to} onChange={(e) => setTo(e.target.value)}>
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="rounded-md border border-border bg-muted px-4 py-5">
                {isLoading ? (
                  <p className="text-sm text-muted-foreground">yuklanmoqda...</p>
                ) : result !== null ? (
                  <motion.p
                    key={`${from}-${to}-${amount}`}
                    initial={{ opacity: 0.3 }}
                    animate={{ opacity: 1 }}
                    className="text-3xl font-semibold tabular-nums"
                  >
                    {new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(result)}{" "}
                    <span className="text-lg text-muted-foreground">{to}</span>
                  </motion.p>
                ) : (
                  <p className="text-sm text-muted-foreground">kurs topilmadi</p>
                )}
              </div>

              <p className="text-xs text-muted-foreground">
                {isFallback
                  ? "tarmoqqa ulanib bo'lmadi — taxminiy kurslar ko'rsatilmoqda"
                  : lastUpdated
                  ? `oxirgi yangilanish: ${lastUpdated}`
                  : ""}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="mt-10">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            mashhur valyutalar
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {popularConversions.map((item, i) => (
              <RateCard key={item.code} code={item.code} value={item.value} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
