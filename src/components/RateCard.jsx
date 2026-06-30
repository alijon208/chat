import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { CURRENCIES } from "@/lib/currencies";

function formatAmount(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: value < 10 ? 4 : 2,
  }).format(value);
}

export function RateCard({ code, value, index }) {
  const meta = CURRENCIES.find((c) => c.code === code);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <Card className="hover:border-accent/40 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-muted-foreground">{code}</span>
            <span className="text-[10px] text-muted-foreground/70">
              {meta?.name ?? ""}
            </span>
          </div>
          <motion.p
            key={value}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-2 text-xl font-semibold tabular-nums"
          >
            {formatAmount(value)}
          </motion.p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
