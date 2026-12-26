// Pantalla de inicio con tres accesos: Obra, Asistencia y Planificación.
(() => {
  const g = v => { try { return v === undefined ? sessionStorage.getItem('entrada') : sessionStorage.setItem('entrada', v) } catch { } };
  const st = document.createElement('style'), p = document.createElement('section');
  st.textContent = `#puerta{position:fixed;inset:0;z-index:50;background:var(--field);color:#fff;overflow:auto;padding:calc(28px + env(safe-area-inset-top)) 18px calc(28px + env(safe-area-inset-bottom))}
#puerta[hidden]{display:none}
#puerta>div{max-width:620px;margin:auto}
#puerta img{height:52px;width:auto;display:block;margin:0 0 26px}
#puerta h1{margin:0 0 4px}
#puerta p{color:#d5ddff;margin:0 0 22px}
.pu{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:14px}
.pu>*{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:10px;background:#fff;color:#28348a;border-radius:14px;padding:20px 18px;text-align:left;min-height:200px;text-decoration:none;font:600 24px/1.15 "Barlow Semi Condensed",Barlow,sans-serif}
.pu svg{width:64px;height:64px}
.pu .ob{color:#c93a08}
#puas{color:#12753a}
.pu span{color:#141a2a}
.pu small{font:400 15px/1.35 Barlow,system-ui,sans-serif;color:#555d70}
@media(max-width:430px){.pu{grid-template-columns:1fr}
.pu>*{min-height:0;display:grid;grid-template-columns:64px 1fr;gap:2px 16px;align-items:center}
.pu svg{grid-row:1/3}
.pu span{align-self:end}
.pu small{align-self:start}
}
#bini{background:none;border:1px solid #ffffff70;color:#fff;min-height:40px;padding:6px 12px;font-size:15px}`;
  p.id = 'puerta'; p.setAttribute('aria-label', 'Elige a dónde entrar');
  p.innerHTML = `<div><img width="182" height="52" alt="PROM Ingeniería SpA">
<h1>Obras Civiles</h1><p>¿A dónde quieres entrar?</p><div class="pu">
<button type="button" id="puob" class="ob"><svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18M5 18v-2a7 7 0 0 1 14 0v2M10 9.300V6h4v3.300M12 9v4"/></svg><span>Obra</span><small>Reportes diarios, avances, planos y materiales</small></button>
<button type="button" id="puas"><svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2"/></svg><span>Asistencia</span><small>Entrada, salida, colación, traslados y horas extras del día</small></button>
<a id="pupl" href="https://script.google.com/macros/s/AKfycbzkuafs_llNPCz39_y6QOxcR-AEldbGFce4ZQhbdBadaAiQptL579jpcJjUpYOMtZ7r/exec" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4M8 14l1.500 1.500L12 13M15 14.500h2M8 18h1M12 18h5"/></svg><span>Planificación</span><small>Personal por día, viáticos y horas extras. Necesita internet</small></a></div></div>`;
  document.head.append(st); document.body.prepend(p); p.hidden = g() === 'obra';
  p.querySelector('#puob').onclick = () => { g('obra'); p.hidden = true; scrollTo(0, 0) };
  p.querySelector('#puas').onclick = () => { try { sessionStorage.setItem('ir', 'asistencia') } catch { } g('obra'); p.hidden = true; scrollTo(0, 0); dispatchEvent(new Event('ir')) };
  addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button'), h = document.querySelector('header');
    p.querySelector('img').src = h.querySelector('img').src;
    b.type = 'button'; b.id = 'bini'; b.textContent = 'Inicio'; h.querySelector('b').after(b);
    b.onclick = () => { g(''); p.hidden = false; p.querySelector('#puob').focus() };
  });
})();
