# Requirements
## Summary
An admin panel for managing 3 Python-based LLMs hosted on a server — inspired by OpenWebUI/OpenAI-style interfaces. Admins can view all models, inspect their available tools, check tool health/status, and edit model configurations easily. The app uses mock data to simulate the LLM server state.

## Use cases
- View LLM Dashboard
  1) User opens the app and sees a dashboard listing all 3 LLMs with their name, status (online/offline), and description.
  2) Each model card shows key stats: active tools count, model type, and last updated time.
  3) User can click a model to open its detail view.

- Inspect Model Tools
  1) User selects a model from the dashboard.
  2) A detailed view shows the list of tools registered to that model (e.g., web_search, code_executor, file_reader).
  3) Each tool shows its name, status (working/broken), description, and last ping time.
  4) User can see at a glance which tools are healthy and which are failing.

- Edit Model Configuration
  1) User clicks "Edit" on a model card or in the model detail view.
  2) A form/modal opens pre-filled with the model's current settings: name, description, base URL/endpoint, system prompt, temperature, max tokens, and enabled tools.
  3) User edits the fields and saves — the updated config is reflected in the UI instantly.

## Plan
### View LLM Dashboard
1. [x] Create mock data for 3 LLM models: each with id, name, type (e.g. GPT-4, Mistral, LLaMA), status (online/offline), description, baseUrl, systemPrompt, temperature, maxTokens, lastUpdated, and a list of tools.
2. [x] Each tool in mock data has: id, name, status (working/broken), description, lastPing timestamp.
3. [x] Build a top navigation bar with the app title "LLM Admin Panel" and a global status indicator (e.g. "3 models connected").
4. [x] Build a dashboard page with 3 model cards arranged in a responsive grid. Each card shows: model name, type badge, online/offline status badge (green/red), description, active tools count, and last updated time.
5. [x] Add a "View Details" button and an "Edit" button on each model card.

### Inspect Model Tools
1. [x] Create a model detail panel/page that opens when the user clicks "View Details" on a model card.
2. [x] Display the model's header info: name, type, status, base URL, and system prompt (read-only).
3. [x] Below the header, render a tools table or card list showing each tool's: name, status badge (working = green, broken = red), description, and last ping time.
4. [x] Add a back button to return to the dashboard.

### Edit Model Configuration
1. [x] Create an Edit Model modal/dialog that opens when the user clicks "Edit" on a model card or from the detail view.
2. [x] Pre-fill the form with the selected model's current values: name, description, base URL, system prompt (textarea), temperature (slider or number input), max tokens (number input).
3. [x] Add a multi-select or checkbox list of available tools to toggle which tools are enabled for this model.
4. [x] On "Save", update the mock state so changes are reflected immediately on the dashboard and detail view.
5. [x] Show a success toast notification after saving.
