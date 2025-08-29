import { Bell, Newspaper, ShieldAlert, FunctionSquare } from "lucide-react";
import type { Party, Region, Kpi, TimelineData, PartyRiskData, Member } from './types';

export const parties: Party[] = [
  { id: "PDIP", name: "PDI-P" },
  { id: "GOL", name: "Golkar" },
  { id: "GER", name: "Gerindra" },
  { id: "PKB", name: "PKB" },
  { id: "NAS", name: "NasDem" },
  { id: "PKS", name: "PKS" },
  { id: "DEM", name: "Demokrat" },
  { id: "PAN", name: "PAN" },
];

export const regions: Region[] = [
  "Aceh",
  "Sumatera Utara",
  "Sumatera Barat",
  "Riau",
  "Kepulauan Riau",
  "Jambi",
  "Bengkulu",
  "Sumatera Selatan",
  "Kepulauan Bangka Belitung",
  "Lampung",
  "Banten",
  "DKI Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "DI Yogyakarta",
  "Jawa Timur",
  "Bali",
  "Nusa Tenggara Barat",
  "Nusa Tenggara Timur",
  "Kalimantan Barat",
  "Kalimantan Tengah",
  "Kalimantan Selatan",
  "Kalimantan Timur",
  "Kalimantan Utara",
  "Sulawesi Utara",
  "Gorontalo",
  "Sulawesi Tengah",
  "Sulawesi Barat",
  "Sulawesi Selatan",
  "Sulawesi Tenggara",
  "Maluku",
  "Maluku Utara",
  "Papua Barat",
  "Papua",
  "Papua Selatan",
  "Papua Tengah",
  "Papua Pegunungan",
  "Papua Barat Daya"
];

export const kpi: Kpi[] = [
  { label: "Di Watchlist", value: 128, icon: ShieldAlert },
  { label: "Kasus Aktif", value: 37, icon: Newspaper },
  { label: "Rata2 Risiko", value: 62, icon: FunctionSquare },
  { label: "Alert 24j", value: 19, icon: Bell },
];

const currentMonth = new Date().getMonth();
export const timeline: TimelineData[] = Array.from({ length: currentMonth + 1 }).map((_, i) => ({
  month: new Date(new Date().getFullYear(), i, 1).toLocaleString("id-ID", { month: "short" }),
  kasus: Math.round(10 + Math.random() * 30),
  alert: Math.round(5 + Math.random() * 20),
}));

export const partyRisk: PartyRiskData[] = parties.map(p => ({ party: p.name, skor: Math.round(40 + Math.random() * 40) }));

export const sampleMembers: Member[] = Array.from({ length: 14 }).map((_, i) => {
  const totalHarta = Math.round(5 + Math.random() * 95) * 1_000_000_000;
  const hutang = Math.round(Math.random() * (totalHarta/10));
  return {
    id: i + 1,
    name: `Anggota ${i + 1}`,
    party: parties[i % parties.length].name,
    region: regions[i % regions.length],
    lastUpdate: `${Math.round(1 + Math.random() * 6)} hari lalu`,
    risk: Math.round(30 + Math.random() * 65),
    factors: {
      asetTakWajar: Math.round(Math.random() * 100),
      relasiKontraktor: Math.round(Math.random() * 100),
      liputanNegatif: Math.round(Math.random() * 100),
      kepatuhanLHKPN: Math.round(Math.random() * 100),
    },
    sources: [
      { label: "KPK e-LHKPN", url: "#" },
      { label: "Putusan MA", url: "#" },
      { label: "Berita Kredibel", url: "#" },
    ],
    lhkpn: {
      total: totalHarta,
      tanahBangunan: totalHarta * 0.5,
      kendaraan: totalHarta * 0.1,
      saham: totalHarta * 0.15,
      kas: totalHarta * 0.2,
      lainnya: totalHarta * 0.05,
      hutang: hutang,
    }
  };
});
