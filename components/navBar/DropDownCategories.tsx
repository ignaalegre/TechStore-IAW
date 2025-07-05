import { getCategories } from "@/app/actions/categories/getCategories";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDownIcon, Gamepad2 } from "lucide-react";
import Link from "next/link";

export async function DropDownCategories() {
  const response = await getCategories();
  const categories = "data" in response ? response.data : [];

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
          <Link href="/products?page=1" className="no-underline text-inherit">
            <DropdownMenuItem>Ver todos</DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Categorías</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="text-muted-foreground">
                {categories ? categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/category?c=${category.slug}&page=1`}
                    className="no-underline text-inherit"
                  >
                    <DropdownMenuItem>{category.name}</DropdownMenuItem>
                  </Link>
                )) : <></>}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default DropDownCategories;
