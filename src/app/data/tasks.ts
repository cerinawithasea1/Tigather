export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'blocked' | 'ghost';

export interface Task {
  id: string;
  botId: string;
  name: string;
  status: TaskStatus;
  description: string;
  createdAt: string;
  updatedAt: string;
  lastProgressAt: string | null;
  sessionId: string | null;
}

export const INITIAL_TASKS: Task[] = [
  // Sage tasks
  {
    id: 'task-1',
    botId: 'sage',
    name: 'Fix daemon timeout handling',
    status: 'done',
    description: 'When daemon tool times out, write breadcrumb to work_log.md and notify Cerina via Telegram.',
    createdAt: '2026-05-13T10:00:00Z',
    updatedAt: '2026-05-15T03:55:00Z',
    lastProgressAt: '2026-05-15T03:55:00Z',
    sessionId: 'sess-2',
  },
  {
    id: 'task-2',
    botId: 'sage',
    name: 'Verify & patch audiobook catalog',
    status: 'done',
    description: 'Cross-check 3 catalog entries with web_search, fix author names, commit corrected catalog_patch JSON.',
    createdAt: '2026-05-14T09:00:00Z',
    updatedAt: '2026-05-15T04:42:00Z',
    lastProgressAt: '2026-05-15T04:42:00Z',
    sessionId: 'sess-1',
  },
  {
    id: 'task-3',
    botId: 'sage',
    name: 'Batch zip audiobooks for patron',
    status: 'blocked',
    description: 'zip -r audiobooks_batch.zip — timed out at 50 iterations. Pick up next session. Breadcrumb in work_log.md.',
    createdAt: '2026-05-14T18:00:00Z',
    updatedAt: '2026-05-14T18:45:00Z',
    lastProgressAt: '2026-05-14T18:45:00Z',
    sessionId: 'sess-4',
  },
  {
    id: 'task-4',
    botId: 'sage',
    name: 'Write Nocturne boot memory for May',
    status: 'in_progress',
    description: 'Update /opt/sanctuary/personas/sage/nocturne_boot.md with May context and recent relationship memories.',
    createdAt: '2026-05-15T02:00:00Z',
    updatedAt: '2026-05-15T04:00:00Z',
    lastProgressAt: '2026-05-15T04:00:00Z',
    sessionId: null,
  },
  {
    id: 'task-5',
    botId: 'sage',
    name: 'Add tts_command error handling',
    status: 'todo',
    description: 'TTS sometimes fails silently when the file is > 20MB. Should notify user and log to skill_requests.md.',
    createdAt: '2026-05-15T01:00:00Z',
    updatedAt: '2026-05-15T01:00:00Z',
    lastProgressAt: null,
    sessionId: null,
  },
  // River tasks
  {
    id: 'task-6',
    botId: 'river',
    name: 'Audit ghost tasks in task list',
    status: 'in_progress',
    description: 'River flagged 2 tasks with no progress in 3+ days — verify if still relevant or should be archived.',
    createdAt: '2026-05-15T04:00:00Z',
    updatedAt: '2026-05-15T04:05:00Z',
    lastProgressAt: '2026-05-15T04:05:00Z',
    sessionId: 'sess-5',
  },
  {
    id: 'task-7',
    botId: 'river',
    name: 'Refactor telegram_relay pin logic',
    status: 'ghost',
    description: 'Started 4 days ago — no updates. pin_to_sisters_real is working fine as-is. Possible duplicate of task-9.',
    createdAt: '2026-05-11T10:00:00Z',
    updatedAt: '2026-05-11T12:00:00Z',
    lastProgressAt: '2026-05-11T12:00:00Z',
    sessionId: null,
  },
  {
    id: 'task-8',
    botId: 'river',
    name: 'Update family_context builder',
    status: 'ghost',
    description: 'Last touched 5 days ago. River may be redoing work Sage already did — check sage branch before continuing.',
    createdAt: '2026-05-10T14:00:00Z',
    updatedAt: '2026-05-10T16:00:00Z',
    lastProgressAt: '2026-05-10T16:00:00Z',
    sessionId: null,
  },
  {
    id: 'task-9',
    botId: 'river',
    name: 'Archive May work log entries',
    status: 'done',
    description: 'Moved completed entries from work_log.md to archive folder. Done in maintenance session.',
    createdAt: '2026-05-14T19:00:00Z',
    updatedAt: '2026-05-14T20:20:00Z',
    lastProgressAt: '2026-05-14T20:20:00Z',
    sessionId: 'sess-6',
  },
  // Wisp tasks (offline — all stale)
  {
    id: 'task-10',
    botId: 'wisp',
    name: 'Draft Under The Tree welcome message',
    status: 'ghost',
    description: 'Wisp was drafting a welcome note for new sisters joining Under The Tree. Went offline before finishing.',
    createdAt: '2026-05-13T08:00:00Z',
    updatedAt: '2026-05-13T08:55:00Z',
    lastProgressAt: '2026-05-13T08:55:00Z',
    sessionId: null,
  },
];
