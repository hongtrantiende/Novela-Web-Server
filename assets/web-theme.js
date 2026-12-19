(() => {
  const base = new URL('../', document.currentScript.src);
  const ui = window.LegadoWebUi;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const options = { system: 'Theo hệ thống', light: 'Sáng', dark: 'Tối', oled: 'Đen OLED', paper: 'Giấy ngà', gray: 'Xám dịu', eink: 'E-ink' };
  let chosen = localStorage.getItem('legado_ui_theme_v1') || 'system';
  function apply() {
    const mode = chosen === 'system' ? (media.matches ? 'dark' : 'light') : chosen;
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = ['dark','oled'].includes(mode) ? 'dark' : 'light';
    let palette = {};
    try { palette = JSON.parse(localStorage.getItem('legado_ui_palettes_v1') || '{}')[mode] || {}; } catch {}
    for (const key of ['page','surface','reader','ink','muted','accent']) {
      const value = palette[key];
      if (/^#[0-9a-f]{6}$/i.test(value)) document.documentElement.style.setProperty('--'+key,value);
      else document.documentElement.style.removeProperty('--'+key);
    }
  }
  apply(); media.addEventListener('change', apply);
  addEventListener('storage', () => { chosen = localStorage.getItem('legado_ui_theme_v1') || 'system'; apply(); });
  addEventListener('DOMContentLoaded', () => {
    const slot = document.getElementById('web-service-header');
    if (!slot || !ui) return;
    const header = document.createElement('header'); header.className = 'service-header';
    const brand = document.createElement('a'); brand.className = 'service-brand'; brand.href = new URL('vue/index.html#/',base); brand.innerHTML = 'Novela<span>Web</span>';
    const nav = document.createElement('nav');
    const routes = [['Giá sách','vue/index.html#/'],['Khám phá','vue/index.html#/discovery'],['Nguồn sách','vue/index.html#/bookSource'],['Nguồn RSS','vue/index.html#/rssSource'],['Trợ giúp','help/index.html#appHelp']];
    for (const [label,path] of routes) {
      const a=document.createElement('a');a.href=new URL(path,base);a.dataset.i18n=label;a.textContent=ui.t(label);
      if (path.startsWith('help/') && location.pathname.includes('/help/')) a.className='active';
      nav.append(a);
    }
    const details=document.createElement('details');details.className='standalone-settings';
    const summary=document.createElement('summary');summary.className='service-settings-button';summary.dataset.i18nLabel='Cài đặt';
    summary.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg><span data-i18n="Cài đặt"></span>';
    const panel=document.createElement('div');panel.className='service-settings';
    const heading=document.createElement('h2');heading.dataset.i18n='Giao diện';heading.textContent=ui.t('Giao diện');panel.append(heading);
    const themeLabel=document.createElement('label');themeLabel.className='setting-inline';themeLabel.innerHTML='<span data-i18n="Chế độ"></span>';
    const theme=document.createElement('select');theme.setAttribute('aria-label',ui.t('Chế độ'));
    for(const[value,text]of Object.entries(options)){const o=document.createElement('option');o.value=value;o.dataset.i18n=text;o.textContent=ui.t(text);theme.append(o);}
    theme.value=chosen;theme.onchange=()=>{chosen=theme.value;localStorage.setItem('legado_ui_theme_v1',chosen);apply();};themeLabel.append(theme);
    panel.append(themeLabel);details.append(summary,panel);header.append(brand,nav,details);slot.replaceWith(header);ui.apply();
    document.addEventListener('click',e=>{if(!details.contains(e.target))details.open=false;});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')details.open=false;});
  });
})();
