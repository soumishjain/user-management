"use client";

import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface UserToolbarProps {
  search: string;
  sortDir: "asc" | "desc";
  onSearch: (value: string) => void;
  onSort: (value: "asc" | "desc") => void;
  onAdd: () => void;
}

export default function UserToolbar({
  search,
  sortDir,
  onSearch,
  onSort,
  onAdd,
}: UserToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4
                           -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <Select
        value={sortDir}
        onValueChange={(value) =>
          onSort(value as "asc" | "desc")
        }
      >
        <SelectTrigger className="w-full sm:w-[160px]">
          <SelectValue placeholder="Sort by name" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="asc">Name: A-Z</SelectItem>
          <SelectItem value="desc">Name: Z-A</SelectItem>
        </SelectContent>
      </Select>

      <Button onClick={onAdd}>
        <Plus className="mr-2 h-4 w-4" />
        Add User
      </Button>

    </div>
  );
}