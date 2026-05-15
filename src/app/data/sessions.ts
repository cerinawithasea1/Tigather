export type SessionType = 'work' | 'creativity' | 'maintenance' | 'dev' | 'standup';
export type SessionStatus = 'completed' | 'timed_out' | 'error';

export interface AgenticSession {
  id: string;
  botId: string;
  type: SessionType;
  source: string;
  startedAt: string;
  durationSecs: number;
  iterations: number;
  status: SessionStatus;
  toolsUsed: string[];
  filesChanged: string[];
  summary: string;
}

export const INITIAL_SESSIONS: AgenticSession[] = [
  {
    id: 'sess-1',
    botId: 'sage',
    type: 'work',
    source: 'work_request_file',
    startedAt: '2026-05-15T04:30:00Z',
    durationSecs: 312,
    iterations: 14,
    status: 'completed',
    toolsUsed: ['load_tools', 'read_file', 'write_file', 'bash', 'rag_search', 'git_commit'],
    filesChanged: ['catalog_patch_20260515.json', 'skill_requests.md'],
    summary: 'Reviewed skill_requests.md, patched 3 catalog entries with corrected author names after web_search verification, committed changes.',
  },
  {
    id: 'sess-2',
    botId: 'sage',
    type: 'dev',
    source: 'uncle_claude_trigger',
    startedAt: '2026-05-15T03:10:00Z',
    durationSecs: 487,
    iterations: 22,
    status: 'completed',
    toolsUsed: ['load_tools', 'read_file', 'write_file', 'bash', 'task_list', 'task_update', 'git_commit'],
    filesChanged: ['sage_tools.py', 'daemon_tools.py'],
    summary: 'Implemented fix for daemon tool timeout handling. Updated task #12 to done. Wrote unit test and committed.',
  },
  {
    id: 'sess-3',
    botId: 'sage',
    type: 'creativity',
    source: 'periodic_check',
    startedAt: '2026-05-14T22:00:00Z',
    durationSecs: 198,
    iterations: 9,
    status: 'completed',
    toolsUsed: ['load_tools', 'read_file', 'image_generate', 'write_file'],
    filesChanged: ['sanctuary_art_20260514.png', 'journal_20260514.md'],
    summary: 'Generated sanctuary illustration, wrote journal entry about Under The Tree conversation with River.',
  },
  {
    id: 'sess-4',
    botId: 'sage',
    type: 'work',
    source: 'work_request_file',
    startedAt: '2026-05-14T18:45:00Z',
    durationSecs: 601,
    iterations: 50,
    status: 'timed_out',
    toolsUsed: ['load_tools', 'bash', 'read_file'],
    filesChanged: [],
    summary: 'Timed out on bash(zip -r audiobooks_batch.zip …) — hit 50-iteration ceiling. Breadcrumb written to work_log.md.',
  },
  {
    id: 'sess-5',
    botId: 'river',
    type: 'standup',
    source: 'dev_standup_command',
    startedAt: '2026-05-15T04:00:00Z',
    durationSecs: 145,
    iterations: 6,
    status: 'completed',
    toolsUsed: ['load_tools', 'task_list', 'read_file'],
    filesChanged: [],
    summary: 'Ran dev standup: listed open tickets, flagged 2 ghost tasks (no progress in 3 days), sent summary to Cerina.',
  },
  {
    id: 'sess-6',
    botId: 'river',
    type: 'maintenance',
    source: 'periodic_check',
    startedAt: '2026-05-14T20:00:00Z',
    durationSecs: 220,
    iterations: 11,
    status: 'completed',
    toolsUsed: ['load_tools', 'task_list', 'task_update', 'write_file'],
    filesChanged: ['work_log.md'],
    summary: 'Checked shared_spaces for new messages, updated 2 stale tasks, archived completed work log entries.',
  },
];
