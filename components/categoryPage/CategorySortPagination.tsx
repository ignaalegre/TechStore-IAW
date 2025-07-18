'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { ChevronDown, ChevronUp, AArrowDown, AArrowUp } from 'lucide-react';
import { useCallback } from 'react';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../ui/pagination';

type Props = {
    categorySlug: string;
    pagination: {
        currentPage: number;
        totalPages: number;
    };
    currentSort: string;
};

export default function CategorySortPagination({ categorySlug, pagination, currentSort }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSortChange = useCallback(
        (value: string) => {
            const params = new URLSearchParams(searchParams);
            params.set("c", categorySlug);
            params.set("sort", value);
            params.set("page", "1"); // reset page on sort change
            router.push(`?${params.toString()}`);
        },
        [router, searchParams, categorySlug]
    );

    return (
        <div className="flex flex-col gap-4 items-center w-full max-w-5xl mb-4">
            {/* Ordenamiento */}
            <div className="flex md:justify-end justify-center w-full">
                <span className="text-gray-600 mt-2 dark:text-gray-400 mr-2 font-light text-sm">
                    Ordenar por:
                </span>
                <Select value={currentSort} onValueChange={handleSortChange}>
                    <SelectTrigger className="w-[180px]" aria-label="Ordenar productos">
                        <SelectValue placeholder="Seleccionar orden" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="name-asc">
                            Nombre <AArrowDown className="inline ml-2 w-4 h-4" />
                        </SelectItem>
                        <SelectItem value="name-desc">
                            Nombre <AArrowUp className="inline ml-2 w-4 h-4" />
                        </SelectItem>
                        <SelectItem value="price-asc">
                            Menor Precio <ChevronDown className="inline ml-2 w-4 h-4" />
                        </SelectItem>
                        <SelectItem value="price-desc">
                            Mayor Precio <ChevronUp className="inline ml-2 w-4 h-4" />
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Paginación */}
            <Pagination className="mt-6">
                <PaginationContent>
                    {pagination.currentPage > 1 && (
                        <PaginationItem>
                            <PaginationPrevious
                                href={`?c=${categorySlug}&sort=${currentSort}&page=${pagination.currentPage - 1}`}
                            />
                        </PaginationItem>
                    )}

                    {Array.from({ length: pagination.totalPages }, (_, index) => {
                        const page = index + 1;
                        return (
                            <PaginationItem key={page}>
                                <PaginationLink
                                    href={`?c=${categorySlug}&sort=${currentSort}&page=${page}`}
                                    isActive={pagination.currentPage === page}
                                >
                                    {page}
                                </PaginationLink>
                            </PaginationItem>
                        );
                    })}

                    {pagination.totalPages > 5 && <PaginationEllipsis />}

                    {pagination.currentPage < pagination.totalPages && (
                        <PaginationItem>
                            <PaginationNext
                                href={`?c=${categorySlug}&sort=${currentSort}&page=${pagination.currentPage + 1}`}
                            />
                        </PaginationItem>
                    )}
                </PaginationContent>
            </Pagination>
        </div>
    );
}
