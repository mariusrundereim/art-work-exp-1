import Select from "@/components/ui/Select";
import Toggle from "@/components/ui/Toggle";
import {
  ARTWORK_SORT_OPTIONS,
  type ArtworkSortField,
  type SortOrder,
} from "@/lib/utils/artwork-sort";

type ArtworksSortBarProps = {
  sortField: ArtworkSortField;
  sortOrder: SortOrder;
  onSortFieldChange: (value: string) => void;
  onSortOrderChange: (isAsc: boolean) => void;
};

export default function ArtworksSortBar({
  sortField,
  sortOrder,
  onSortFieldChange,
  onSortOrderChange,
}: ArtworksSortBarProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        Sort by
      </span>
      <Select
        value={sortField}
        onChange={(e) => onSortFieldChange(e.target.value)}
      >
        {ARTWORK_SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
      <Toggle
        value={sortOrder === "asc"}
        onChange={onSortOrderChange}
        labelA="DESC"
        labelB="ASC"
      />
    </div>
  );
}
