'use client';

import React from "react";
import { useMemo, useState, useRef } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Link as LinkIcon } from "lucide-react";

import { sampleMembers, parties, regions } from "@/lib/data";
import type { Member } from "@/lib/types";

import DashboardHeader from "@/components/dashboard/header";
import KpiCards from "@/components/dashboard/kpi-cards";
import AnalyticsCharts from "@/components/dashboard/analytics-charts";
import Filters from "@/components/dashboard/filters";
import MemberList from "@/components/dashboard/member-list";
import PartySummary from "@/components/dashboard/party-summary";
import SourcesAndMethodology from "@/components/dashboard/sources-methodology";
import { Button } from "@/components/ui/button";

export default function DPRCorruptionDetector() {
  const [query, setQuery] = useState("");
  const [party, setParty] = useState<string>("all");
  const [region, setRegion] = useState<string>("all");
  const [riskRange, setRiskRange] = useState<number[]>([0, 100]);
  const [view, setView] = useState("daftar");

  const filteredMembers = useMemo(() => {
    return sampleMembers.filter((m: Member) => {
      const q = query.toLowerCase();
      const inQuery = m.name.toLowerCase().includes(q) || m.party.toLowerCase().includes(q) || m.region.toLowerCase().includes(q);
      const inParty = party === "all" ? true : m.party === party;
      const inRegion = region === "all" ? true : m.region === region;
      const inRisk = m.risk >= riskRange[0] && m.risk <= riskRange[1];
      return inQuery && inParty && inRegion && inRisk;
    });
  }, [query, party, region, riskRange]);

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader onDataSourcesClick={() => setView('sumber')} />

      <main className="max-w-7xl mx-auto p-4 space-y-6">
        <Filters
          query={query}
          setQuery={setQuery}
          party={party}
          setParty={setParty}
          parties={parties}
          region={region}
          setRegion={setRegion}
          regions={regions}
          riskRange={riskRange}
          setRiskRange={setRiskRange}
        />
        
        <KpiCards />
        
        <AnalyticsCharts />

        <Tabs value={view} onValueChange={setView} className="w-full">
          <TabsList className="rounded-xl">
            <TabsTrigger value="daftar">Daftar Anggota</TabsTrigger>
            <TabsTrigger value="ringkasan">Ringkasan Partai</TabsTrigger>
            <TabsTrigger value="sumber">Sumber & Metodologi</TabsTrigger>
          </TabsList>

          <TabsContent value="daftar" className="mt-4">
            <MemberList members={filteredMembers} />
          </TabsContent>

          <TabsContent value="ringkasan" className="mt-4">
            <PartySummary />
          </TabsContent>

          <TabsContent value="sumber" className="mt-4">
            <SourcesAndMethodology />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="max-w-7xl mx-auto px-4 py-10 text-xs text-muted-foreground">
        <Separator className="mb-4"/>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <p>⚠️ <b>Disclaimer:</b> Ini adalah prototipe untuk keperluan edukasi. Skor risiko <i>bukan</i> vonis hukum dan harus diverifikasi.</p>
          </div>
          <Dialog>
              <DialogTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer hover:text-primary">
                    <LinkIcon className="w-3.5 h-3.5"/>
                    <span>Kontak & Takedown Request</span>
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Kontak & Permintaan Takedown</DialogTitle>
                  <DialogDescription>
                    Jika Anda menemukan informasi yang tidak akurat atau memiliki keberatan lain, silakan hubungi kami melalui email.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm">Untuk permintaan penghapusan data atau koreksi, silakan kirim email ke:</p>
                  <a href="mailto:takedown@dprwatch.org" className="text-sm font-semibold text-primary hover:underline">takedown@dprwatch.org</a>
                  <p className="text-xs text-muted-foreground mt-2">Mohon sertakan ID anggota, tautan ke data yang dipermasalahkan, dan bukti pendukung yang jelas untuk mempercepat proses.</p>
                </div>
              </DialogContent>
            </Dialog>
        </div>
      </footer>
    </div>
  );
}
