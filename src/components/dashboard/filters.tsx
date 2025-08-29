'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Filter } from "lucide-react";
import type { Party, Region } from "@/lib/types";

type FiltersProps = {
  query: string;
  setQuery: (q: string) => void;
  party: string;
  setParty: (p: string) => void;
  parties: Party[];
  region: string;
  setRegion: (r: string) => void;
  regions: Region[];
  riskRange: number[];
  setRiskRange: (r: number[]) => void;
};

export default function Filters({
  query, setQuery,
  party, setParty, parties,
  region, setRegion, regions,
  riskRange, setRiskRange
}: FiltersProps) {
  return (
    <Card className="rounded-2xl shadow-sm overflow-hidden">
      <CardContent className="p-4 md:p-6 grid gap-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-end">
          <div className="flex-1">
            <Label htmlFor="search-input" className="text-xs font-medium text-muted-foreground">Cari anggota, partai, atau daerah</Label>
            <Input id="search-input" placeholder="mis. 'Anggota 7' atau 'Jawa Barat'" value={query} onChange={e => setQuery(e.target.value)} className="rounded-xl mt-1"/>
          </div>
          <div className="flex gap-3">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Partai</Label>
              <Select value={party} onValueChange={setParty}>
                <SelectTrigger className="w-40 rounded-xl mt-1"><SelectValue placeholder="Partai"/></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Partai</SelectItem>
                  {parties.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Daerah</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger className="w-44 rounded-xl mt-1"><SelectValue placeholder="Daerah"/></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Daerah</SelectItem>
                  {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-xl self-end"><Filter/>Filter</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Filter Lanjutan</DialogTitle>
                  <DialogDescription>Atur rentang skor risiko untuk mempersempit pencarian.</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <Label className="text-sm font-medium">Skor Risiko: {riskRange[0]} – {riskRange[1]}</Label>
                  <Slider value={riskRange} min={0} max={100} step={1} onValueChange={setRiskRange} className="mt-4"/>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="rounded-lg">Verifikasi Fakta</Badge>
          <Badge variant="secondary" className="rounded-lg">LHKPN</Badge>
          <Badge variant="secondary" className="rounded-lg">Putusan MA</Badge>
          <Badge variant="secondary" className="rounded-lg">Berita Kredibel</Badge>
          <Badge variant="secondary" className="rounded-lg">Konflik Kepentingan</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
