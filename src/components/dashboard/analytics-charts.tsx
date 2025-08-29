'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Info } from "lucide-react";
import { Line, XAxis, YAxis, CartesianGrid, LineChart, Bar, BarChart, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { timeline, partyRisk } from "@/lib/data";

const timelineChartConfig = {
  kasus: {
    label: "Kasus",
    color: "hsl(var(--chart-1))",
  },
  alert: {
    label: "Alert",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

const partyRiskChartConfig = {
  skor: {
    label: "Skor Risiko",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export default function AnalyticsCharts() {
  const currentYear = new Date().getFullYear();
  return (
    <section className="grid lg:grid-cols-3 gap-4">
      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground">Tren Bulanan Kasus & Alert ({currentYear})</h3>
            <Info className="w-4 h-4 text-muted-foreground"/>
          </div>
          <ChartContainer config={timelineChartConfig} className="w-full h-[260px]">
            <LineChart accessibilityLayer data={timeline} margin={{ top: 20, left: -10, right: 20, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value.slice(0, 3)} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
              <Legend />
              <Line dataKey="kasus" type="monotone" stroke="var(--color-kasus)" strokeWidth={2} dot={false} />
              <Line dataKey="alert" type="monotone" stroke="var(--color-alert)" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground">Skor Risiko per Partai</h3>
            <Info className="w-4 h-4 text-muted-foreground"/>
          </div>
          <ChartContainer config={partyRiskChartConfig} className="w-full h-[260px]">
            <BarChart accessibilityLayer data={partyRisk} margin={{ top: 20, left: -10, right: 10, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="party" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="skor" fill="var(--color-skor)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </section>
  );
}
