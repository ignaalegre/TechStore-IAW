"use client"
import { Category } from "@prisma/client";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { ChevronDown, ChevronUp, Gamepad2, MenuIcon } from "lucide-react";
import SearchBarMobile from "./SearchBarMobile";
import Link from "next/link";
import { SessionRelatedMobile } from "./sessionRelated/SessionRelatedMobile";

export function MobileNavbarClient({ categories }: { categories: Category[] }) {
    const [showCategories, setShowCategories] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    return (
        <Sheet open={showMobileMenu} onOpenChange={setShowMobileMenu}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Desplegar menú">
                    <MenuIcon className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className=" w-[300px]  ">
                <SheetHeader>
                    <SheetTitle className="text-muted-foreground text-2xl text-center font-mono">
                        TechStore
                    </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-6">
                    <SearchBarMobile />
                    <div>
                        <Button
                            variant="ghost"
                            className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono w-full"
                            onClick={() => setShowCategories(!showCategories)}
                        >
                            <Gamepad2 className="w-4 h-4" />
                            Productos
                            {!showCategories ? <ChevronDown /> : <ChevronUp />}
                        </Button>
                        {showCategories && (
                            <div className="ml-8 mt-2 flex flex-col gap-4">
                                {categories.map((category) => (
                                    <Link
                                        key={category.id}
                                        href={`/category?c=${category.slug}&page=1`}
                                        className="text-sm text-muted-foreground hover:underline"
                                    >
                                        {category.name}
                                    </Link>
                                ))}
                                <Link
                                    href="/products?page=1"
                                    className="text-sm text-muted-foreground hover:underline"
                                >
                                    Ver todos
                                </Link>
                            </div>
                        )}
                    </div>

                    <SessionRelatedMobile />
                </nav>
            </SheetContent>
        </Sheet>
    )
}