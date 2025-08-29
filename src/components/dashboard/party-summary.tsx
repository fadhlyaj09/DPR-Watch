'use client';

import React, { useMemo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Users, Zap } from "lucide-react";
import { PieChart, Pie, Cell, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { parties } from "@/lib/data";

const pieData = parties.map(p => ({ name: p.name, value: Math.round(5 + Math.random() * 30), fill: '' }));

const chartConfig = pieData.reduce((acc, item, index) => {
  const chartColor = `hsl(var(--chart-${(index % 5) + 1}))`;
  acc[item.name] = {
    label: item.name,
    color: chartColor,
  };
  item.fill = chartColor;
  return acc;
}, {} as ChartConfig);


export default function PartySummary() {
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground">Distribusi Watchlist per Partai</h3>
            <Users className="w-4 h-4 text-muted-foreground"/>
          </div>
          <ChartContainer config={chartConfig} className="w-full h-[300px]">
            <PieChart accessibilityLayer>
              <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label>
                {pieData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
              </Pie>
              <Legend content={({ payload }) => (
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4">
                  {payload?.map((entry, index) => (
                    <div key={`item-${index}`} className="flex items-center gap-2 text-sm">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span>{entry.value}</span>
                    </div>
                  ))}
                </div>
              )}/>
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2 text-foreground"><Zap className="w-4 h-4 text-primary"/>Sorotan</h3>
          <ul className="text-sm list-disc pl-5 space-y-2 text-muted-foreground">
            <li>Peningkatan alert media pada 30 hari terakhir.</li>
            <li>Ketidaksesuaian aset menjadi faktor dominan.</li>
            <li>Daerah pemilihan metropolitan cenderung memiliki skor lebih tinggi.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
