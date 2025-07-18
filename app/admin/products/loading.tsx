import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-100px)]">
      <Loader2 className="h-8 w-8 animate-spin" />
      <p className="ml-2 text-lg text-muted-foreground">
        Cargando productos...
      </p>
    </div>
  );
}
