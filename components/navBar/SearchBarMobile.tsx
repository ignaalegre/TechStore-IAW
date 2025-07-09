"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "lucide-react";

export function SearchBarMobile() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() !== "") {
      router.push(`/search?q=${encodeURIComponent(query.trim())}&page=1`);
    }
  };

  return (
    <div className="flex w-full pl-4 pr-2 max-w-sm items-center gap-2">
      <Input
        type="default"
        placeholder="Buscar productos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button type="submit" variant="outline" onClick={(e) => handleSubmit(e)} aria-label="Buscar productos">
        <SearchIcon className="w-4 h-4 text-muted-foreground" />
      </Button>
    </div>
  );
}
export default SearchBarMobile;
