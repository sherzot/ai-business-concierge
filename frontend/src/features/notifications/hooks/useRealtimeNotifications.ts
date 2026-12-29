import { useRealtimeResource } from "../../../shared/hooks/useRealtimeResource";
export function useRealtimeNotifications(
  userId: string | undefined,
  tenantId: string | undefined,
  onUpdate: () => void,
  onClear: () => void = () => {},
) {
  useRealtimeResource(
    "notifications",
    userId ? tenantId : undefined,
    onUpdate,
    onClear,
  );
}
