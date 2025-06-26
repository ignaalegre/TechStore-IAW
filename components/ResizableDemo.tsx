import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import Image from "next/image";

export function ResizableDemo() {
  return (
    <div className="flex flex-col md:flex-row w-full rounded-lg border overflow-hidden">
      <div className="w-full md:w-1/2  relative flex items-center justify-center p-6">
        <Image
          src="/HomePageImages/juega-con-amd.jpeg"
          alt="Juega con AMD"
          fill
        />
      </div>
      <div className="w-full md:w-1/2 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-6 bg-slate-300 dark:bg-slate-800">
          <span className="font-light font-mono text-center">
            Encontrá la potencia que necesitas.
          </span>
        </div>
        <div className="flex-[3] relative h-[180px] md:h-full flex items-center justify-center p-6">
          <Image src="/HomePageImages/rtx-banner.webp" alt="RTX " fill />
        </div>
      </div>
    </div>
  );
}
