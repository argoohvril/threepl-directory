"use client";

import Link from "next/link";
import { Provider } from "@/data/providers";
import ProviderLogo from "./ProviderLogo";
import { ArrowUpRight, Tag, Zap, DollarSign, MapPin } from "lucide-react";

interface ProviderCardProps {
  provider: Provider;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const hasPricing = provider.pricing?.pickPack || provider.pricing?.minimums;

  return (
    <Link
      href={`/provider/${provider.id}`}
      onClick={() => sessionStorage.setItem("directoryScrollY", String(window.scrollY))}
      className="group flex flex-col gap-4 rounded-md border border-border bg-card p-6 shadow-sm transition-all duration-150 hover:shadow-md hover:bg-hover"
    >
      {/* Header: logo + name */}
      <div className="flex items-start gap-4">
        <ProviderLogo website={provider.website} name={provider.name} size={48} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="title-md text-card-foreground truncate">{provider.name}</h3>
            <ArrowUpRight
              size={16}
              className="shrink-0 text-icon opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            />
          </div>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {provider.headquarters && (
              <span className="inline-flex items-center gap-1 body-sm text-text-secondary">
                <MapPin size={11} className="text-icon shrink-0" />
                {provider.headquarters.split(",").slice(-2).join(",").trim()}
              </span>
            )}
            {!provider.headquarters && (
              <p className="body-sm text-text-secondary truncate">{provider.website}</p>
            )}
          </div>
        </div>
      </div>

      {/* Best For + Key Feature */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-2">
          <Tag size={13} className="shrink-0 mt-0.5 text-primary" />
          <p className="body-sm text-card-foreground line-clamp-1">
            <span className="text-text-secondary">Best for: </span>
            {provider.bestFor}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <Zap size={13} className="shrink-0 mt-0.5 text-primary" />
          <p className="body-sm text-card-foreground line-clamp-1">
            <span className="text-text-secondary">Key: </span>
            {provider.keyFeature}
          </p>
        </div>
      </div>

      {/* Pricing snippet — only if enriched data available */}
      {hasPricing && (
        <div className="rounded-sm bg-background border border-border px-3 py-2.5 flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 mb-0.5">
            <DollarSign size={12} className="text-primary" />
            <span className="label-xs text-text-secondary uppercase tracking-wide">Pricing</span>
          </div>
          {provider.pricing?.pickPack && (
            <PricingLine label="Pick & Pack" value={provider.pricing.pickPack} />
          )}
          {provider.pricing?.storage && (
            <PricingLine label="Storage" value={provider.pricing.storage} />
          )}
          {provider.pricing?.minimums && (
            <PricingLine label="Minimum" value={provider.pricing.minimums} />
          )}
        </div>
      )}

      {/* Category badge */}
      <div className="mt-auto pt-1 flex items-center justify-between gap-2">
        <span className="label-xs inline-block rounded-sm bg-blue-100 px-2 py-0.5 text-primary truncate">
          {provider.category}
        </span>
        {provider.founded && (
          <span className="label-xs text-text-disabled shrink-0">Est. {provider.founded}</span>
        )}
      </div>
    </Link>
  );
}

function PricingLine({ label, value }: { label: string; value: string }) {
  // Truncate long pricing strings at first sentence/bullet for card display
  const short = value.split(/[·;]/)[0].trim().replace(/\(.*\)/, "").trim();
  return (
    <div className="flex gap-2 items-baseline">
      <span className="label-xs text-text-secondary shrink-0 w-16">{label}</span>
      <span className="body-sm text-card-foreground truncate">{short}</span>
    </div>
  );
}
