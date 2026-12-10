"use client";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Searchbar from "./Searchbar";
import CategoryFilter from "./CategoryFilter";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function ServiceFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const updateParams = (changes: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(changes).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    console.log(params, "pa");

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="space-y-4 rounded-xl border p-4">
      <div className="grid gap-4 md:grid-cols-3">
        {/* Name search */}
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Searchbar />
        </div>

        {/* Category */}
        <CategoryFilter />

        {/* Price range */}
        <div className="space-y-2">
          <Label htmlFor="minPrice">Price (৳)</Label>
          <div className="flex gap-2">
            <Input
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              id="minPrice"
              name="minPrice"
              type="number"
              min={0}
              placeholder="Min"
            />
            <Input
              name="maxPrice"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              type="number"
              min={0}
              placeholder="Max"
              aria-label="Maximum price"
            />
            <Button
              onClick={() => {
                updateParams({
                  minPrice: minPrice || null,
                  maxPrice: maxPrice || null,
                });
              }}
              type="button"
            >
              Apply
            </Button>
          </div>
        </div>
      </div>

      {/* TODO: show only when a filter is active */}
      <Button type="button" variant="ghost" size="sm">
        <X className="size-4" />
        Clear filters
      </Button>
    </div>
  );
}

// {/* Category */}
//       <div className="space-y-2">
//         <Label>Category</Label>
//         <Select
//           // value={}
//         >
//           <SelectTrigger className="w-full">
//             <SelectValue placeholder="All categories" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">All categories</SelectItem>
//             {/* TODO: replace these with real categories */}
//             {/* <SelectItem value="plumbing">Plumbing</SelectItem>
//             <SelectItem value="electrical">Electrical</SelectItem>
//             <SelectItem value="cleaning">Cleaning</SelectItem> */}
//             {categoryList.map((c) => (
//               <SelectItem key={c} value="electrical">{c}</SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>
