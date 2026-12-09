import { getCollection } from 'astro:content';
import { Marked } from 'marked';

export type ItemType = 'plugin' | 'task' | 'app';

export interface Variable {
  name: string;
  type: string;
  label: string;
  description: string;
  required: boolean;
}

export interface Item {
  type: ItemType;
  identifier: string;
  name: string;
  summary: string;
  description: string;
  author: string;
  version: string;
  updatedAt: string;
  file: string;
  checksum: string;
  image: string | null;
  group: string | null;
  tags: string[];
  inputs: Variable[];
  outputs: Variable[];
  requires: { group: string; identifier: string | null }[];
  uses: string[];
  credentials: { type: string; label: string }[];
  capabilities: { key: string; label: string; review: boolean }[];
  unknownWorkflows: string[];
  actions: { name: string; description: string }[];
  /**
   * Plugins: what it declares it needs (its package.json "tipeline.permissions"); null when it
   * declares nothing (full access); absent in page data from before permissions existed.
   */
  permissions?: PluginPermissions | null;
  source: { name: string; size: number; text: string | null }[];
  changelog: { version: string; date: string | null; notes: string }[];
  screenshots: { src: string; caption: string }[];
  /** Longer help from the listing's guide.md: title, and Markdown with image paths already set. */
  guide?: { title: string; markdown: string } | null;
  repo: string | null;
  deprecated: string | null;
}

export interface PluginPermissions {
  network: string[] | 'workflow' | 'any';
  files: false | 'workflow' | 'read' | 'write';
  programs: boolean;
}

/**
 * A plugin's permissions in plain words, one line each, as Tipeline shows them
 * (tipeline packages/utils/src/pluginPermissions.ts). `alert`: worth a second look.
 */
export function permissionLines(permissions: PluginPermissions | null): { text: string; alert: boolean }[] {
  if (!permissions) return [{ text: "Not declared: full access. It doesn't say what it does", alert: true }];
  const lines: { text: string; alert: boolean }[] = [];
  if (permissions.network === 'any') lines.push({ text: 'Connects to any address', alert: true });
  else if (permissions.network === 'workflow') lines.push({ text: 'Connects to the addresses your workflows give it', alert: false });
  else if (permissions.network.length) lines.push({ text: `Connects to ${permissions.network.join(', ')}`, alert: false });
  if (permissions.files === 'workflow') lines.push({ text: 'Reads and writes files your workflows point it to', alert: false });
  if (permissions.files === 'read') lines.push({ text: 'Reads files anywhere on your computer', alert: true });
  if (permissions.files === 'write') lines.push({ text: 'Reads and writes files anywhere on your computer', alert: true });
  // Node's permissions don't reach a program a plugin starts.
  if (permissions.programs) lines.push({ text: 'Runs programs on your computer (full access)', alert: true });
  return lines.length ? lines : [{ text: 'Needs no network, files or programs', alert: false }];
}

export const TYPE_LABELS: Record<ItemType, string> = { task: 'Workflow', app: 'App', plugin: 'Plugin' };
export const TYPE_PLURALS: Record<ItemType, string> = { task: 'Workflows', app: 'Apps', plugin: 'Plugins' };
export const TYPE_SLUGS: Record<ItemType, string> = { task: 'workflow', app: 'app', plugin: 'plugin' };
export const TYPE_ICONS: Record<ItemType, string> = { task: 'workflow', app: 'app-window', plugin: 'puzzle' };

const CREDENTIAL_LABELS: Record<string, string> = {
  basic: 'Basic auth',
  oauth2: 'OAuth 2 sign-in',
  apiKey: 'API key',
  bearer: 'Bearer token',
  ssh: 'SSH login',
};

const modules = import.meta.glob<Item>('../../generated/items/*.json', { eager: true, import: 'default' });

/** Every item, newest release first, then by name. */
export const items: Item[] = Object.values(modules).sort(
  (a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.name.localeCompare(b.name),
);

const itemKey = (type: string, identifier: string) => `${type}/${identifier}`;
const byKey = new Map(items.map((item) => [itemKey(item.type, item.identifier), item]));

export const findItem = (type: ItemType, identifier: string) => byKey.get(itemKey(type, identifier));
export const itemUrl = (item: Item) => `/${TYPE_SLUGS[item.type]}/${item.identifier}`;

/** Collections stay off the menu and home page until there are some worth showing. */
export const SHOW_COLLECTIONS = false;

export const tagUrl = (tag: string) => `/tag/${encodeURIComponent(normalizeTag(tag).replace(/ /g, '-'))}`;

export function normalizeTag(tag: string) {
  return String(tag).trim().toLowerCase();
}

/** Tags with how many items have each, most used first. */
export function tagCounts() {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const tag of new Set(item.tags.map(normalizeTag))) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export const itemsWithTag = (tag: string) => items.filter((item) => item.tags.map(normalizeTag).includes(tag));

/** What's installed on top of this item: workflows needing a plugin, apps using a workflow. */
export function usedBy(item: Item) {
  if (item.type === 'plugin') {
    return items.filter((other) => other.requires.some((r) => r.identifier === item.identifier));
  }
  if (item.type === 'task') return items.filter((other) => other.uses.includes(item.identifier));
  return [];
}

export function credentialLabel(credential: { type: string; label: string }) {
  if (credential.type === 'env') return `Environment value ${credential.label}`;
  const label = CREDENTIAL_LABELS[credential.type] ?? credential.type;
  return credential.label ? `${label} (${credential.label})` : label;
}

export function formatDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Raw HTML in a description is dropped, not rendered.
const marked = new Marked({ gfm: true, renderer: { html: () => '' } });
export const renderMarkdown = (text: string) => marked.parse(text, { async: false });

export interface Collection {
  id: string;
  name: string;
  summary: string;
  members: Item[];
}

export async function getCollections(): Promise<Collection[]> {
  const entries = await getCollection('collections');
  return entries.map(({ id, data }) => ({
    id,
    name: data.name,
    summary: data.summary,
    members: data.items.map((key) => {
      const member = byKey.get(key);
      if (!member) throw new Error(`Collection "${id}" lists ${key}, which isn't in the catalog.`);
      return member;
    }),
  }));
}
