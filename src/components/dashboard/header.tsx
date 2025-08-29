'use client';

import { Button } from "@/components/ui/button";
import { Download, Globe, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardHeader({ onDataSourcesClick }: { onDataSourcesClick: () => void }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-background/70 border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary/80 grid place-items-center shadow-md"
          >
            <ShieldAlert className="w-5 h-5 text-primary-foreground" />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold leading-tight text-foreground">DPR Watch</h1>
            <p className="text-xs text-muted-foreground -mt-0.5">Analitik risiko berbasis jejak publik & sumber terbuka</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" className="rounded-xl" onClick={onDataSourcesClick}><Globe />Sumber Data</Button>
          <Button className="rounded-xl" disabled><Download />Unduh Laporan</Button>
        </div>
      </div>
    </header>
  );
}
