import { useState } from "react";
import type { MouseEvent } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationStatus,
} from "@/components/ui/pagination";

const total = 9;

/** The pages to show: the first, the last, and the pages around the current one. */
const pagesAround = (page: number): (number | "gap")[] => {
  if (page <= 4) {
    return [1, 2, 3, 4, 5, "gap", total];
  }

  if (page >= total - 3) {
    return [1, "gap", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, "gap", page - 1, page, page + 1, "gap", total];
};

export const Demo = () => {
  const [page, setPage] = useState(2);

  // A real app links to each page. The demo stays on this page instead.
  const goTo = (next: number) => (event: MouseEvent) => {
    event.preventDefault();
    setPage(next);
  };

  return (
    <Pagination aria-label="Lesson pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={`?page=${page - 1}`}
            disabled={page === 1}
            onClick={goTo(page - 1)}
          />
        </PaginationItem>
        {pagesAround(page).map((item, index) => (
          <PaginationItem key={item === "gap" ? `gap-${index}` : item}>
            {item === "gap" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={`?page=${item}`}
                isActive={item === page}
                onClick={goTo(item)}
              >
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationStatus page={page} total={total} />
        <PaginationItem>
          <PaginationNext
            href={`?page=${page + 1}`}
            disabled={page === total}
            onClick={goTo(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
