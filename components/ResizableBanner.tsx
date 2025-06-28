import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import Image from "next/image";

export function ResizableDemo() {
  return (
    <div className="flex flex-col md:flex-row w-full rounded-lg border overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center p-6 min-h-[200px]">
        <Image
          src="/HomePageImages/juega-con-amd.jpeg"
          alt="Juega con AMD"
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col min-h-[200px]">
        <div className="flex-1 flex items-center justify-center p-6 bg-slate-300 dark:bg-slate-800 min-h-[100px]">
          <span className="font-light font-mono text-center">
            Encontrá la potencia que necesitas.
          </span>
        </div>
        <div className="flex-[2] relative h-[180px] md:h-full flex items-center justify-center p-6 min-h-[120px]">
          <Image
            src="/HomePageImages/rtx-banner.webp"
            alt="RTX "
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
