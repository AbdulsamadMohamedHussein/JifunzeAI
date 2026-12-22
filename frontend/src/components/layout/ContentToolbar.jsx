import { ChevronRight, Search } from "lucide-react";

export default function ContentToolbar({ pageLabel, search, onSearchChange }) {
  return (
    <div className="content-toolbar">
      <span className="breadcrumb">
        Home <ChevronRight size={14} aria-hidden="true" /> {pageLabel}
      </span>

      <label className="search-box">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Find a learning adventure..."
          aria-label="Search learning areas"
        />
      </label>
    </div>
  );
}
