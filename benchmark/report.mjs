import { writeFileSync } from 'node:fs';
import { runs, tasks, labels, score } from './score.mjs';

function escape(value) {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replace(/ +$/gm, spaces => '&#32;'.repeat(spaces.length));
}

function card(task, index) {
  const prompt = Array.isArray(task.prompt) ? task.prompt.join(' / ') : task.prompt;
  const answers = runs.map(run => run.answers[index]);
  const points = answers.map(row => score(task, row));
  const maximum = task.key === 'js' ? 4 : 1;
  const delta = points[0] - points[1];
  const cells = answers.map((row, i) => `
    <article class="${points[i] === maximum ? 'pass' : 'miss'}">
      <b>${labels[i]} · ${points[i]}/${maximum}</b>
      <pre>${escape(row.answer)}</pre>
      <small>${escape(row.method ?? row.matches.map(x => x ? '✓' : '×').join(' '))}</small>
    </article>`).join('');
  return `<details class="${delta ? 'changed' : 'same'}" ${index === 6 ? 'open' : ''}>
    <summary><b>${String(index + 1).padStart(2,'0')}</b> · ${escape(prompt)}
    ${delta ? '<strong> +' + delta + ' with modules</strong>' : ''}</summary>
    <p>${task.key === 'js' ? 'Cases [arguments, expected]' : 'Expected'} · <code>${escape(task.expected)}</code></p>
    <div class="answers">${cells}</div></details>`;
}

const sections = Object.entries({hu:'Hungarian', en:'English', js:'JavaScript'}).map(([key,title]) =>
  `<section id="${key}"><h2>${title}</h2>${tasks.map((task,i) => task.key === key ? card(task,i) : '').join('')}</section>`
).join('');
const html = `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>Bodza · Evaluation explorer</title>
<style>
*{box-sizing:border-box}body{max-width:1020px;padding:3vw;margin:auto;background:#f7f7ee;color:#082b2c;font:17px/1.5 system-ui,sans-serif}
header{background:#082b2c;color:white;border-radius:20px;padding:clamp(20px,4vw,48px);margin-bottom:24px}
h1{font-size:clamp(32px,5vw,58px);letter-spacing:-.04em;margin:12px 0}header p{max-width:680px}header b{color:#e0fa87;letter-spacing:.1em}
a{color:#aaefc6;margin-right:20px}label,summary{cursor:pointer}details{background:white;border-radius:10px;padding:16px;margin:9px 0}
summary b,strong{color:#006d5b}strong{font-size:14px}pre,code{overflow-wrap:anywhere;white-space:pre-wrap;font-size:15px}
.answers{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(345px,100%),1fr));gap:10px}
article{padding:16px;border-radius:10px;background:#def1e7;min-width:0}.miss{background:#eee9f7}
#diff:checked~section .same{display:none}small{color:#525264}input{width:18px;height:18px;vertical-align:middle}
</style><header><b>BODZA / LOCAL AI</b><h1>What changed with modules?</h1>
<p>On 30 Hungarian prompts, the same model went from 8 to 17 correct answers. Nine improved and none regressed.</p>
<p>Browse 252 recorded answers. Open a row to compare outputs. Scores use strict matching or recorded JavaScript test verdicts.</p>
<a href="#hu">Hungarian</a><a href="#en">English</a><a href="#js">JavaScript</a></header>
<input type="checkbox" id="diff"><label for="diff"> Only show score changes between the two Bodza runs</label>
${sections}</html>\n`;
writeFileSync(new URL('../docs/index.html', import.meta.url), html);
