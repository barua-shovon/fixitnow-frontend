"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Searchbar() {
  // to get the query value into the searchbar
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (value: string) => {
    const params = new URLSearchParams();
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="">
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
        <Input
          defaultValue={
            searchParams.get("search")
              ? searchParams.get("search")?.toString()
              : ""
          }
          onChange={(e) => handleChange(e.target.value)}
          type="search"
          placeholder="Search"
          className="w-full border-1 h-8 text-xl px-8"
        />
      </div>
    </div>
  );
}
