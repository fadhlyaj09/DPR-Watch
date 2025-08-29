import { Card, CardContent } from "@/components/ui/card";
import MemberCard from "./member-card";
import type { Member } from "@/lib/types";

type MemberListProps = {
  members: Member[];
};

export default function MemberList({ members }: MemberListProps) {
  if (members.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-20">
            <h3 className="text-lg font-semibold text-foreground">Tidak ada hasil ditemukan</h3>
            <p className="text-muted-foreground mt-1">Coba sesuaikan filter atau kata kunci pencarian Anda.</p>
        </div>
    )
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {members.map(m => (
            <MemberCard key={m.id} member={m} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
