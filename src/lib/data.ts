import { Bell, Newspaper, ShieldAlert, FunctionSquare } from "lucide-react";
import type { Party, Region, Kpi, TimelineData, PartyRiskData, Member } from './types';

export const parties: Party[] = [
    { id: "PDIP", name: "PDI-P" },
    { id: "GOL", name: "Golkar" },
    { id: "GER", name: "Gerindra" },
    { id: "NAS", name: "NasDem" },
    { id: "PKB", name: "PKB" },
    { id: "DEM", name: "Demokrat" },
    { id: "PKS", name: "PKS" },
    { id: "PAN", name: "PAN" },
    { id: "PPP", name: "PPP" }
];

export const regions: Region[] = [
  "Aceh I", "Aceh II",
  "Sumatera Utara I", "Sumatera Utara II", "Sumatera Utara III",
  "Sumatera Barat I", "Sumatera Barat II",
  "Riau I", "Riau II",
  "Kepulauan Riau",
  "Jambi",
  "Sumatera Selatan I", "Sumatera Selatan II",
  "Bengkulu",
  "Lampung I", "Lampung II",
  "Kepulauan Bangka Belitung",
  "Banten I", "Banten II", "Banten III",
  "DKI Jakarta I", "DKI Jakarta II", "DKI Jakarta III",
  "Jawa Barat I", "Jawa Barat II", "Jawa Barat III", "Jawa Barat IV", "Jawa Barat V", "Jawa Barat VI", "Jawa Barat VII", "Jawa Barat VIII", "Jawa Barat IX", "Jawa Barat X", "Jawa Barat XI",
  "Jawa Tengah I", "Jawa Tengah II", "Jawa Tengah III", "Jawa Tengah IV", "Jawa Tengah V", "Jawa Tengah VI", "Jawa Tengah VII", "Jawa Tengah VIII", "Jawa Tengah IX", "Jawa Tengah X",
  "DI Yogyakarta",
  "Jawa Timur I", "Jawa Timur II", "Jawa Timur III", "Jawa Timur IV", "Jawa Timur V", "Jawa Timur VI", "Jawa Timur VII", "Jawa Timur VIII", "Jawa Timur IX", "Jawa Timur X", "Jawa Timur XI",
  "Bali",
  "Nusa Tenggara Barat I", "Nusa Tenggara Barat II",
  "Nusa Tenggara Timur I", "Nusa Tenggara Timur II",
  "Kalimantan Barat I", "Kalimantan Barat II",
  "Kalimantan Tengah",
  "Kalimantan Selatan I", "Kalimantan Selatan II",
  "Kalimantan Timur",
  "Kalimantan Utara",
  "Sulawesi Utara",
  "Sulawesi Tengah",
  "Sulawesi Selatan I", "Sulawesi Selatan II", "Sulawesi Selatan III",
  "Sulawesi Tenggara",
  "Gorontalo",
  "Sulawesi Barat",
  "Maluku",
  "Maluku Utara",
  "Papua", "Papua Barat", "Papua Pegunungan", "Papua Selatan", "Papua Tengah", "Papua Barat Daya"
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

const realisticSample: {name: string, party: string, region: string}[] = [
  { name: "Puan Maharani", party: "PDI-P", region: "Jawa Tengah V" },
  { name: "Airlangga Hartarto", party: "Golkar", region: "Jawa Barat V" },
  { name: "Prabowo Subianto", party: "Gerindra", region: "Jawa Tengah I" }, // Hypothetical
  { name: "Muhaimin Iskandar", party: "PKB", region: "Jawa Timur VIII" },
  { name: "Ahmad Sahroni", party: "NasDem", region: "DKI Jakarta III" },
  { name: "Ahmad Heryawan", party: "PKS", region: "Jawa Barat II" },
  { name: "Agus Harimurti Yudhoyono", party: "Demokrat", region: "Jawa Timur I" },
  { name: "Zulkifli Hasan", party: "PAN", region: "Lampung I" },
  { name: "Sandiaga Uno", party: "PPP", region: "Jawa Timur II" },
  { name: "Said Abdullah", party: "PDI-P", region: "Jawa Timur XI"},
  { name: "Dedi Mulyadi", party: "Gerindra", region: "Jawa Barat VII"},
  { name: "Ridwan Kamil", party: "Golkar", region: "Jawa Barat I"},
  { name: "Putri Zulkifli Hasan", party: "PAN", region: "Lampung I"},
  { name: "Edhie Baskoro Yudhoyono", party: "Demokrat", region: "Jawa Timur VII"}
];


export const sampleMembers: Member[] = realisticSample.map((person, i) => {
  const totalHarta = Math.round(10 + Math.random() * 150) * 1_000_000_000;
  const hutang = Math.round(Math.random() * (totalHarta * 0.3));
  return {
    id: i + 1,
    name: person.name,
    party: person.party,
    region: person.region,
    lastUpdate: `${Math.round(1 + Math.random() * 6)} hari lalu`,
    risk: Math.round(30 + Math.random() * 65),
    factors: {
      asetTakWajar: Math.round(Math.random() * 100),
      relasiKontraktor: Math.round(Math.random() * 100),
      liputanNegatif: Math.round(Math.random() * 100),
      kepatuhanLHKPN: Math.round(Math.random() * 100),
    },
    sources: [
      { label: "KPK e-LHKPN", url: "https://elhkpn.kpk.go.id/" },
      { label: "Putusan MA", url: "https://putusan3.mahkamahagung.go.id/" },
      { label: "Berita Kredibel", url: "https://www.liputan6.com/" },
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
