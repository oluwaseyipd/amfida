"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeSearchForm({ areas }: { areas: readonly string[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) {
      params.set("q", trimmed);
    }
    if (area) {
      params.set("area", area);
    }
    const qs = params.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search off-campus hostels"
      className="flex w-full flex-col gap-3 rounded-card border border-muted bg-surface p-3 sm:flex-row sm:items-end sm:p-4"
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <label
          htmlFor="home-search-query"
          className="text-caption font-semibold text-foreground"
        >
          University or hostel keyword
        </label>
        <input
          id="home-search-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. studio, UNILAG, borehole"
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3.5 text-body text-foreground placeholder:text-foreground-muted transition-colors focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5 sm:w-48">
        <label
          htmlFor="home-search-area"
          className="text-caption font-semibold text-foreground"
        >
          Area
        </label>
        <select
          id="home-search-area"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-body text-foreground transition-colors focus:border-primary"
        >
          <option value="">All areas</option>
          {areas.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <Button type="submit" variant="primary" size="md" className="sm:shrink-0">
        <Search className="h-4 w-4" aria-hidden="true" />
        Search hostels
      </Button>
    </form>
  );
}
