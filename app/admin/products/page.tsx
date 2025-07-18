import { getCategories } from "@/app/actions/categories/getCategories";
import { getProducts } from "@/app/actions/products/getProducts";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { EyeOff, Plus } from "lucide-react";
import ProductSearchFilterPagination from "@/components/dashboardPage/productsPage/ProductSearchFilterPagination";
import { Card, CardContent } from "@/components/ui/card";
import ProductImageAdmin from "@/components/dashboardPage/productsPage/ProductImageAdmin";
import { Badge } from "@/components/ui/badge";
import ProductDropdownMenu from "@/components/dashboardPage/productsPage/ProductDropdownMenu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata = {
  title: "TechStore - Manejar Productos",
  description: "Panel de control de productos",
};
export default async function ProductsPage(props: { searchParams: Promise<{ category?: string, page?: string, q?: string }> }) {
  const searchParams = await props.searchParams;
  const categoryId = searchParams.category ? searchParams.category : "all";
  const page = searchParams.page ? parseInt(searchParams.page, 10) : 1;
  const q = searchParams.q ? searchParams.q : "";

  let req;
  if (categoryId == "all") {
    req = { page, name: q }
  } else {
    req = { categoryId: Number(categoryId), page, name: q }
  }

  const [categoriesRes, productsRes] = await Promise.all([
    getCategories(),
    getProducts(req),
  ]);

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  if ("error" in productsRes) {
    return <div className="p-8">Error: {productsRes.error}</div>;
  }

  const categories = "data" in categoriesRes ? categoriesRes.data : [];
  const products = "data" in productsRes ? productsRes.data : [];

  const getCategoryName = (categoryId: number) => {
    return categories.find((c) => c.id === categoryId)?.name || "Desconocida";
  };

  return (
    <div className="flex flex-col">
      <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
        <div className="w-full flex-1">
          <h1 className="text-lg font-light font-mono text-muted-foreground md:text-2xl">
            Productos
          </h1>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">
            <Plus className="mr-2 h-4 w-4" />
            Añadir Producto
          </Link>
        </Button>
      </header>

      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        <ProductSearchFilterPagination categories={categories} pagination={productsRes.pagination} />
        <Card>
          <CardContent className="p-0">
            {/* Mobile*/}
            <div className="block xl:hidden space-y-4">
              {products.map((product) => (
                <Card
                  key={product.id}
                  className={`p-4 transition-all ${!product.inStock ? "opacity-60 bg-muted/30" : ""
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <ProductImageAdmin product={product} />
                      {!product.inStock && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <EyeOff className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p
                        className={`font-semibold ${!product.inStock ? "text-muted-foreground" : ""
                          }`}
                      >
                        {product.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {product.model}
                      </p>
                      <p
                        className={`text-sm ${!product.inStock ? "text-muted-foreground" : ""
                          }`}
                      >
                        {product.manufacturer}
                      </p>
                      <p className="text-sm">
                        <Badge
                          variant={product.inStock ? "secondary" : "outline"}
                          className={!product.inStock ? "opacity-60" : ""}
                        >
                          {getCategoryName(product.categoryId)}
                        </Badge>
                        {!product.inStock && (
                          <Badge variant="destructive" className="ml-2">
                            Inactivo
                          </Badge>
                        )}
                      </p>
                      <p
                        className={`text-sm font-medium ${!product.inStock ? "text-muted-foreground" : ""
                          }`}
                      >
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    <ProductDropdownMenu product={product} />
                  </div>
                </Card>
              ))}
            </div>

            {/* Vista de tabla para desktop */}
            <div className="hidden xl:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">Imagen</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead className="hidden lg:table-cell">
                      Fabricante
                    </TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Precio
                    </TableHead>
                    <TableHead className="w-[70px]">Gestionar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow
                      key={product.id}
                      className={`transition-all ${!product.inStock ? "opacity-60 bg-muted/20" : ""
                        }`}
                    >
                      <TableCell>
                        <div className="relative">
                          <ProductImageAdmin product={product} />
                          {!product.inStock && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <EyeOff className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        <div>
                          <p
                            className={
                              !product.inStock ? "text-muted-foreground" : ""
                            }
                          >
                            {product.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {product.model}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell
                        className={`hidden lg:table-cell ${!product.inStock ? "text-muted-foreground" : ""
                          }`}
                      >
                        {product.manufacturer}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Badge
                            variant={product.inStock ? "secondary" : "outline"}
                            className={!product.inStock ? "opacity-60" : ""}
                          >
                            {getCategoryName(product.categoryId)}
                          </Badge>
                          {!product.inStock && (
                            <Badge variant="destructive">Inactivo</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell
                        className={`hidden sm:table-cell ${!product.inStock ? "text-muted-foreground" : ""
                          }`}
                      >
                        <span className="font-medium">
                          ${product.price.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <ProductDropdownMenu product={product} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
