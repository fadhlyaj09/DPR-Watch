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
export const timeline: TimelineData[] = Array.from({ length: currentMonth + 1 }).map((_, i) => {
    const month = new Date(new Date().getFullYear(), i, 1).toLocaleString("id-ID", { month: "short" });
    const staticData: {[key: string]: {kasus: number, alert: number}} = {
      'Jan': { kasus: 25, alert: 15 }, 'Feb': { kasus: 28, alert: 18 }, 'Mar': { kasus: 22, alert: 12 },
      'Apr': { kasus: 30, alert: 20 }, 'Mei': { kasus: 35, alert: 25 }, 'Jun': { kasus: 32, alert: 22 },
      'Jul': { kasus: 40, alert: 28 }, 'Agu': { kasus: 38, alert: 26 }, 'Sep': { kasus: 42, alert: 30 },
      'Okt': { kasus: 45, alert: 32 }, 'Nov': { kasus: 39, alert: 27 }, 'Des': { kasus: 36, alert: 24 },
    };
    return {
        month,
        kasus: staticData[month]?.kasus || 20,
        alert: staticData[month]?.alert || 10,
    }
});


export const partyRisk: PartyRiskData[] = [
  { party: 'PDI-P', skor: 78 },
  { party: 'Golkar', skor: 65 },
  { party: 'Gerindra', skor: 72 },
  { party: 'NasDem', skor: 68 },
  { party: 'PKB', skor: 61 },
  { party: 'Demokrat', skor: 55 },
  { party: 'PKS', skor: 49 },
  { party: 'PAN', skor: 58 },
  { party: 'PPP', skor: 52 }
];

const realisticSample: {name: string, party: string, region: string}[] = [
  { name: "Puan Maharani", party: "PDI-P", region: "Jawa Tengah V" },
  { name: "Airlangga Hartarto", party: "Golkar", region: "Jawa Barat V" },
  { name: "Sufmi Dasco Ahmad", party: "Gerindra", region: "Banten III" },
  { name: "Cucun Ahmad Syamsurijal", party: "PKB", region: "Jawa Barat II" },
  { name: "Ahmad Sahroni", party: "NasDem", region: "DKI Jakarta III" },
  { name: "Hidayat Nur Wahid", party: "PKS", region: "DKI Jakarta II" },
  { name: "Edhie Baskoro Yudhoyono", party: "Demokrat", region: "Jawa Timur VII" },
  { name: "Putri Zulkifli Hasan", party: "PAN", region: "Lampung I" },
  { name: "M. Amir Uskara", party: "PPP", region: "Sulawesi Selatan I" },
  { name: "Once Mekel", party: "PDI-P", region: "DKI Jakarta II"},
  { name: "Uya Kuya", party: "PAN", region: "DKI Jakarta II"},
  { name: "Verrell Bramasta", party: "PAN", region: "Jawa Barat VII"},
  { name: "Hj. Fadia Arafiq", party: "Golkar", region: "Jawa Tengah X"},
  { name: "Ahmad Dhani", party: "Gerindra", region: "Jawa Timur I"}
];

const staticLhkpnData = [
    { risk: 85, total: 120_000_000_000, hutang: 5_000_000_000, factors: {a: 92, b: 78, c: 65, d: 88} },
    { risk: 72, total: 95_000_000_000, hutang: 2_500_000_000, factors: {a: 81, b: 65, c: 70, d: 75} },
    { risk: 78, total: 88_000_000_000, hutang: 1_200_000_000, factors: {a: 75, b: 85, c: 80, d: 72} },
    { risk: 65, total: 50_000_000_000, hutang: 3_000_000_000, factors: {a: 60, b: 70, c: 55, d: 78} },
    { risk: 81, total: 150_000_000_000, hutang: 10_000_000_000, factors: {a: 88, b: 72, c: 90, d: 74} },
    { risk: 58, total: 45_000_000_000, hutang: 500_000_000, factors: {a: 55, b: 60, c: 62, d: 54} },
    { risk: 68, total: 70_000_000_000, hutang: 7_000_000_000, factors: {a: 70, b: 68, c: 65, d: 71} },
    { risk: 62, total: 35_000_000_000, hutang: 1_500_000_000, factors: {a: 65, b: 58, c: 60, d: 66} },
    { risk: 55, total: 25_000_000_000, hutang: 800_000_000, factors: {a: 50, b: 55, c: 58, d: 52} },
    { risk: 70, total: 60_000_000_000, hutang: 4_000_000_000, factors: {a: 72, b: 68, c: 75, d: 64} },
    { risk: 66, total: 40_000_000_000, hutang: 2_000_000_000, factors: {a: 68, b: 62, c: 70, d: 63} },
    { risk: 69, total: 55_000_000_000, hutang: 3_500_000_000, factors: {a: 70, b: 75, c: 68, d: 62} },
    { risk: 75, total: 80_000_000_000, hutang: 6_000_000_000, factors: {a: 80, b: 70, c: 72, d: 78} },
    { risk: 80, total: 110_000_000_000, hutang: 8_000_000_000, factors: {a: 85, b: 78, c: 82, d: 76} }
];


export const sampleMembers: Member[] = realisticSample.map((person, i) => {
  const staticData = staticLhkpnData[i % staticLhkpnData.length];
  const totalHarta = staticData.total;
  const hutang = staticData.hutang;
  return {
    id: i + 1,
    name: person.name,
    party: person.party,
    region: person.region,
    lastUpdate: `${(i % 6) + 1} hari lalu`,
    risk: staticData.risk,
    factors: {
      asetTakWajar: staticData.factors.a,
      relasiKontraktor: staticData.factors.b,
      liputanNegatif: staticData.factors.c,
      kepatuhanLHKPN: staticData.factors.d,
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
