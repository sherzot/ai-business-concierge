import { useRealtimeResource } from "../../../shared/hooks/useRealtimeResource";
export function useRealtimeInbox(
  tenantId: string | undefined,
  onUpdate: () => void,
  onClear: () => void = () => {},
) {
  useRealtimeResource("inbox", tenantId, onUpdate, onClear);
}
