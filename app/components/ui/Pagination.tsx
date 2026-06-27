"use client";

import { useCatalog } from "@/app/context/Catalogcontext";

export function Pagination() {
  const { filters, totalPages, changePage } = useCatalog();
  const { page } = filters;

  const pages = Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
    const start = Math.max(1, Math.min(page - 3, totalPages - 6));
    return start + i;
  });

  return (
    <nav className="pagination">
      <button disabled={page <= 1} onClick={() => changePage(page - 1)}>
        Previous
      </button>
      {pages.map((n: number) => (
        <div
          key={n}
          className={page === n ? "page-number active" : "page-number"}
          onClick={() => changePage(n)}
        >
          {n}
        </div>
      ))}
      <button disabled={page >= totalPages} onClick={() => changePage(page + 1)}>
        Next
      </button>
    </nav>
  );
}