"use client"
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export function SearchButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() !== "") {
      router.push(`/search?q=${encodeURIComponent(query.trim())}&page=1`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 relative">
      <AnimatePresence>
        {open && (
          <motion.input
            type="text"
            placeholder=" Buscar productos..."
            className="p-2 border text-muted-foreground text-sm bg-white  rounded-3xl h-8"
            initial={{ opacity: 0, x: 50, width: 0 }}
            animate={{ opacity: 1, x: 0, width: "16rem" }}
            exit={{ opacity: 0, x: 50, width: 0 }}
            transition={{ duration: 0.3 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
      </AnimatePresence>
      <Button
        variant="ghost"
        className="flex text-muted-foreground items-center gap-2"
        onClick={() => setOpen(!open)}
        aria-label="Buscar productos"
      >
        <SearchIcon />
      </Button>
    </form>
  );
}
export default SearchButton;
