"use client";

import { useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MoreHorizontal,
  Plus,
  Search,
  Edit,
  Eye,
  EyeOff,
  Megaphone,
} from "lucide-react";
import type { Product, Category } from "@prisma/client";
import { toast } from "react-hot-toast";
import { CldImage } from "next-cloudinary";
import { notifyProductToSubscribers } from "@/app/actions/notifications/notificationsActions";
import { toggleProduct } from "@/app/actions/products/toggleProductStock";

export default function ProductsPageClient({
  products: initialProducts,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      product.categoryId.toString() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggleStock = async (productId: number) => {
    const res = await toggleProduct(productId);
    if (res.error) {
      toast.error(res.error);
      return;
    }

    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? { ...product, inStock: !product.inStock }
          : product
      )
    );

    toast.success(
      `Producto ${res.inStock ? "activado" : "desactivado"} correctamente`
    );
  };

  const getCategoryName = (categoryId: number) => {
    return categories.find((c) => c.id === categoryId)?.name || "Desconocida";
  };

  const notifyProduct = async (productId: number) => {
    const res = await notifyProductToSubscribers(productId);
    if (res.success) {
      toast.success(`Notificación enviada a ${res.sent} usuarios`);
    } else {
      toast.error(res.error || "Error al enviar la notificación");
    }
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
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
          <Card>
            <CardHeader>
              <CardTitle>Gestión de productos</CardTitle>
              <CardDescription>
                Administra los productos de tu tienda, agrega, edita o
                activa/desactiva productos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 items-center space-x-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos por nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger
                    className="w-[180px]"
                    aria-label="Filtrar productos por categoría"
                  >
                    <SelectValue placeholder="Filtrar por categoría." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {categories.map((category) => (
                      <SelectItem
                        key={category.id}
                        value={category.id.toString()}
                      >
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              {/* Mobile*/}
              <div className="block xl:hidden space-y-4">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className={`p-4 transition-all ${
                      !product.inStock ? "opacity-60 bg-muted/30" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <CldImage
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={60}
                          height={60}
                          className={`rounded-md object-cover transition-all ${
                            !product.inStock ? "grayscale opacity-50" : ""
                          }`}
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <EyeOff className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-semibold ${
                            !product.inStock ? "text-muted-foreground" : ""
                          }`}
                        >
                          {product.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {product.model}
                        </p>
                        <p
                          className={`text-sm ${
                            !product.inStock ? "text-muted-foreground" : ""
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
                          className={`text-sm font-medium ${
                            !product.inStock ? "text-muted-foreground" : ""
                          }`}
                        >
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild aria-label="Opciones">
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/products/${product.id}/edit`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Editar
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => notifyProduct(product.id)}
                            disabled={!product.inStock}
                          >
                            <Megaphone className="mr-2 h-4 w-4" />
                            Publicitar producto
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleToggleStock(product.id)}
                            className={
                              product.inStock
                                ? "text-orange-600"
                                : "text-green-600"
                            }
                          >
                            {product.inStock ? (
                              <>
                                <EyeOff className="mr-2 h-4 w-4" />
                                Desactivar
                              </>
                            ) : (
                              <>
                                <Eye className="mr-2 h-4 w-4" />
                                Activar
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
                    {filteredProducts.map((product) => (
                      <TableRow
                        key={product.id}
                        className={`transition-all ${
                          !product.inStock ? "opacity-60 bg-muted/20" : ""
                        }`}
                      >
                        <TableCell>
                          <div className="relative">
                            <CldImage
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              width={40}
                              height={40}
                              className={`rounded-md object-cover transition-all ${
                                !product.inStock ? "grayscale opacity-50" : ""
                              }`}
                            />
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
                          className={`hidden lg:table-cell ${
                            !product.inStock ? "text-muted-foreground" : ""
                          }`}
                        >
                          {product.manufacturer}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Badge
                              variant={
                                product.inStock ? "secondary" : "outline"
                              }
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
                          className={`hidden sm:table-cell ${
                            !product.inStock ? "text-muted-foreground" : ""
                          }`}
                        >
                          <span className="font-medium">
                            ${product.price.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              asChild
                              aria-label="Mostrar opciones"
                            >
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <Link
                                  href={`/admin/products/${product.id}/edit`}
                                >
                                  <Edit className="mr-2 h-4 w-4" />
                                  Editar
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => notifyProduct(product.id)}
                                disabled={!product.inStock}
                              >
                                <Megaphone className="mr-2 h-4 w-4" />
                                Publicitar producto
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleToggleStock(product.id)}
                                className={
                                  product.inStock
                                    ? "text-orange-600"
                                    : "text-green-600"
                                }
                              >
                                {product.inStock ? (
                                  <>
                                    <EyeOff className="mr-2 h-4 w-4" />
                                    Desactivar
                                  </>
                                ) : (
                                  <>
                                    <Eye className="mr-2 h-4 w-4" />
                                    Activar
                                  </>
                                )}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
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
    </div>
  );
}
