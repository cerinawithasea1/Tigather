'use client';

import '@/index.css';
import { useState } from 'react';
import { INITIAL_MODELS, LLMModel } from '@/app/data/models';
import { INITIAL_SESSIONS } from '@/app/data/sessions';
import { INITIAL_TASKS } from '@/app/data/tasks';
import { Navbar } from '@/app/components/Navbar';
import { ModelCard } from '@/app/components/ModelCard';
import { ModelDetail } from '@/app/components/ModelDetail';
import { EditModelDialog } from '@/app/components/EditModelDialog';
import { SessionsView } from '@/app/components/SessionsView';
import { TasksView } from '@/app/components/TasksView';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

function App() {
  const [models, setModels] = useState<LLMModel[]>(INITIAL_MODELS);
  const [selectedModel, setSelectedModel] = useState<LLMModel | null>(null);
  const [editingModel, setEditingModel] = useState<LLMModel | null>(null);
  const [activeTab, setActiveTab] = useState<string>('models');
  const { toast } = useToast();

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedModel(null);
  };

  const handleViewDetails = (model: LLMModel) => setSelectedModel(model);
  const handleEdit = (model: LLMModel) => setEditingModel(model);

  const handleSave = (updated: LLMModel) => {
    setModels((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    if (selectedModel?.id === updated.id) setSelectedModel(updated);
    setEditingModel(null);
    toast({
      title: 'Configuration saved',
      description: `${updated.name} has been updated successfully.`,
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar models={models} activeTab={selectedModel ? 'models' : activeTab} onTabChange={handleTabChange} />

      {activeTab === 'models' && selectedModel ? (
        <ModelDetail model={selectedModel} onBack={() => setSelectedModel(null)} onEdit={handleEdit} />
      ) : activeTab === 'models' ? (
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Models</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              {models.length} Python LLMs via OpenRouter · Telegram integration
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models.map((model) => (
              <ModelCard key={model.id} model={model} onViewDetails={handleViewDetails} onEdit={handleEdit} />
            ))}
          </div>
        </main>
      ) : activeTab === 'sessions' ? (
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Agentic Sessions</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Autonomous work sessions — triggered by work_request files, periodic checks, or Uncle Claude
            </p>
          </div>
          <SessionsView sessions={INITIAL_SESSIONS} models={models} />
        </main>
      ) : (
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Tasks</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Per-bot task lists · Ghost tasks = no progress in 3+ days · River: 2 ghost tasks flagged
            </p>
          </div>
          <TasksView tasks={INITIAL_TASKS} models={models} />
        </main>
      )}

      <EditModelDialog
        model={editingModel}
        open={editingModel !== null}
        onClose={() => setEditingModel(null)}
        onSave={handleSave}
      />
      <Toaster />
    </div>
  );
}

export default App;
