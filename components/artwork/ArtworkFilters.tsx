"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import FilterChip from "@/components/ui/FilterChip";

export type ArtworkFilterValues = {
  search: string;
  medium: string;
  location: string;
  owner: string;
};

type ArtworkFiltersProps = {
  values: ArtworkFilterValues;
  mediumOptions: string[];
  locationOptions: string[];
  ownerOptions: string[];
  onChange: (nextValues: ArtworkFilterValues) => void;
  onReset: () => void;
};

function hasActiveFilters(values: ArtworkFilterValues): boolean {
  return Object.values(values).some((v) => v !== "");
}

function buildChips(
  values: ArtworkFilterValues,
  onChange: (v: ArtworkFilterValues) => void,
) {
  return [
    values.search
      ? {
          key: "search",
          label: values.search,
          onRemove: () => onChange({ ...values, search: "" }),
        }
      : null,
    values.medium
      ? {
          key: "medium",
          label: values.medium,
          onRemove: () => onChange({ ...values, medium: "" }),
        }
      : null,
    values.location
      ? {
          key: "location",
          label: values.location,
          onRemove: () => onChange({ ...values, location: "" }),
        }
      : null,
    values.owner
      ? {
          key: "owner",
          label: values.owner,
          onRemove: () => onChange({ ...values, owner: "" }),
        }
      : null,
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[];
}

export default function ArtworkFilters({
  values,
  mediumOptions,
  locationOptions,
  ownerOptions,
  onChange,
  onReset,
}: ArtworkFiltersProps) {
  const [isOpen, setIsOpen] = useState(true);

  const isActive = hasActiveFilters(values);
  const chips = buildChips(values, onChange);

  return (
    <section aria-labelledby="artwork-filters-heading">
      <div className="flex flex-wrap items-center gap-3">
        {/* Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="artwork-filters-panel"
          aria-label={isOpen ? "Collapse filters" : "Expand filters"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:bg-slate-50"
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              isOpen && "rotate-180",
            )}
          />
        </button>

        {/* Title */}
        <h2
          id="artwork-filters-heading"
          className="text-3xl font-semibold text-slate-900"
        >
          Filter artworks
        </h2>

        {/* Active chips — visible only when collapsed */}
        {!isOpen && isActive && (
          <div className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <FilterChip
                key={chip.key}
                label={chip.label}
                onRemove={chip.onRemove}
              />
            ))}
          </div>
        )}

        {/* Reset — pushed to far right, always visible */}
        <Button
          variant="outline"
          onClick={onReset}
          disabled={!isActive}
          aria-label="Reset artwork filters"
          className="ml-auto min-h-9 px-4 py-1.5 text-sm font-medium"
        >
          Reset filters
        </Button>
      </div>

      {/* Filter fields */}
      {isOpen && (
        <div
          id="artwork-filters-panel"
          className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Search</span>
            <Input
              type="search"
              value={values.search}
              onChange={(e) => onChange({ ...values, search: e.target.value })}
              placeholder="Search title or artist"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Medium</span>
            <Select
              value={values.medium}
              onChange={(e) => onChange({ ...values, medium: e.target.value })}
            >
              <option value="">All media</option>
              {mediumOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700 ">
              Location
            </span>
            <Select
              value={values.location}
              onChange={(e) =>
                onChange({ ...values, location: e.target.value })
              }
            >
              <option value="">All locations</option>
              {locationOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Owner</span>
            <Select
              value={values.owner}
              onChange={(e) => onChange({ ...values, owner: e.target.value })}
            >
              <option value="">All owners</option>
              {ownerOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          </label>
        </div>
      )}
    </section>
  );
}
