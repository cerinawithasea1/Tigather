import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  ArrowLeft, Pencil, CheckCircle2, XCircle, Clock,
  Link2, Thermometer, Hash, Terminal, ShieldAlert, ShieldCheck,
} from 'lucide-react';
import { LLMModel } from '@/app/data/models';

interface ModelDetailProps {
  model: LLMModel;
  onBack: () => void;
  onEdit: (model: LLMModel) => void;
}

function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function ModelDetail({ model, onBack, onEdit }: ModelDetailProps) {
  const isOnline = model.status === 'online';
  const workingTools = model.tools.filter((t) => t.status === 'working').length;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
      {/* Back + header row */}
      <div className="flex items-center justify-between gap-4">
        <Button variant="ghost" size="sm" onClick={onBack} className="-ml-2">
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Dashboard
        </Button>
        <Button size="sm" onClick={() => onEdit(model)}>
          <Pencil className="w-3.5 h-3.5 mr-1.5" />
          Edit Config
        </Button>
      </div>

      {/* Model header card */}
      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4 pb-3">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <span>{model.emoji}</span>
              <span>{model.name}</span>
            </CardTitle>
            <code className="text-sm text-muted-foreground">{model.type}</code>
          </div>
          <Badge
            className={`shrink-0 ${isOnline ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-red-100 text-red-700 border border-red-200'}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isOnline ? 'bg-white' : 'bg-red-500'}`} />
            {isOnline ? 'Online' : 'Offline'}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{model.description}</p>

          <Separator />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Link2 className="w-3 h-3" /> Base URL
              </span>
              <span className="font-mono text-xs truncate">{model.baseUrl}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Thermometer className="w-3 h-3" /> Temperature
              </span>
              <span className="font-semibold">{model.temperature}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Hash className="w-3 h-3" /> Max Tokens
              </span>
              <span className="font-semibold">{model.maxTokens.toLocaleString()}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" /> Last Updated
              </span>
              <span className="font-semibold">{formatRelativeTime(model.lastUpdated)}</span>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">System Prompt Source</p>
              <div className="bg-muted rounded-md px-3 py-2 text-xs font-mono whitespace-pre-wrap">{model.systemPromptNote}</div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Server Log Path</p>
              <div className="bg-muted rounded-md px-3 py-2 text-xs font-mono">{model.serverPath}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tools */}
      <div>
        <h3 className="text-base font-semibold mb-3">
          Tools
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            {workingTools}/{model.tools.length} working
          </span>
        </h3>
        <ScrollArea className="rounded-lg border">
          <div className="divide-y">
            {model.tools.map((tool) => {
              const ok = tool.status === 'working';
              return (
                <div key={tool.id} className="flex items-center gap-4 px-4 py-3">
                  {ok ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-medium">{tool.name}</span>
                      <Badge
                        variant="outline"
                        className={`text-xs ${ok ? 'border-green-300 text-green-700 bg-green-50' : 'border-red-300 text-red-700 bg-red-50'}`}
                      >
                        {ok ? 'working' : 'broken'}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{tool.description}</p>
                  </div>
                  <div className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatRelativeTime(tool.lastPing)}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Commands */}
      <div>
        <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
          <Terminal className="w-4 h-4" />
          Commands
          <span className="text-sm font-normal text-muted-foreground ml-1">({model.commands.length} total)</span>
        </h3>
        <div className="rounded-lg border divide-y">
          {model.commands.map((cmd) => (
            <div key={cmd.name} className="flex items-center gap-4 px-4 py-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <code className="font-mono text-sm font-semibold text-primary">{cmd.name}</code>
                  {cmd.adminOnly ? (
                    <Badge variant="outline" className="text-xs border-amber-300 text-amber-700 bg-amber-50 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> Cerina only
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs border-blue-300 text-blue-700 bg-blue-50 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> anyone
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{cmd.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
