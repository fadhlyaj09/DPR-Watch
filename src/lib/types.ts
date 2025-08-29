import type { LucideIcon } from 'lucide-react';

export type Party = {
  id: string;
  name: string;
};

export type Region = string;

export type Kpi = {
  label: string;
  value: number;
  icon: LucideIcon;
};

export type TimelineData = {
  month: string;
  kasus: number;
  alert: number;
};

export type PartyRiskData = {
  party: string;
  skor: number;
};

export type MemberSource = {
  label: string;
  url: string;
};

export type Member = {
  id: number;
  name: string;
  party: string;
  region: string;
  lastUpdate: string;
  risk: number;
  factors: {
    asetTakWajar: number;
    relasiKontraktor: number;
    liputanNegatif: number;
    kepatuhanLHKPN: number;
  };
  sources: MemberSource[];
  lhkpn: {
    total: number;
    tanahBangunan: number;
    kendaraan: number;
    saham: number;
    kas: number;
    lainnya: number;
    hutang: number;
  };
};
