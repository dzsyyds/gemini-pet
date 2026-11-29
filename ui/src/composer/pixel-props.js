export function createPixelProps({ onHop }) {
  const propsEl = document.createElement('div');
  propsEl.className = 'gp-props';
  propsEl.title = '像素小伙伴 & 小仙人掌盆栽 · 点一点一起蹦哒喵';
  propsEl.innerHTML =
    '<svg class="gp-pix-buddy" viewBox="0 0 18 14" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="3" y="2" width="11" height="8" fill="#d97757" />' +
      '<rect x="1" y="6" width="2" height="1" fill="#d97757" />' +
      '<rect x="2" y="7" width="1" height="1" fill="#d97757" />' +
      '<rect x="1" y="8" width="2" height="1" fill="#d97757" />' +
      '<rect x="14" y="7" width="3" height="2" fill="#d97757" />' +
      '<rect x="6" y="4" width="1" height="3" fill="#18181b" />' +
      '<rect x="10" y="4" width="1" height="3" fill="#18181b" />' +
      '<rect x="4" y="10" width="1" height="4" fill="#d97757" />' +
      '<rect x="6" y="10" width="1" height="4" fill="#d97757" />' +
      '<rect x="10" y="10" width="1" height="4" fill="#d97757" />' +
      '<rect x="12" y="10" width="1" height="4" fill="#d97757" />' +
    '</svg>' +
    '<div class="gp-pix-catwrap">' +
      '<svg class="gp-pix-cat" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="2" y="1" width="1" height="2" fill="#9b7ede" />' +
        '<rect x="3" y="2" width="1" height="1" fill="#9b7ede" />' +
        '<rect x="11" y="1" width="1" height="2" fill="#9b7ede" />' +
        '<rect x="10" y="2" width="1" height="1" fill="#9b7ede" />' +
        '<rect x="2" y="3" width="10" height="8" fill="#9b7ede" />' +
        '<rect x="4" y="5" width="1" height="3" fill="#18181b" />' +
        '<rect x="9" y="5" width="1" height="3" fill="#18181b" />' +
        '<rect x="12" y="9" width="2" height="1" fill="#8b5cf6" />' +
        '<rect x="13" y="4" width="1" height="5" fill="#8b5cf6" />' +
        '<rect x="3" y="11" width="1" height="4" fill="#9b7ede" />' +
        '<rect x="5" y="11" width="1" height="4" fill="#9b7ede" />' +
        '<rect x="8" y="11" width="1" height="4" fill="#9b7ede" />' +
        '<rect x="10" y="11" width="1" height="4" fill="#9b7ede" />' +
      '</svg>' +
      '<svg class="gp-pix-cactus" viewBox="0 0 10 12" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="3" y="2" width="2" height="6" fill="#4ade80" />' +
        '<rect x="5" y="3" width="1" height="5" fill="#86efac" />' +
        '<rect x="1" y="4" width="1" height="3" fill="#4ade80" />' +
        '<rect x="2" y="6" width="1" height="1" fill="#4ade80" />' +
        '<rect x="7" y="5" width="1" height="2" fill="#22c55e" />' +
        '<rect x="6" y="6" width="1" height="1" fill="#22c55e" />' +
        '<rect x="1" y="8" width="8" height="1" fill="#a16207" />' +
        '<rect x="2" y="9" width="6" height="2" fill="#854d0e" />' +
        '<rect x="3" y="11" width="4" height="1" fill="#713f12" />' +
      '</svg>' +
    '</div>';

  propsEl.addEventListener('click', (e) => {
    e.stopPropagation();
    propsEl.classList.remove('gp-props-hop');
    void propsEl.offsetWidth;
    propsEl.classList.add('gp-props-hop');
    setTimeout(() => propsEl.classList.remove('gp-props-hop'), 520);
    if (typeof onHop === 'function') onHop();
  });

  return propsEl;
}
