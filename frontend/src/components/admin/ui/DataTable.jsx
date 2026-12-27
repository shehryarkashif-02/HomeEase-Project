// frontend/src/components/admin/ui/DataTable.jsx
import React, { useState, useMemo } from "react";
import { FiSearch, FiChevronUp, FiChevronDown, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { LoadingState, EmptyState, ErrorState } from "./StateViews";

export default function DataTable({
  columns = [],
  data = [],
  loading = false,
  error = null,
  onRetry,
  searchable = true,
  searchPlaceholder = "Search...",
  searchValue,
  onSearchChange,
  filterSlot,
  actionSlot,
  pageSize = 10,
  emptyTitle = "No records found",
  emptyDescription = "Adjust your search or filters to view matching entries.",
  onRowClick,
  rowKey = "id",
}) {
  const [internalSearch, setInternalSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const activeSearch = searchValue !== undefined ? searchValue : internalSearch;

  const handleSearch = (val) => {
    setCurrentPage(1);
    if (onSearchChange) onSearchChange(val);
    else setInternalSearch(val);
  };

  const handleSort = (colKey) => {
    setSortConfig((prev) => ({
      key: colKey,
      direction: prev.key === colKey && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const processedData = useMemo(() => {
    let rows = Array.isArray(data) ? [...data] : [];

    // Client-side search if onSearchChange is not controlling server-side filtering
    if (!onSearchChange && activeSearch.trim()) {
      const q = activeSearch.toLowerCase();
      rows = rows.filter((row) =>
        columns.some((col) => {
          if (!col.accessor) return false;
          const val = typeof col.accessor === "function" ? col.accessor(row) : row[col.accessor];
          return String(val ?? "").toLowerCase().includes(q);
        })
      );
    }

    // Sorting
    if (sortConfig.key) {
      const col = columns.find((c) => c.key === sortConfig.key);
      rows.sort((a, b) => {
        const va = col?.accessor
          ? typeof col.accessor === "function"
            ? col.accessor(a)
            : a[col.accessor]
          : a[sortConfig.key];
        const vb = col?.accessor
          ? typeof col.accessor === "function"
            ? col.accessor(b)
            : b[col.accessor]
          : b[sortConfig.key];
        if (va === vb) return 0;
        if (va == null) return 1;
        if (vb == null) return -1;
        const cmp = typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb));
        return sortConfig.direction === "asc" ? cmp : -cmp;
      });
    }

    return rows;
  }, [data, activeSearch, onSearchChange, sortConfig, columns]);

  const totalPages = Math.max(1, Math.ceil(processedData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pageRows = processedData.slice(startIdx, startIdx + pageSize);

  return (
    <div className="adm-card">
      {(searchable || filterSlot || actionSlot) && (
        <div className="adm-table-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", flex: 1 }}>
            {searchable && (
              <div className="adm-search-box" style={{ minWidth: "240px", maxWidth: "320px", flex: 1 }}>
                <FiSearch />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={activeSearch}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
            )}
            {filterSlot}
          </div>
          {actionSlot && <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>{actionSlot}</div>}
        </div>
      )}

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={onRetry} />
      ) : pageRows.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={col.sortable ? "sortable" : ""}
                      onClick={col.sortable ? () => handleSort(col.key) : undefined}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        {col.header}
                        {col.sortable && sortConfig.key === col.key && (
                          sortConfig.direction === "asc" ? <FiChevronUp /> : <FiChevronDown />
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row, idx) => (
                  <tr
                    key={typeof rowKey === "function" ? rowKey(row) : row[rowKey] ?? idx}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    style={onRowClick ? { cursor: "pointer" } : undefined}
                  >
                    {columns.map((col) => (
                      <td key={col.key}>
                        {col.render
                          ? col.render(row)
                          : typeof col.accessor === "function"
                          ? col.accessor(row)
                          : row[col.accessor]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="adm-pagination">
            <span>
              Showing <strong>{startIdx + 1}</strong>–<strong>{Math.min(startIdx + pageSize, processedData.length)}</strong> of{" "}
              <strong>{processedData.length}</strong> records
            </span>

            <div className="adm-page-btns">
              <button
                type="button"
                className="adm-page-btn"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                <FiChevronLeft />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .slice(Math.max(0, safePage - 3), Math.min(totalPages, safePage + 2))
                .map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`adm-page-btn ${safePage === pageNum ? "active" : ""}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                ))}
              <button
                type="button"
                className="adm-page-btn"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
