import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, XCircle } from 'lucide-react';
import { LLMModel } from '@/app/data/models';

interface EditModelDialogProps {
  model: LLMModel | null;
  open: boolean;
  onClose: () => void;
  onSave: (updated: LLMModel) => void;
}

export function EditModelDialog({ model, open, onClose, onSave }: EditModelDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [systemPromptNote, setSystemPromptNote] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(4096);
  const [enabledTools, setEnabledTools] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (model) {
      setName(model.name);
      setDescription(model.description);
      setBaseUrl(model.baseUrl);
      setSystemPromptNote(model.systemPromptNote);
      setTemperature(model.temperature);
      setMaxTokens(model.maxTokens);
      setEnabledTools(new Set(model.tools.filter((t) => t.status === 'working').map((t) => t.id)));
    }
  }, [model]);

  if (!model) return null;

  const toggleTool = (toolId: string) => {
    setEnabledTools((prev) => {
      const next = new Set(prev);
      if (next.has(toolId)) next.delete(toolId);
      else next.add(toolId);
      return next;
    });
  };

  const handleSave = () => {
    const updated: LLMModel = {
      ...model,
      name,
      description,
      baseUrl,
      systemPromptNote,
      temperature,
      maxTokens,
      lastUpdated: new Date().toISOString(),
      tools: model.tools.map((t) => ({
        ...t,
        status: enabledTools.has(t.id) ? 'working' : 'broken',
      })),
    };
    onSave(updated);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {model.emoji} Edit — {model.name}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[65vh] pr-2">
          <div className="space-y-5 py-1">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-name">Display Name</Label>
              <input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-desc">Description</Label>
              <Textarea
                id="edit-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="text-sm resize-none"
              />
            </div>

            {/* Base URL */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-url">Base URL (OpenRouter)</Label>
              <input
                id="edit-url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm font-mono ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* System Prompt Note */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-prompt">System Prompt Source Note</Label>
              <Textarea
                id="edit-prompt"
                value={systemPromptNote}
                onChange={(e) => setSystemPromptNote(e.target.value)}
                rows={3}
                className="font-mono text-sm resize-none"
              />
            </div>

            <Separator />

            {/* Temperature */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Temperature</Label>
                <span className="text-sm font-semibold tabular-nums">{temperature.toFixed(2)}</span>
              </div>
              <Slider
                min={0}
                max={2}
                step={0.01}
                value={[temperature]}
                onValueChange={([v]) => setTemperature(v)}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0 — Deterministic</span>
                <span>2 — Creative</span>
              </div>
            </div>

            {/* Max Tokens */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-tokens">Max Tokens</Label>
              <input
                id="edit-tokens"
                type="number"
                value={maxTokens}
                onChange={(e) => setMaxTokens(Number(e.target.value))}
                min={256}
                max={128000}
                step={256}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <Separator />

            {/* Tools */}
            <div className="space-y-2">
              <Label>Tools — enable / disable</Label>
              <div className="space-y-2">
                {model.tools.map((tool) => {
                  const enabled = enabledTools.has(tool.id);
                  return (
                    <div
                      key={tool.id}
                      className="flex items-start gap-3 rounded-md border px-3 py-2.5 cursor-pointer hover:bg-muted/50"
                      onClick={() => toggleTool(tool.id)}
                    >
                      <Checkbox
                        checked={enabled}
                        onCheckedChange={() => toggleTool(tool.id)}
                        className="mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-sm font-medium">{tool.name}</span>
                          {enabled ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-red-400" />
                          )}
                          <Badge
                            variant="outline"
                            className={`text-xs ml-auto ${enabled ? 'border-green-300 text-green-700 bg-green-50' : 'border-red-300 text-red-700 bg-red-50'}`}
                          >
                            {enabled ? 'enabled' : 'disabled'}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{tool.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
