import { useRealtimeResource } from "../../../shared/hooks/useRealtimeResource";
export function useRealtimeTasks(
  tenantId: string | undefined,
  onUpdate: () => void,
  onClear: () => void = () => {},
) {
  useRealtimeResource("tasks", tenantId, onUpdate, onClear);
}
