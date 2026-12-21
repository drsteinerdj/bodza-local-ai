import { time, numericList } from './quantities.mjs';

const examples = [
  '22:57 után 92 perccel mennyi az idő?',
  'Növekvő sorrendben csak JSON tömböt adj: 4, -7, 4, 0',
  'Foglald össze a jegyzetet.'
];
const input = process.argv.slice(2).join(' ');
for (const prompt of input ? [input] : examples) {
  const text = prompt.normalize('NFC').toLocaleLowerCase('hu');
  const answer = time(text) ?? numericList(text);
  console.log(prompt, '\n→', answer ?? 'No direct match. A model would handle this request.');
}
