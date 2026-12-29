import { useScopedData } from "../../../shared/hooks/useScopedData";
import { useCallback } from "react";
import {
  acknowledgeTask,
  createTask,
  deleteTask,
  getMembers,
  getTasks,
  updateTask,
} from "../api/tasksApi";
import { useRealtimeTasks } from "./useRealtimeTasks";
import type { CreateTaskInput, Member, Task, UpdateTaskInput } from "../types";

export type UseTasksResult = {
  tasks: Task[];
  members: Member[];
  loading: boolean;
  error: unknown;
  reload: () => Promise<void>;
  create: (input: CreateTaskInput) => Promise<Task>;
  update: (taskId: string, input: UpdateTaskInput) => Promise<Task>;
  remove: (taskId: string) => Promise<void>;
  acknowledge: (taskId: string) => Promise<void>;
};

export function useTasks(tenantId: string): UseTasksResult {
  const load = useCallback(() => getTasks(tenantId), [tenantId]);
  const loadMembers = useCallback(() => getMembers(tenantId), [tenantId]);
  const { data: tasks, setData: setTasks, loading, error, reload, clear } =
    useScopedData<Task[]>(tenantId, [], load);
  const { data: members, clear: clearMembers, reload: reloadMembers } =
    useScopedData<Member[]>(tenantId, [], loadMembers);
  const invalidate = useCallback(() => {
    clear();
    clearMembers();
  }, [clear, clearMembers]);
  const synchronize = useCallback(() => {
    void reload();
    void reloadMembers();
  }, [reload, reloadMembers]);
  useRealtimeTasks(tenantId, synchronize, invalidate);

  const create = useCallback(async (input: CreateTaskInput): Promise<Task> => {
    const created = await createTask(tenantId, input);
    setTasks((prev) => [...prev, created]);
    return created;
  }, [tenantId, setTasks]);

  const update = useCallback(
    async (taskId: string, input: UpdateTaskInput): Promise<Task> => {
      const updated = await updateTask(tenantId, taskId, input);
      setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
      return updated;
    },
    [tenantId, setTasks],
  );

  const remove = useCallback(async (taskId: string): Promise<void> => {
    await deleteTask(tenantId, taskId);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, [tenantId, setTasks]);

  const acknowledge = useCallback(async (taskId: string): Promise<void> => {
    await acknowledgeTask(tenantId, taskId);
    await reload();
  }, [tenantId, reload]);

  return {
    tasks,
    members,
    loading,
    error,
    reload,
    create,
    update,
    remove,
    acknowledge,
  };
}
