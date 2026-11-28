
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import ThreadItem from "./ThreadItem.jsx";

export default function ThreadList() {
  const [page, setPage] = useState(1);

  const {
    data,
    isPending,
    isError,
    error,
    isPlaceholderData,
  } = useQuery({
    queryKey: ["threads", page],
    queryFn: () => getThreads(page),
    placeholderData: (previousData) => previousData,
  });

  if (isPending) return <p className="muted">Loading threads…</p>;

  if (isError) {
    return <p className="error">Could not load threads: {error.message}</p>;
  }

  const { threads, total, hasMore } = data;

  if (!threads || threads.length === 0) {
    return <p className="muted">No threads found.</p>;
  }

  return (
    <>
      <ul className="threads">
        {threads.map((thread) => (
          <ThreadItem key={thread.id} thread={thread} />
        ))}
      </ul>

      <div className="pagination">
        <button
          onClick={() => setPage((oldPage) => Math.max(oldPage - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>

        <span>
          Page {page} · {total} threads
        </span>

        <button
          onClick={() => {
            if (!isPlaceholderData && hasMore) {
              setPage((oldPage) => oldPage + 1);
            }
          }}
          disabled={!hasMore || isPlaceholderData}
        >
          Next
        </button>
      </div>
    </>
  );
}
