"use client";

import { use } from "react";
import { providers } from "@/data/providers";
import ProviderLogo from "@/components/ProviderLogo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Tag,
  Zap,
  Layers,
  Globe,
  MapPin,
  CalendarDays,
  Warehouse,
  DollarSign,
  CheckCircle2,
} from "lucide-react";

export default function ProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const provider = providers.find((p) => p.id === Number(id));

  if (!provider) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="title-lg text-foreground mb-2">Provider not found</p>
          <Link href="/" className="body-md text-primary hover:underline">
            Back to directory
          </Link>
        </div>
      </div>
    );
  }

  const sameCategoryProviders = providers.filter(
    (p) => p.categorySlug === provider.categorySlug && p.id !== provider.id
  );

  const hasEnrichedData =
    provider.headquarters ||
    provider.pricing ||
    provider.services?.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border" style={{ backgroundColor: "rgb(9, 35, 50)" }}>
        <div className="wrapper py-4 flex items-center gap-4">
          <Image src="/katana-logo.svg" alt="Katana" width={32} height={32} className="rounded-sm" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 body-md text-white hover:underline"
          >
            <ArrowLeft size={16} />
            Back to directory
          </Link>
        </div>
      </header>

      <div className="wrapper py-8">
        <div className="max-w-4xl flex flex-col gap-8">

          {/* Hero */}
          <div className="flex items-start gap-5">
            <ProviderLogo website={provider.website} name={provider.name} size={72} />
            <div className="flex-1 min-w-0">
              <h1 className="headline-sm text-foreground">{provider.name}</h1>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="label-xs inline-block rounded-sm bg-blue-100 px-2 py-0.5 text-primary">
                  {provider.category}
                </span>
                {provider.founded && (
                  <span className="inline-flex items-center gap-1 label-xs text-text-secondary">
                    <CalendarDays size={12} />
                    Est. {provider.founded}
                  </span>
                )}
              </div>
              {provider.description && (
                <p className="body-md text-text-secondary mt-3 max-w-2xl">
                  {provider.description}
                </p>
              )}
              <div className="flex flex-wrap gap-4 mt-4">
                {provider.headquarters && (
                  <span className="inline-flex items-center gap-1.5 body-sm text-text-secondary">
                    <MapPin size={14} className="text-icon" />
                    {provider.headquarters}
                  </span>
                )}
                {provider.warehouseCount && (
                  <span className="inline-flex items-center gap-1.5 body-sm text-text-secondary">
                    <Warehouse size={14} className="text-icon" />
                    {provider.warehouseCount}
                  </span>
                )}
                <a
                  href={`https://${provider.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 body-sm text-primary hover:underline"
                >
                  <Globe size={14} />
                  {provider.website}
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick facts — always shown */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Tag size={16} className="text-primary" />
                <h2 className="title-sm text-card-foreground">Best For</h2>
              </div>
              <p className="body-md text-card-foreground">{provider.bestFor}</p>
            </div>
            <div className="rounded-md border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={16} className="text-primary" />
                <h2 className="title-sm text-card-foreground">Key Feature</h2>
              </div>
              <p className="body-md text-card-foreground">{provider.keyFeature}</p>
            </div>
          </div>

          {/* Pricing */}
          {provider.pricing && (
            <div className="rounded-md border border-border bg-card shadow-sm overflow-hidden">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
                <DollarSign size={18} className="text-primary" />
                <h2 className="title-md text-card-foreground">Pricing</h2>
              </div>
              <div className="divide-y divide-border">
                {provider.pricing.storage && (
                  <PricingRow label="Storage" value={provider.pricing.storage} />
                )}
                {provider.pricing.pickPack && (
                  <PricingRow label="Pick & Pack" value={provider.pricing.pickPack} />
                )}
                {provider.pricing.receiving && (
                  <PricingRow label="Receiving" value={provider.pricing.receiving} />
                )}
                {provider.pricing.minimums && (
                  <PricingRow label="Minimums" value={provider.pricing.minimums} />
                )}
              </div>
            </div>
          )}

          {/* Services */}
          {provider.services && provider.services.length > 0 && (
            <div className="rounded-md border border-border bg-card shadow-sm overflow-hidden">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
                <CheckCircle2 size={18} className="text-primary" />
                <h2 className="title-md text-card-foreground">Services Offered</h2>
              </div>
              <div className="p-6">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {provider.services.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="shrink-0 mt-0.5 text-success" />
                      <span className="body-md text-card-foreground">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Related providers */}
          {sameCategoryProviders.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Layers size={18} className="text-primary" />
                <h2 className="title-lg text-foreground">
                  More in {provider.category}
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {sameCategoryProviders.slice(0, 6).map((p) => (
                  <Link
                    key={p.id}
                    href={`/provider/${p.id}`}
                    className="flex items-center gap-4 rounded-md border border-border bg-card p-4 shadow-sm transition-colors duration-150 hover:bg-hover"
                  >
                    <ProviderLogo website={p.website} name={p.name} size={32} />
                    <div className="min-w-0">
                      <p className="title-sm text-card-foreground truncate">{p.name}</p>
                      <p className="body-sm text-text-secondary truncate">{p.bestFor}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PricingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 px-6 py-4">
      <span className="label-sm text-text-secondary w-28 shrink-0">{label}</span>
      <span className="body-md text-card-foreground">{value}</span>
    </div>
  );
}
