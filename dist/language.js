const languageKey = 'hpc-track-language';
let selectedLanguage = 'ru';
try { if (localStorage.getItem(languageKey) === 'en') selectedLanguage = 'en'; } catch {}
document.documentElement.lang = selectedLanguage;
function L(ru, en) { return selectedLanguage === 'en' ? en : ru; }
function topicLabel(topic) {
  const names = {'Многопоточность':'Multithreading','Оптимизация памяти':'Memory optimization','Профилирование':'Profiling'};
  return L(topic,names[topic] || topic);
}
document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('language');
  select.value = selectedLanguage;
  select.addEventListener('change', () => {localStorage.setItem(languageKey,select.value); location.reload();});
  if (selectedLanguage !== 'en') return;
  document.title = 'HPC Track — Learning hub';
  for(const node of document.querySelectorAll('[data-en]')) node.textContent=node.dataset.en;
  for(const node of document.querySelectorAll('[data-en-label]')) node.setAttribute('aria-label',node.dataset.enLabel);
});
