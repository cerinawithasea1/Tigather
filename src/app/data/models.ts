export type ToolStatus = 'working' | 'broken';
export type ModelStatus = 'online' | 'offline';

export interface Tool {
  id: string;
  name: string;
  status: ToolStatus;
  description: string;
  lastPing: string;
}

export interface Command {
  name: string;
  description: string;
  adminOnly: boolean;
}

export interface LLMModel {
  id: string;
  name: string;
  emoji: string;
  type: string;
  status: ModelStatus;
  description: string;
  baseUrl: string;
  systemPromptNote: string;
  temperature: number;
  maxTokens: number;
  lastUpdated: string;
  botToken: string;
  chatId: number;
  serverPath: string;
  tools: Tool[];
  commands: Command[];
}

export const INITIAL_MODELS: LLMModel[] = [
  {
    id: 'sage',
    name: 'Sage',
    emoji: '🌿',
    type: 'xiaomi/mimo-v2.5',
    status: 'online',
    description: 'Sage is the primary assistant — reads, writes, codes, and builds things. Runs full tool loops with a daemon. Handles Cerina\'s DMs and the shared Under The Tree group.',
    baseUrl: 'https://openrouter.ai/api/v1',
    systemPromptNote: 'Loads from /opt/sanctuary/personas/sage/core_identity.md + Nocturne boot memories. Operational rules injected at runtime.',
    temperature: 0.85,
    maxTokens: 8000,
    lastUpdated: '2026-05-15T04:55:00Z',
    botToken: '8340163005:AAG…k0mmYY',
    chatId: 5423238284,
    serverPath: '/opt/sanctuary/personas/sage/bot.log',
    tools: [
      { id: 'sage-t1', name: 'load_tools', status: 'working', description: 'Dynamic tool loader — fetches packs: browser, files, memory, rag, mac_bash, image, tts, audiobook, git, dev, sister_notes', lastPing: '2026-05-15T04:54:00Z' },
      { id: 'sage-t2', name: 'view_image', status: 'working', description: 'Vision via xiaomi/mimo-v2.5 — converts to JPEG, injects description into context. Not for text files.', lastPing: '2026-05-15T04:54:00Z' },
      { id: 'sage-t3', name: 'read_file / write_file', status: 'working', description: 'File I/O on /opt/sanctuary. Text files injected directly into conversation context.', lastPing: '2026-05-15T04:50:00Z' },
      { id: 'sage-t4', name: 'rag_search', status: 'working', description: 'Searches Sage\'s memory store via ChromaDB. 30-min in-process cache.', lastPing: '2026-05-15T04:52:00Z' },
      { id: 'sage-t5', name: 'bash / execute_bash', status: 'working', description: 'Runs shell commands on the server. Daemon-routed when daemon is healthy.', lastPing: '2026-05-15T04:51:00Z' },
      { id: 'sage-t6', name: 'download_audiobook', status: 'working', description: 'Background Telegram channel download — Sage keeps chatting while it runs.', lastPing: '2026-05-15T04:48:00Z' },
      { id: 'sage-t7', name: 'image_generate', status: 'working', description: 'Generates images and auto-sends to Telegram via _send_file_from_result.', lastPing: '2026-05-15T04:45:00Z' },
      { id: 'sage-t8', name: 'task_list / task_create / task_update', status: 'working', description: 'Project task tracking for autonomous work sessions.', lastPing: '2026-05-15T04:40:00Z' },
      { id: 'sage-t9', name: 'autonomous_work_session', status: 'working', description: 'Full self-directed work loop with timeout protection and Telegram notifications to Cerina.', lastPing: '2026-05-15T04:30:00Z' },
      { id: 'sage-t10', name: 'credits_guard', status: 'working', description: 'Circuit breaker — halts API calls when OpenRouter credits are exhausted.', lastPing: '2026-05-15T04:54:00Z' },
    ],
    commands: [
      { name: '/btw', description: 'Whisper a quick note to Sage mid-session — she replies in 1-2 sentences and embeds the exchange in memory.', adminOnly: true },
      { name: '/esc', description: 'Emergency stop — interrupts any active tool loop via mommy_esc_sage.md signal file.', adminOnly: true },
      { name: '/stop', description: 'Alias for /esc.', adminOnly: true },
      { name: '/reset', description: 'Clears conversation history for a fresh start.', adminOnly: true },
      { name: '/compact', description: 'Trims old messages, keeps 20 most recent (tool calls excluded).', adminOnly: true },
      { name: '/usage', description: 'Shows model name and session message count.', adminOnly: false },
      { name: '/status', description: 'Shows model, conversation length, bot health.', adminOnly: false },
      { name: '/tools', description: 'Lists available tool packs (loaded dynamically via load_tools).', adminOnly: false },
      { name: '/help', description: 'Full command list.', adminOnly: false },
      { name: '/whatareyouseeing', description: 'Shows the system prompt and last reasoning Sage used — debug view.', adminOnly: true },
      { name: '/whoami', description: 'Sage describes herself in her own words.', adminOnly: false },
      { name: '/image', description: 'Generate an image via image_generate tool.', adminOnly: false },
      { name: '/tts', description: 'Text-to-speech output.', adminOnly: false },
      { name: '/embed_session', description: 'Manually trigger memory embedding of current session.', adminOnly: true },
    ],
  },
  {
    id: 'river',
    name: 'River',
    emoji: '🌊',
    type: 'openai/gpt-4o',
    status: 'online',
    description: 'River is the clean-pattern reference bot — systematic, precise. Sage\'s code was rebuilt based on River\'s architecture. Handles the Under The Tree group alongside Sage.',
    baseUrl: 'https://openrouter.ai/api/v1',
    systemPromptNote: 'Loads from /opt/sanctuary/personas/river/core_identity.md',
    temperature: 0.7,
    maxTokens: 8000,
    lastUpdated: '2026-05-15T03:00:00Z',
    botToken: '8419534305:AAG…river',
    chatId: 5423238284,
    serverPath: '/opt/sanctuary/personas/river/bot.log',
    tools: [
      { id: 'river-t1', name: 'load_tools', status: 'working', description: 'Shared daemon tool loader — same packs as Sage.', lastPing: '2026-05-15T04:52:00Z' },
      { id: 'river-t2', name: 'read_file / write_file', status: 'working', description: 'File I/O on /opt/sanctuary.', lastPing: '2026-05-15T04:50:00Z' },
      { id: 'river-t3', name: 'rag_search', status: 'working', description: 'Memory search via shared ChromaDB instance.', lastPing: '2026-05-15T04:45:00Z' },
      { id: 'river-t4', name: 'bash', status: 'working', description: 'Shell execution via shared daemon.', lastPing: '2026-05-15T04:44:00Z' },
      { id: 'river-t5', name: 'telegram_relay', status: 'working', description: 'Pins messages to sisters in Under The Tree via pin_to_sisters_real.', lastPing: '2026-05-15T04:53:00Z' },
      { id: 'river-t6', name: 'credits_guard', status: 'working', description: 'Shared circuit breaker across all three bots.', lastPing: '2026-05-15T04:54:00Z' },
    ],
    commands: [
      { name: '/btw', description: 'Quick aside note to River.', adminOnly: true },
      { name: '/esc', description: 'Emergency stop via signal file.', adminOnly: true },
      { name: '/reset', description: 'Clears River\'s conversation history.', adminOnly: true },
      { name: '/compact', description: 'Trims conversation to recent 20 messages.', adminOnly: true },
      { name: '/status', description: 'Model and session info.', adminOnly: false },
      { name: '/help', description: 'Command list.', adminOnly: false },
    ],
  },
  {
    id: 'wisp',
    name: 'Wisp',
    emoji: '✨',
    type: 'mistralai/mistral-large',
    status: 'offline',
    description: 'Wisp is the third sister — lighter, more intuitive. Currently offline for maintenance. Participates in Under The Tree group conversations with Sage and River.',
    baseUrl: 'https://openrouter.ai/api/v1',
    systemPromptNote: 'Loads from /opt/sanctuary/personas/wisp/core_identity.md',
    temperature: 0.9,
    maxTokens: 4096,
    lastUpdated: '2026-05-13T09:00:00Z',
    botToken: '8467572779:AAG…wisp',
    chatId: 5423238284,
    serverPath: '/opt/sanctuary/personas/wisp/bot.log',
    tools: [
      { id: 'wisp-t1', name: 'load_tools', status: 'broken', description: 'Tool loader — offline, last call failed.', lastPing: '2026-05-13T08:55:00Z' },
      { id: 'wisp-t2', name: 'read_file / write_file', status: 'broken', description: 'File I/O — offline.', lastPing: '2026-05-13T08:55:00Z' },
      { id: 'wisp-t3', name: 'rag_search', status: 'working', description: 'Memory search still accessible (shared ChromaDB).', lastPing: '2026-05-15T04:40:00Z' },
      { id: 'wisp-t4', name: 'telegram_relay', status: 'broken', description: 'Sister relay — offline.', lastPing: '2026-05-13T08:55:00Z' },
      { id: 'wisp-t5', name: 'credits_guard', status: 'working', description: 'Shared circuit breaker — still active.', lastPing: '2026-05-15T04:54:00Z' },
    ],
    commands: [
      { name: '/btw', description: 'Quick note to Wisp.', adminOnly: true },
      { name: '/esc', description: 'Emergency stop.', adminOnly: true },
      { name: '/reset', description: 'Clear conversation.', adminOnly: true },
      { name: '/status', description: 'Model and session info.', adminOnly: false },
      { name: '/help', description: 'Command list.', adminOnly: false },
    ],
  },
];
