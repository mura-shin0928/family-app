import { getIsAppAdmin, requireFamilyMember } from "@/features/auth/guard";
import { getChildren } from "@/features/children/queries";
import { getPurchaseLocations } from "@/features/purchase-locations/queries";
import { KeyboardAwareShell } from "@/features/tasks/components/KeyboardAwareShell";
import { TaskListScreen } from "@/features/tasks/components/TaskListScreen";
import { getTasks } from "@/features/tasks/queries";
import { AppHeader } from "../AppHeader";

export default async function TasksPage() {
  const { member } = await requireFamilyMember();
  // 互いに依存しないため並行して取得し、往復レイテンシを重ねない。
  const [tasks, isAppAdmin, locations, children] = await Promise.all([
    getTasks(member.familyId),
    getIsAppAdmin(),
    getPurchaseLocations(member.familyId),
    getChildren(member.familyId),
  ]);

  return (
    <KeyboardAwareShell>
      <AppHeader
        inFlow
        title="タスク"
        displayName={member.displayName}
        isAppAdmin={isAppAdmin}
      />
      <TaskListScreen
        initialTasks={tasks}
        familyId={member.familyId}
        locations={locations}
        familyChildren={children}
      />
    </KeyboardAwareShell>
  );
}
