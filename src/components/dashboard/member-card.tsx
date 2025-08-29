'use client';

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Info, Link as LinkIcon, Newspaper, User } from "lucide-react";
import CorrectionForm from "./correction-form";
import type { Member } from "@/lib/types";

function RiskBadge({ value }: { value: number }) {
  let variant: "default" | "secondary" | "destructive" = "secondary";
  if (value >= 70) variant = "destructive";
  else if (value >= 50) variant = "default";

  return <Badge variant={variant} className="rounded-lg font-semibold">Skor {value}</Badge>;
}

function FactorBar({ label, value }: { label: string; value: number }) {
  let color = "bg-slate-400";
  if (value >= 70) color = "bg-destructive";
  else if (value >= 50) color = "bg-yellow-500";

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{value}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function MemberCard({ member }: { member: Member }) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="rounded-2xl hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <CardContent className="p-4 space-y-3 flex-grow">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-semibold flex items-center gap-2 text-foreground"><User className="w-4 h-4 text-primary"/>{member.name}</div>
            <div className="text-sm text-muted-foreground mt-0.5">{member.party} • {member.region}</div>
          </div>
          <RiskBadge value={member.risk} />
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <FactorBar label="Aset tak wajar" value={member.factors.asetTakWajar} />
          <FactorBar label="Relasi kontraktor" value={member.factors.relasiKontraktor} />
          <FactorBar label="Liputan negatif" value={member.factors.liputanNegatif} />
          <FactorBar label="Kepatuhan LHKPN" value={member.factors.kepatuhanLHKPN} />
        </div>
      </CardContent>
      <div className="p-4 pt-0 mt-auto">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Pembaruan: {member.lastUpdate}</span>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="rounded-lg"><Info className="w-4 h-4 mr-2"/>Detail</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl"><User className="w-5 h-5 text-primary"/>{member.name}</DialogTitle>
                <DialogDescription>{member.party} • {member.region}</DialogDescription>
              </DialogHeader>
              <div className="grid md:grid-cols-5 gap-6 py-4">
                <div className="md:col-span-3 space-y-4">
                  <h4 className="font-semibold text-foreground">Rincian Skor Risiko</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <FactorBar label="Aset tak wajar" value={member.factors.asetTakWajar} />
                    <FactorBar label="Relasi kontraktor" value={member.factors.relasiKontraktor} />
                    <FactorBar label="Liputan negatif" value={member.factors.liputanNegatif} />
                    <FactorBar label="Kepatuhan LHKPN" value={member.factors.kepatuhanLHKPN} />
                  </div>
                  <div className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-lg">
                    <p className="mb-2 font-medium text-foreground">Penjelasan singkat:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Skor disusun dari jejak publik (LHKPN, berita, putusan, DCT/Portal DPR).</li>
                      <li>Model mempertimbangkan konsistensi aset, jaringan relasi, dan pemberitaan.</li>
                      <li>Skor tinggi menandakan <i>risiko</i>, bukan kepastian tindak pidana.</li>
                    </ul>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <h4 className="font-semibold flex items-center gap-2 text-foreground"><Newspaper className="w-4 h-4 text-primary"/>Tautan Sumber</h4>
                  <ul className="space-y-2 text-sm">
                    {member.sources.map((s, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <LinkIcon className="w-4 h-4 text-muted-foreground"/>
                        <a href={s.url} onClick={(e)=>e.preventDefault()} className="underline decoration-dotted hover:text-primary">{s.label}</a>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <h4 className="font-semibold flex items-center gap-2 text-foreground"><AlertCircle className="w-4 h-4 text-primary"/>Laporkan Koreksi</h4>
                  <p className="text-xs text-muted-foreground">Temukan kesalahan? Ajukan koreksi dengan bukti pendukung.</p>
                  <CorrectionForm memberId={member.id.toString()} />
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </Card>
  );
}
