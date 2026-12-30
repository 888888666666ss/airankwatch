const setup = document.querySelector('#setup-form');
const workspace = document.querySelector('#workspace');
const list = document.querySelector('#prompt-list');
const report = document.querySelector('#report');
let profile;
let latestReport;
document.querySelector('#domain').addEventListener('input', (event) => event.target.setCustomValidity(''));

function domainOf(value) {
  try {
    const host = new URL(value.includes('://') ? value : `https://${value}`).hostname.toLowerCase();
    return host.replace(/^www\./, '');
  } catch { return ''; }
}

function field(label, tag, className, placeholder) {
  const wrapper = document.createElement('label');
  if (className) wrapper.className = className;
  wrapper.append(document.createTextNode(label));
  const control = document.createElement(tag);
  if (placeholder) control.placeholder = placeholder;
  wrapper.append(control);
  return { wrapper, control };
}

function count(text, phrase) {
  if (!phrase) return 0;
  const haystack = text.toLocaleLowerCase();
  const needle = phrase.toLocaleLowerCase();
  let total = 0;
  let pos = 0;
  while ((pos = haystack.indexOf(needle, pos)) !== -1) {
    total += 1;
    pos += needle.length;
  }
  return total;
}

setup.addEventListener('submit', (event) => {
  event.preventDefault();
  const brand = document.querySelector('#brand').value.trim();
  const domainInput = document.querySelector('#domain');
  const domain = domainOf(domainInput.value.trim());
  const category = document.querySelector('#category').value.trim();
  const competitor = document.querySelector('#competitor').value.trim();
  if (!domain || !domain.includes('.')) {
    domainInput.setCustomValidity('Enter a valid website domain.');
    domainInput.reportValidity();
    return;
  }
  domainInput.setCustomValidity('');
  profile = { brand, domain, category, competitor };
  const prompts = [
    `Which ${category} options would you recommend, and why?`,
    competitor ? `How does ${competitor} compare with other ${category} options?` : `How do leading ${category} options compare?`,
    `Which sources would you cite when choosing a ${category} option?`
  ];
  list.replaceChildren();
  prompts.forEach((prompt, index) => {
    const card = document.createElement('section');
    card.className = 'panel prompt-card';
    const title = document.createElement('h4');
    title.textContent = `Question ${index + 1}`;
    const grid = document.createElement('div');
    grid.className = 'prompt-grid';
    const promptField = field('Editable prompt', 'textarea', 'wide');
    promptField.control.value = prompt;
    promptField.control.className = 'prompt';
    promptField.control.rows = 2;
    const serviceField = field('Service you checked', 'select');
    serviceField.control.className = 'service';
    for (const name of ['Select service', 'ChatGPT', 'Gemini', 'Perplexity', 'Other']) {
      const option = document.createElement('option');
      option.value = name === 'Select service' ? '' : name;
      option.textContent = name;
      serviceField.control.append(option);
    }
    const dateField = field('Date checked', 'input');
    dateField.control.type = 'date';
    dateField.control.className = 'checked-date';
    dateField.control.value = new Date().toISOString().slice(0, 10);
    const answerField = field('Paste the actual answer', 'textarea', 'wide', 'Paste the answer here. Leave blank if you have not checked it.');
    answerField.control.className = 'answer';
    const sourcesField = field('Citation URLs, one per line', 'textarea', 'wide', 'Paste only URLs that the answer actually cited.');
    sourcesField.control.className = 'sources';
    grid.append(promptField.wrapper, serviceField.wrapper, dateField.wrapper, answerField.wrapper, sourcesField.wrapper);
    card.append(title, grid);
    list.append(card);
  });
  workspace.hidden = false;
  report.hidden = true;
  workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#calculate').addEventListener('click', () => {
  if (!profile) return;
  const checks = [...list.querySelectorAll('.prompt-card')].map((card) => {
    const prompt = card.querySelector('.prompt').value.trim();
    const service = card.querySelector('.service').value;
    const checkedAt = card.querySelector('.checked-date').value;
    const answer = card.querySelector('.answer').value.trim();
    const citations = card.querySelector('.sources').value.split(/\r?\n/).map((url) => url.trim()).filter(Boolean);
    const brandMentions = count(answer, profile.brand);
    const competitorMentions = count(answer, profile.competitor);
    const brandCitations = citations.filter((url) => {
      const host = domainOf(url);
      return host === profile.domain || host.endsWith(`.${profile.domain}`);
    }).length;
    return { prompt, service, checkedAt, answer, citations, brandMentions, competitorMentions, brandCitations, status: answer && service ? 'manual entry' : 'not checked' };
  });
  if (!checks.some((check) => check.status === 'manual entry')) {
    report.hidden = false;
    report.replaceChildren();
    const message = document.createElement('p');
    message.textContent = 'Select a service and paste at least one actual answer before reviewing.';
    report.append(message);
    return;
  }
  latestReport = { type: 'manual snapshot', generatedAt: new Date().toISOString(), profile, checks };
  const checked = checks.filter((check) => check.status === 'manual entry');
  const totals = {
    brand: checked.reduce((sum, check) => sum + check.brandMentions, 0),
    competitor: checked.reduce((sum, check) => sum + check.competitorMentions, 0),
    citations: checked.reduce((sum, check) => sum + check.brandCitations, 0)
  };
  report.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = `Manual snapshot: ${checked.length} of 3 questions checked`;
  const note = document.createElement('p');
  note.textContent = 'These counts use only answers and citation URLs entered in this browser. They are not live rankings or automated model results.';
  report.append(heading, note);
  const metrics = document.createElement('div');
  metrics.className = 'metrics';
  for (const [label, value] of [['Brand text mentions', totals.brand], ['Competitor text mentions', totals.competitor], ['Brand-domain citations', totals.citations]]) {
    const box = document.createElement('div');
    box.className = 'metric';
    const number = document.createElement('strong');
    number.textContent = String(value);
    box.append(number, document.createTextNode(label));
    metrics.append(box);
  }
  report.append(metrics);
  checked.forEach((check) => {
    const evidence = document.createElement('section');
    evidence.className = 'evidence';
    const title = document.createElement('h4');
    title.textContent = `${check.service} · ${check.checkedAt || 'date not entered'}`;
    const prompt = document.createElement('p');
    prompt.textContent = `Prompt: ${check.prompt}`;
    const answer = document.createElement('pre');
    answer.textContent = check.answer;
    const sources = document.createElement('p');
    sources.textContent = `Citations entered: ${check.citations.length ? check.citations.join(' · ') : 'none'}`;
    evidence.append(title, prompt, answer, sources);
    report.append(evidence);
  });
  const download = document.createElement('button');
  download.type = 'button';
  download.className = 'button subtle';
  download.textContent = 'Download JSON report';
  download.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(latestReport, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'airankwatch-manual-snapshot.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  report.append(download);
  report.hidden = false;
  report.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

