import { isDeepStrictEqual } from 'node:util';
import { readFileSync } from 'node:fs';
import { hu, en, js } from './tasks.mjs';

export const runs = JSON.parse(readFileSync(new URL('./runs.json', import.meta.url), 'utf8'));
export const labels = ['Bodza + modules', 'Bodza alone', 'Qwen2.5 Instruct', 'Qwen2.5 Coder'];
export const tasks = Object.entries({hu, en, js}).flatMap(([key, rows]) =>
  rows.map(([name, prompt, expected]) => ({key, name, prompt, expected}))
);

// For JavaScript, replay the original Deno verdicts without executing model output.
export function score(task, record) {
  if (task.key === 'js') {
    const flags = record.matches;
    if (!Array.isArray(flags) || flags.length !== task.expected.length ||
        flags.some(value => typeof value !== 'boolean')) {
      throw new Error('Invalid verdicts for ' + task.name);
    }
    return flags.filter(Boolean).length;
  }
  if (typeof task.expected === 'string') {
    return Number(record.answer.toLowerCase() === task.expected.toLowerCase());
  }
  try {
    return Number(isDeepStrictEqual(JSON.parse(record.answer), task.expected));
  } catch (error) {
    if (error instanceof SyntaxError) return 0;
    throw error;
  }
}
