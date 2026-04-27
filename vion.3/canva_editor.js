// Canva-like editor: allows editing profile name/subtitle and palette-like color for demo purposes
(function(){
  // Initialize on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    // Scan for editable fields
    const editable = Array.from(document.querySelectorAll('[data-canva-field]'));
    editable.forEach(el => {
      const id = el.id || '';
      const field = el.dataset.canvaField;
      const key = id ? `canva_${id}_${field}` : null;
      if (key) {
        const saved = localStorage.getItem(key);
        if (saved != null) {
          el.textContent = saved;
        }
      }
    });
    // Contenteditable enabling: make fields editable if not already
    editable.forEach(el => {
      if (!el.hasAttribute('contenteditable')) {
        el.setAttribute('contenteditable', 'true');
      }
      // persist on edit
      const id = el.id || '';
      const field = el.dataset.canvaField;
      const key = id ? `canva_${id}_${field}` : null;
      if (!key) return;
      el.addEventListener('blur', () => {
        localStorage.setItem(key, (el.textContent || '').trim());
      });
      el.addEventListener('input', () => {
        localStorage.setItem(key, (el.textContent || '').trim());
      });
    });
    // Create floating Canva Editor panel
    const panel = document.createElement('div');
    panel.id = 'canva_editor_panel';
    panel.style.position = 'fixed';
    panel.style.bottom = '16px';
    panel.style.right = '16px';
    panel.style.width = '360px';
    panel.style.maxWidth = '90vw';
    panel.style.background = '#fff';
    panel.style.borderRadius = '12px';
    panel.style.boxShadow = '0 16px 40px rgba(0,0,0,.15)';
    panel.style.padding = '12px';
    panel.style.zIndex = '9999';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-size:12px;letter-spacing:0.2em;color:#374151">Canva Editor</strong>
        <button id="canva_editor_close" aria-label="Cerrar" style="background:none;border:none;font-size:14px;cursor:pointer;">✕</button>
      </div>
      <div style="display:flex;gap:8px;flex-direction:column;">
        <label style="font-size:12px;color:#6b7280;">Color Principal</label>
        <input id="canva_color" type="color" value="#C84B31" style="width:100%;height:38px;border:1px solid #ddd;border-radius:6px;">
        <label style="font-size:12px;color:#6b7280;">Tamaño del Título (name)</label>
        <input id="canva_title_size" type="range" min="12" max="72" value="40" style="width:100%;">
        <div style="display:flex;gap:6px;justify-content:space-between;">
          <button id="canva_apply" style="flex:1;background:#1f6feb;color:white;border:none;border-radius:6px;padding:8px 10px;cursor:pointer">Aplicar</button>
          <button id="canva_reset" style="flex:1;background:#e5e7eb;border:none;border-radius:6px;padding:8px 10px;cursor:pointer">Reset</button>
        </div>
      </div>`;
    document.body.appendChild(panel);
    const apply = panel.querySelector('#canva_apply');
    const reset = panel.querySelector('#canva_reset');
    const colorInput = panel.querySelector('#canva_color');
    const sizeInput = panel.querySelector('#canva_title_size');
    function applyTheme(){
      const color = colorInput.value;
      // apply to all [data-canva-field] for name and subtitle
      document.querySelectorAll('[data-canva-field]').forEach(el => {
        if (el.dataset.canvaField === 'name'){
          el.style.color = color;
          el.style.fontSize = sizeInput.value + 'px';
        }
        if (el.dataset.canvaField === 'subtitle'){
          el.style.color = color;
        }
        // save value to localStorage
        const id = el.id;
        if (id){
          const key = `canva_${id}_${el.dataset.canvaField}`;
          localStorage.setItem(key, el.textContent || '');
        }
      });
      // color for globe borders if any
      document.querySelectorAll('.globo-info').forEach(g => {
        g.style.borderLeftColor = color;
      });
    }
    apply.addEventListener('click', applyTheme);
    reset.addEventListener('click', () => {
      colorInput.value = '#C84B31';
      sizeInput.value = 40;
      document.querySelectorAll('[data-canva-field]').forEach(el => {
        el.style.color = '';
        el.style.fontSize = '';
      });
      document.querySelectorAll('.globo-info').forEach(g => g.style.borderLeftColor = '');
    });
    document.getElementById('canva_editor_close').addEventListener('click', ()=> panel.remove());
  });
});
})();
