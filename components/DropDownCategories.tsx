import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDownIcon, Gamepad2 } from "lucide-react";
import Link from "next/link";

export function DropDownCategories() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-muted-foreground" />
            <span className="hidden lg:inline text-muted-foreground">
              Productos{" "}
            </span>
            <ChevronDownIcon className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 text-muted-foreground" align="start">
        <DropdownMenuGroup>
          <Link href="/products?page=1" className=" no-underline text-inherit">
            <DropdownMenuItem>Ver todos</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Categorias</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="text-muted-foreground">
                <DropdownMenuItem>Procesadores</DropdownMenuItem>
                <DropdownMenuItem>Placas de Video</DropdownMenuItem>
                <DropdownMenuItem>Memorias Ram</DropdownMenuItem>
                <DropdownMenuItem>Placas Madre</DropdownMenuItem>
                <DropdownMenuItem>Almacenamiento</DropdownMenuItem>
                <DropdownMenuItem>Gabinetes</DropdownMenuItem>
                <DropdownMenuItem>Fuentes</DropdownMenuItem>
                <DropdownMenuItem>Monitores</DropdownMenuItem>
                <DropdownMenuItem>Perifericos</DropdownMenuItem>
                <DropdownMenuItem>Refrigeración</DropdownMenuItem>
                <DropdownMenuItem>Otros...</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export default DropDownCategories;
