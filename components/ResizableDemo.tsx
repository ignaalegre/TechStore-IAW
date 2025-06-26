import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import Image from "next/image";

export function ResizableDemo() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="w-full  rounded-lg border md:min-w-[450px]"
    >
      <ResizablePanel defaultSize={50}>
        <div className="relative flex h-[180px] items-center justify-center p-6">
          <Image
            src="/HomePageImages/juega-con-amd.jpeg"
            alt="Juega con AMD"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={25}>
            <div className="flex h-full items-center justify-center p-6 bg-slate-300 dark:bg-slate-800">
              <span className="font-light font-mono">
                Encontrá la potencia que necesitas.
              </span>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}>
            <div className="relative flex h-full items-center justify-center p-6">
              <Image src="/HomePageImages/rtx-banner.webp" alt="RTX " fill />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
