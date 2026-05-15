import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Wrench, ExternalLink, Pencil } from 'lucide-react';
import { LLMModel } from '@/app/data/models';

interface ModelCardProps {
  model: LLMModel;
  onViewDetails: (model: LLMModel) => void;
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

export function ModelCard({ model, onViewDetails, onEdit }: ModelCardProps) {
  const workingTools = model.tools.filter((t) => t.status === 'working').length;
  const isOnline = model.status === 'online';

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex-row items-start justify-between gap-2 pb-2">
        <div className="flex flex-col gap-1 min-w-0">
          <CardTitle className="text-base leading-tight flex items-center gap-1.5">
            <span>{model.emoji}</span>
            <span className="truncate">{model.name}</span>
          </CardTitle>
          <code className="text-xs text-muted-foreground truncate">{model.type}</code>
        </div>
        <Badge
          className={`shrink-0 text-xs ${isOnline ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-red-100 text-red-700 border border-red-200'}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isOnline ? 'bg-white' : 'bg-red-500'}`} />
          {isOnline ? 'Online' : 'Offline'}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 gap-4 pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2">{model.description}</p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
          <span className="flex items-center gap-1">
            <Wrench className="w-3.5 h-3.5" />
            <span>
              <span className="font-semibold text-foreground">{workingTools}</span>/{model.tools.length} tools working
            </span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatRelativeTime(model.lastUpdated)}</span>
          </span>
        </div>

        <div className="flex gap-2 pt-1">
          <Button size="sm" variant="outline" className="flex-1" onClick={() => onViewDetails(model)}>
            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
            View Details
          </Button>
          <Button size="sm" variant="default" className="flex-1" onClick={() => onEdit(model)}>
            <Pencil className="w-3.5 h-3.5 mr-1.5" />
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
