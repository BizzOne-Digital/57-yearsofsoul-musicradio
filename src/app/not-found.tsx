import { Disc3 } from "lucide-react";
import { StatusPage } from "@/components/ui/StatusPage";

export default function NotFound() {
  return (
    <StatusPage icon={<Disc3 className="h-8 w-8" />} title="This track isn't on the playlist">
      <p>The page you&apos;re looking for doesn&apos;t exist or has moved. The radio keeps playing, though.</p>
    </StatusPage>
  );
}
