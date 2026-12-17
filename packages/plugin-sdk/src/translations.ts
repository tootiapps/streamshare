import type {PluginRuntime} from './api';

/**
 * Formats one plain-text message from the current addon's translations.
 * Use the same named placeholders in every language. Values are substituted once.
 * An absent translation or mismatched placeholders select the fallback.
 *
 * @param runtime - Current invocation environment, including any localized messages.
 * @param key - Stable key within the manifest messages.
 * @param fallback - Default message for older hosts and untranslated languages.
 * @param values - Strings or numbers for placeholders such as `{count}`.
 */
export function formatAddonMessage(
  runtime: Pick<PluginRuntime, 'messages'> | undefined,
  key: string,
  fallback: string,
  values: Readonly<Record<string, string | number>> = {},
): string {
  const pattern = /\{([A-Za-z][A-Za-z0-9_]*)\}/g;
  const variables = (text: string) => [...new Set(text.match(pattern))].sort().join(',');
  const messages = runtime?.messages;
  const translated = messages && Object.prototype.hasOwnProperty.call(messages, key) ? messages[key] : undefined;
  const template = translated?.trim() && variables(translated) === variables(fallback) ? translated : fallback;
  return template.replace(pattern, (token, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : token);
}
