"use client";

import { Users, SearchX, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  search: string;
  onAdd: () => void;
  onClearSearch: () => void;
}

export default function EmptyState({
  search,
  onAdd,
  onClearSearch,
}: EmptyStateProps) {
  const isSearching = search.trim().length > 0;

  return (
    <div className="flex min-h-[300px] flex-col items-center
                    justify-center rounded-lg border p-8 text-center">

      {isSearching ? (
        <SearchX className="mb-4 h-12 w-12 text-muted-foreground" />
      ) : (
        <Users className="mb-4 h-12 w-12 text-muted-foreground" />
      )}

      <h3 className="text-lg font-semibold">
        {isSearching ? "No matching users" : "No users yet"}
      </h3>

      <p className="mb-5 mt-2 text-sm text-muted-foreground">
        {isSearching
          ? "Try searching with a different name or email."
          : "Get started by adding your first user."}
      </p>

      {isSearching ? (
        <Button variant="outline" onClick={onClearSearch}>
          Clear Search
        </Button>
      ) : (
        <Button onClick={onAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      )}

    </div>
  );
}