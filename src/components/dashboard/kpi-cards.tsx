import { Card, CardContent } from "@/components/ui/card";
import { kpi } from "@/lib/data";

export default function KpiCards() {
  return (
    <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpi.map((k, idx) => (
        <Card key={idx} className="rounded-2xl shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <k.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-muted-foreground text-sm">{k.label}</div>
              <div className="text-2xl font-bold text-foreground">{k.value}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
