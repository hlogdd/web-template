import { Spin } from "antd";
import { useEffect, useState, useCallback, useRef } from "react";
import { delay } from "../utils/common";

interface UseInfiniteSelectOptionsProps<T> {
  fetchFn: (page: number) => Promise<T[]>;
  pageSize?: number;
}

export function useInfiniteSelectOptions<T extends { label: string; value: string }>({ fetchFn, pageSize = 10 }: UseInfiniteSelectOptionsProps<T>) {
  const [options, setOptions] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const isFirstLoad = useRef(false);

  const loadPage = useCallback(
    async (pageNum: number) => {
      if (loading || !hasMore) return;
      setLoading(true);
      await delay(1500);
      try {
        const newData = await fetchFn(pageNum);
        setOptions((prev) => [...prev, ...newData]);
        if (newData.length < pageSize) setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    [fetchFn, loading, hasMore, pageSize]
  );

  const handleScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
    const target = e.currentTarget;
    if (hasMore && !loading && target.scrollTop + target.clientHeight >= target.scrollHeight - 10) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadPage(nextPage);
    }
  };

  // Chỉ gọi loadPage(1) đúng 1 lần
  useEffect(() => {
    if (!isFirstLoad.current) {
      isFirstLoad.current = true;
      loadPage(1);
    }
  }, [loadPage]);

  const displayOptions = [...options, ...(loading && page > 1 ? [{ label: <Spin size="small" />, value: "__loading" }] : [])];

  return {
    options: displayOptions,
    loadingFirstPage: loading && page === 1,
    handleScroll,
  };
}

export const useSelectOptions = (fetchFn: (page: number) => Promise<{ label: string; value: string }[]>) => useInfiniteSelectOptions<{ label: string; value: string }>({ fetchFn });
