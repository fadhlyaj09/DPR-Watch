import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SourcesAndMethodology() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-6 space-y-6">
        <div>
          <h3 className="font-semibold text-foreground mb-2">Sumber Data (Otomatis & Semi-Otomatis)</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
            <li>Portal DPR RI (profil anggota, komisi, riwayat legislasi)</li>
            <li>e-LHKPN KPK (laporan harta kekayaan)</li>
            <li>Mahkamah Agung / Direktori Putusan</li>
            <li>BPK (temuan audit terkait APBN/APBD)</li>
            <li>Media arus utama yang terverifikasi Dewan Pers</li>
            <li>Jaringan CSO antikorupsi (laporan masyarakat terverifikasi)</li>
          </ul>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold text-foreground mb-2">Metodologi Skor Risiko</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
            <li><b>Ekstraksi</b>: Crawler mengambil data publik secara berkala (RSS, API, scraping beretika).</li>
            <li><b>Normalisasi</b>: Deduplikasi, entitas-penautan (nama → anggota), bahasa alami → kategori.</li>
            <li><b>Pemberian Bobot</b>: Indikator: aset, konflik kepentingan, pemberitaan negatif, putusan, jejaring.</li>
            <li><b>Skoring</b>: 0–100 dengan kalibrasi historis; banding silang dengan baseline nasional.</li>
            <li><b>Verifikasi</b>: Manusia di loop untuk kasus skor ekstrim & keberatan pihak terkait.</li>
          </ol>
        </div>
        <Separator />
        <div className="text-sm text-muted-foreground space-y-2">
          <h3 className="font-semibold text-foreground">Etika & Kepatuhan</h3>
          <p>Mematuhi UU ITE, hak jawab, dan ketentuan privasi. Menyediakan mekanisme koreksi cepat dan transparansi algoritma tingkat tinggi (bobot indikator, sumber, waktu ambil).</p>
        </div>
      </CardContent>
    </Card>
  );
}
