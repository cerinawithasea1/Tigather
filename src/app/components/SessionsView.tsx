import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Clock, Wrench, FileText, AlertTriangle, CheckCircle2, XCircle, Zap } from 'lucide-react';
import { AgenticSession } from '@/app/data/sessions';
import { LLMModel } from '@/app/data/models';

interface SessionsViewProps {
  sessions: AgenticSession[];
  models: LLMModel[];
}

function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatDuration(secs: number): string {
  if (secs < 60) return `${secs}s`;
  return `${Math.floor(secs / 60)}m ${secs % 60}s`;
}

const SESSION_TYPE_COLORS: Record<string, string> = {
  work: 'bg-blue-100 text-blue-700 border-blue-200',
  creativity: 'bg-purple-100 text-purple-700 border-purple-200',
  maintenance: 'bg-gray-100 text-gray-700 border-gray-200',
  dev: 'bg-amber-100 text-amber-700 border-amber-200',
  standup: 'bg-teal-100 text-teal-700 border-teal-200',
};

function StatusIcon({ status }: { status: AgenticSession['status'] }) {
  if (status === 'completed') return <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />;
  if (status === 'timed_out') return <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />;
  return <XCircle className="w-4 h-4 text-red-500 shrink-0" />;
}

export function SessionsView({ sessions, models }: SessionsViewProps) {
  const modelMap = Object.fromEntries(models.map((m) => [m.id, m]));
  const sorted = [...sessions].sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime());

  const totalCompleted = sessions.filter((s) => s.status === 'completed').length;
  const totalTimedOut = sessions.filter((s) => s.status === 'timed_out').length;
  const totalIter = sessions.reduce((acc, s) => acc + s.iterations, 0);

  return (
    <div className="space-y-6">
      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Sessions', value: sessions.length, icon: <Zap className="w-4 h-4" /> },
          { label: 'Completed', value: totalCompleted, icon: <CheckCircle2 className="w-4 h-4 text-green-500" /> },
          { label: 'Timed Out', value: totalTimedOut, icon: <AlertTriangle className="w-4 h-4 text-amber-500" /> },
          { label: 'Tool Calls Total', value: totalIter, icon: <Wrench className="w-4 h-4" /> },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="text-muted-foreground">{stat.icon}</div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Session list */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Session History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="max-h-[520px]">
            <div className="divide-y">
              {sorted.map((sess) => {
                const bot = modelMap[sess.botId];
                return (
                  <div key={sess.id} className="px-4 py-3 flex items-start gap-3">
                    <StatusIcon status={sess.status} />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium">
                          {bot?.emoji} {bot?.name ?? sess.botId}
                        </span>
                        <Badge variant="outline" className={`text-xs ${SESSION_TYPE_COLORS[sess.type] ?? ''}`}>
                          {sess.type}
                        </Badge>
                        {sess.status === 'timed_out' && (
                          <Badge variant="outline" className="text-xs border-amber-300 text-amber-700 bg-amber-50">
                            ⏱ timed out
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground ml-auto flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatRelativeTime(sess.startedAt)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{sess.summary}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {sess.iterations} iters · {formatDuration(sess.durationSecs)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Wrench className="w-3 h-3" />
                          {sess.toolsUsed.slice(0, 4).join(', ')}{sess.toolsUsed.length > 4 ? ` +${sess.toolsUsed.length - 4}` : ''}
                        </span>
                        {sess.filesChanged.length > 0 && (
                          <span className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {sess.filesChanged.slice(0, 2).join(', ')}{sess.filesChanged.length > 2 ? ` +${sess.filesChanged.length - 2}` : ''}
                          </span>
                        )}
                        <span className="text-muted-foreground/60">via {sess.source}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
