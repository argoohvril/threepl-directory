"use client";

import { useState, useMemo, useEffect } from "react";
import { providers } from "@/data/providers";
import ProviderCard from "@/components/ProviderCard";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import { Package } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("directoryScrollY");
    if (saved) {
      sessionStorage.removeItem("directoryScrollY");
      window.scrollTo({ top: parseInt(saved), behavior: "instant" });
    }
  }, []);

  // IDs pinned to the top in order: Amazon FBA, ShipBob, Amazon Logistics, ShipMonk, Fulfyld
  const FEATURED_IDS = [5, 1, 91, 4, 7];

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const results = providers.filter((p) => {
      if (category && p.categorySlug !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q) ||
        p.keyFeature.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.website.toLowerCase().includes(q)
      );
    });

    // When no search/filter active, pin featured providers to the top
    if (!q && !category) {
      const featured = FEATURED_IDS.map((id) => results.find((p) => p.id === id)).filter(Boolean) as typeof results;
      const rest = results.filter((p) => !FEATURED_IDS.includes(p.id));
      return [...featured, ...rest];
    }

    return results;
  }, [search, category]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border" style={{ backgroundColor: "rgb(9, 35, 50)" }}>
        <div className="wrapper py-6">
          <div className="flex items-center gap-4">
            <Image
              src="/katana-logo.svg"
              alt="Katana"
              width={40}
              height={40}
              className="rounded-sm"
            />
            <div>
              <h1 className="headline-sm text-white">3PL Directory</h1>
              <p className="body-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                100 SMB-Focused 3PL Providers in North America
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Search & Filters — gap-4 between form fields */}
      <section className="wrapper py-8 flex flex-col gap-4">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter selected={category} onChange={setCategory} />
      </section>

      {/* Results count */}
      <div className="wrapper pb-2">
        <p className="label-sm text-text-secondary">
          {filtered.length} provider{filtered.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Grid — gap-4 between related items */}
      <main className="wrapper pb-12">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Package size={48} className="text-icon mb-4" />
            <p className="title-md text-foreground mb-1">No providers found</p>
            <p className="body-md text-text-secondary">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
