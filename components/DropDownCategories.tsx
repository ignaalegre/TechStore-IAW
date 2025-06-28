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
                <DropdownMenuItem>
                  <Link
                    href="/category?c=procesadores&page=1"
                    className=" no-underline text-inherit"
                  >
                    Procesadores
                  </Link>
                </DropdownMenuItem>
                <Link
                  href="/category?c=placas-de-video&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Placas de Video</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=memorias-ram&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Memorias Ram</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=placas-madre&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Placas Madre</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=almacenamiento&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Almacenamiento</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=gabinetes&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Gabinetes</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=fuentes&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Fuentes</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=monitores&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Monitores</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=perifericos&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Perifericos</DropdownMenuItem>
                </Link>
                <Link
                  href="/category?c=refrigeracion&page=1"
                  className="no-underline text-inherit"
                >
                  <DropdownMenuItem>Refrigeración</DropdownMenuItem>
                </Link>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export default DropDownCategories;
