import { ChevronRight, Search } from "lucide-react";

export default function ContentToolbar({ pageLabel, search, onSearchChange, t = () => "" }) {
  return (
    <div className="content-toolbar">
      <span className="breadcrumb">
        {t("toolbar.home") || "Home"} <ChevronRight size={14} aria-hidden="true" /> {pageLabel}
      </span>

      <label className="search-box">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("toolbar.search") || "Find a learning adventure..."}
          aria-label={t("toolbar.searchLabel") || "Search learning areas"}
        />
      </label>
    </div>
  );
}
