import { useScopedData } from "../../../shared/hooks/useScopedData";
import { useCallback, useEffect, useState } from "react";
import { getInboxItems } from "../api/inboxApi";
import { useRealtimeInbox } from "./useRealtimeInbox";
import type { InboxFilter, InboxItem } from "../types";

export type UseInboxResult = {
  items: InboxItem[];
  filteredItems: InboxItem[];
  filter: InboxFilter;
  setFilter: (f: InboxFilter) => void;
  selectedItem: InboxItem | null;
  setSelectedItem: (item: InboxItem | null) => void;
  loading: boolean;
  error: unknown;
  reload: () => Promise<void>;
};

export function useInbox(tenantId: string): UseInboxResult {
  const [filter, setFilter] = useState<InboxFilter>("all");
  const [selectedItem, setSelectedItem] = useState<InboxItem | null>(null);
  const load = useCallback(() => getInboxItems(tenantId), [tenantId]);
  const { data: items, loading, error, reload, clear } = useScopedData<
    InboxItem[]
  >(tenantId, [], load);
  const invalidate = useCallback(() => {
    clear();
    setSelectedItem(null);
  }, [clear]);
  useRealtimeInbox(tenantId, reload, invalidate);
  useEffect(() => {
    setSelectedItem((prev) =>
      items.find((item) => item.id === prev?.id) ?? items[0] ?? null
    );
  }, [items]);

  const filteredItems = filter === "all"
    ? items
    : items.filter((item) => item.category === filter);

  return {
    items,
    filteredItems,
    filter,
    setFilter,
    selectedItem: items.find((item) => item.id === selectedItem?.id) ?? null,
    setSelectedItem,
    loading,
    error,
    reload,
  };
}
