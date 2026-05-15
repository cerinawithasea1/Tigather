import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Clock, AlertTriangle, Ghost } from 'lucide-react';
import { Task, TaskStatus } from '@/app/data/tasks';
import { LLMModel } from '@/app/data/models';

interface TasksViewProps {
  tasks: Task[];
  models: LLMModel[];
}

function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

const STATUS_CONFIG: Record<TaskStatus, { label: string; className: string }> = {
  todo:        { label: 'todo',        className: 'border-gray-300 text-gray-600 bg-gray-50' },
  in_progress: { label: 'in progress', className: 'border-blue-300 text-blue-700 bg-blue-50' },
  done:        { label: 'done',        className: 'border-green-300 text-green-700 bg-green-50' },
  blocked:     { label: 'blocked',     className: 'border-amber-300 text-amber-700 bg-amber-50' },
  ghost:       { label: '👻 ghost',    className: 'border-red-300 text-red-700 bg-red-50' },
};

function TaskRow({ task, botEmoji, botName }: { task: Task; botEmoji: string; botName: string }) {
  const cfg = STATUS_CONFIG[task.status];
  const isGhost = task.status === 'ghost';
  const isBlocked = task.status === 'blocked';
  const daysSinceProgress = task.lastProgressAt
    ? Math.floor((Date.now() - new Date(task.lastProgressAt).getTime()) / 86400000)
    : null;

  return (
    <div className={`px-4 py-3 flex items-start gap-3 ${isGhost ? 'bg-red-50/40' : ''}`}>
      {isGhost ? (
        <Ghost className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
      ) : isBlocked ? (
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
      ) : (
        <span className="w-4 h-4 shrink-0 mt-0.5 flex items-center justify-center">
          <span className={`w-2 h-2 rounded-full ${
            task.status === 'done' ? 'bg-green-500' :
            task.status === 'in_progress' ? 'bg-blue-500' :
            'bg-gray-300'
          }`} />
        </span>
      )}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium">{task.name}</span>
          <Badge variant="outline" className={`text-xs ${cfg.className}`}>{cfg.label}</Badge>
          <span className="text-xs text-muted-foreground ml-auto">
            {botEmoji} {botName}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{task.description}</p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Updated {formatRelativeTime(task.updatedAt)}
          </span>
          {daysSinceProgress !== null && daysSinceProgress >= 3 && (
            <span className="text-red-500 font-medium flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              No progress for {daysSinceProgress}d
            </span>
          )}
          {task.sessionId && (
            <span className="text-muted-foreground/60">session: {task.sessionId}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export function TasksView({ tasks, models }: TasksViewProps) {
  const modelMap = Object.fromEntries(models.map((m) => [m.id, m]));
  const ghostTasks = tasks.filter((t) => t.status === 'ghost');
  const activeTasks = tasks.filter((t) => t.status !== 'ghost' && t.status !== 'done');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  // Group all by bot for the per-bot view
  const byBot = models.map((m) => ({
    model: m,
    tasks: tasks.filter((t) => t.botId === m.id),
  }));

  return (
    <div className="space-y-6">
      {/* Ghost task alert banner */}
      {ghostTasks.length > 0 && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-3">
          <Ghost className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-700">
              {ghostTasks.length} ghost task{ghostTasks.length > 1 ? 's' : ''} detected
            </p>
            <p className="text-xs text-red-600 mt-0.5">
              These tasks have had no progress in 3+ days and may be duplicates or abandoned.
              Check before starting new work on the same topic.
            </p>
          </div>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(
          [
            ['todo', tasks.filter(t => t.status === 'todo').length],
            ['in_progress', tasks.filter(t => t.status === 'in_progress').length],
            ['blocked', tasks.filter(t => t.status === 'blocked').length],
            ['ghost', ghostTasks.length],
            ['done', doneTasks.length],
          ] as [TaskStatus, number][]
        ).map(([status, count]) => {
          const cfg = STATUS_CONFIG[status];
          return (
            <Card key={status}>
              <CardContent className="p-3 text-center">
                <p className="text-2xl font-bold">{count}</p>
                <Badge variant="outline" className={`text-xs mt-1 ${cfg.className}`}>{cfg.label}</Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Per-bot task columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {byBot.map(({ model, tasks: botTasks }) => {
          const sorted = [
            ...botTasks.filter((t) => t.status === 'ghost'),
            ...botTasks.filter((t) => t.status === 'blocked'),
            ...botTasks.filter((t) => t.status === 'in_progress'),
            ...botTasks.filter((t) => t.status === 'todo'),
            ...botTasks.filter((t) => t.status === 'done'),
          ];
          const ghostCount = botTasks.filter((t) => t.status === 'ghost').length;
          return (
            <Card key={model.id} className={ghostCount > 0 ? 'border-red-200' : ''}>
              <CardHeader className="pb-1 flex-row items-center justify-between gap-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <span>{model.emoji}</span>
                  <span>{model.name}</span>
                </CardTitle>
                <div className="flex items-center gap-1">
                  {ghostCount > 0 && (
                    <Badge variant="outline" className="text-xs border-red-300 text-red-700 bg-red-50">
                      <Ghost className="w-3 h-3 mr-1" />{ghostCount} ghost
                    </Badge>
                  )}
                  <span className="text-xs text-muted-foreground">{botTasks.length} tasks</span>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="max-h-80">
                  <div className="divide-y">
                    {sorted.length === 0 ? (
                      <p className="text-xs text-muted-foreground px-4 py-3">No tasks.</p>
                    ) : (
                      sorted.map((task) => (
                        <TaskRow
                          key={task.id}
                          task={task}
                          botEmoji={model.emoji}
                          botName={model.name}
                        />
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* All active (non-done, non-ghost) — flat list for quick scanning */}
      {activeTasks.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Active Tasks — all bots</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {activeTasks.map((task) => {
                const bot = modelMap[task.botId];
                return (
                  <TaskRow
                    key={task.id}
                    task={task}
                    botEmoji={bot?.emoji ?? '?'}
                    botName={bot?.name ?? task.botId}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
