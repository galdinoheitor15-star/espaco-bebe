// Ateliê Espaço Bebê — abertura bordada, cenas, catálogo no bastidor e encomenda pelo WhatsApp
import Lenis from '../vendor/lenis.mjs';
import { PRODUTOS, LINHAS, WHATS, reais } from './dados.js';

const { gsap, ScrollTrigger, MotionPathPlugin } = window;
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PC = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';
const CEL = '(max-width: 899px) and (prefers-reduced-motion: no-preference)';
const NS = 'http://www.w3.org/2000/svg';

/* ---------- Encomenda (estado) ---------- */
const CHAVE = 'eb_encomenda';
let sacola = [];
try { sacola = (JSON.parse(localStorage.getItem(CHAVE)) || []).filter(i => PRODUTOS.some(p => p.id === i.id)); } catch (e) { }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch (e) { } };

/* ---------- Rolagem suave ---------- */
let lenis = null;
if (!calmo) {
  lenis = new Lenis({ lerp: 0.095, autoRaf: false, prevent: n => !!n.closest?.('.sacola, .vitrine__lista') });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href').length < 2) return;
  const id = a.getAttribute('href');
  if (id === '#conteudo' || !$(id)) return;
  e.preventDefault(); fecharMenu();
  if (lenis) lenis.scrollTo(id === '#inicio' ? 0 : $(id), { duration: 1.5 });
  else $(id).scrollIntoView();
  history.replaceState(null, '', id);
});

/* ---------- Topo e menu ---------- */
const topo = $('#topo');
let ultimoY = 0;
addEventListener('scroll', () => {
  const y = scrollY;
  topo.classList.toggle('rolou', y > 40);
  if (y > 700 && y > ultimoY + 4 && !menuAberto()) topo.classList.add('some');
  if (y < ultimoY - 4) topo.classList.remove('some');
  ultimoY = y;
}, { passive: true });
const botaoMenu = $('.topo__menu'), menuCel = $('#menu-cel');
const menuAberto = () => botaoMenu.getAttribute('aria-expanded') === 'true';
function fecharMenu() {
  if (!menuAberto()) return;
  botaoMenu.setAttribute('aria-expanded', 'false'); botaoMenu.setAttribute('aria-label', 'Abrir menu');
  menuCel.hidden = true; lenis?.start();
}
botaoMenu.addEventListener('click', () => {
  if (menuAberto()) return fecharMenu();
  botaoMenu.setAttribute('aria-expanded', 'true'); botaoMenu.setAttribute('aria-label', 'Fechar menu');
  menuCel.hidden = false; topo.classList.add('rolou'); lenis?.stop();
  if (!calmo) gsap.from($$('a', menuCel), { x: -30, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out' });
});

/* ---------- Abertura: a linha borda o coração ---------- */
function bordar(path, dur, ease = 'power1.inOut') {
  // desenha um tracejado como se fosse costurado: uma máscara revela o pesponto aos poucos
  const svg = path.ownerSVGElement;
  let defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(NS, 'defs'), svg.firstChild);
  const id = 'm' + Math.random().toString(36).slice(2, 8);
  const m = document.createElementNS(NS, 'mask'); m.id = id; m.setAttribute('maskUnits', 'userSpaceOnUse');
  const bb = path.getBBox(); m.setAttribute('x', bb.x - 20); m.setAttribute('y', bb.y - 20); m.setAttribute('width', bb.width + 40); m.setAttribute('height', bb.height + 40);
  const p = path.cloneNode(); p.removeAttribute('class');
  p.setAttribute('style', 'fill:none;stroke:#fff;stroke-width:14;stroke-linecap:round');
  const L = path.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
  m.appendChild(p); defs.appendChild(m); path.setAttribute('mask', `url(#${id})`);
  return gsap.to(p, { strokeDashoffset: 0, duration: dur, ease });
}

function entradaInicio() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.inicio__titulo .l > span', { yPercent: 115, duration: 1.3, stagger: .1 })
    .from('[data-bastidor-inicio]', { scale: .55, rotation: -35, opacity: 0, duration: 1.6, ease: 'elastic.out(1, .75)' }, 0)
    .from('[data-bastidor-inicio] img', { scale: 1.4, duration: 2 }, .1)
    .from('[data-sol]', { y: 260, opacity: 0, duration: 2, ease: 'power3.out' }, .2)
    .from('[data-cacto]', { scaleY: 0, scaleX: .6, duration: 1.2, ease: 'back.out(1.8)' }, .7)
    .from('[data-fuxico]', { scale: 0, rotation: -180, duration: 1.2, ease: 'back.out(1.6)' }, .85)
    .from('.inicio [data-entra]', { y: 24, opacity: 0, duration: 1, stagger: .09 }, .35)
    .from('.topo__dentro', { y: -24, opacity: 0, duration: .9 }, .4);
  return tl;
}

function abertura() {
  const caixa = $('#abertura');
  if (calmo || document.documentElement.classList.contains('ja-abriu')) {
    caixa.remove(); if (!calmo) entradaInicio(); return;
  }
  lenis?.stop();
  const [coracao, pontos] = $$('path', caixa);
  const alvo = () => { const r = $('[data-bastidor-inicio]').getBoundingClientRect(); return `${r.left + r.width / 2}px ${r.top + r.height / 2}px`; };
  const tl = gsap.timeline();
  tl.add(bordar(coracao, 1.7), .1)
    .add(bordar(pontos, .9), .9)
    .to('.abertura__logo', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 1.2)
    .fromTo('.abertura__logo', { y: 16 }, { y: 0, duration: 1, ease: 'power3.out' }, 1.2)
    .to([coracao.ownerSVGElement, '.abertura__logo'], { scale: .9, opacity: 0, duration: .5, ease: 'power2.in' }, 2.6)
    .fromTo(caixa, { clipPath: () => `circle(150% at ${alvo()})` }, { clipPath: () => `circle(0% at ${alvo()})`, duration: 1.2, ease: 'expo.inOut' }, 2.9)
    .add(entradaInicio(), 3.25)
    .add(() => { caixa.remove(); try { sessionStorage.setItem('eb_abriu', '1'); } catch (e) { } lenis?.start(); }, 4.1);
  $('.abertura__pular').addEventListener('click', () => tl.progress(.7));
}
document.fonts.ready.then(abertura);

/* ---------- Início: sol, cacto e serra ---------- */
if (!calmo) {
  gsap.to('[data-sol]', { rotation: 360, duration: 90, repeat: -1, ease: 'none' });
  gsap.to('.pesponto', { strokeDashoffset: -170, duration: 6, repeat: -1, ease: 'none' });
  const st = { trigger: '.inicio', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.inicio__ceu', { yPercent: 40, ease: 'none', scrollTrigger: st });
  gsap.to('[data-bastidor-inicio]', { rotation: 10, yPercent: 10, ease: 'none', scrollTrigger: st });
  gsap.to('.inicio__serra', { yPercent: -18, ease: 'none', scrollTrigger: st });
}
ScrollTrigger.matchMedia({
  [PC]: () => {
    const camadas = [['[data-sol]', 26], ['[data-cacto]', 18], ['[data-fuxico]', -22], ['[data-bastidor-inicio]', 8]]
      .map(([s, f]) => ({ f, x: gsap.quickTo(s, 'x', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(s, 'y', { duration: 1.2, ease: 'power3.out' }) }));
    const mover = e => { const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5; camadas.forEach(c => { c.x(dx * c.f); c.y(dy * c.f); }); };
    $('.inicio').addEventListener('pointermove', mover);
    return () => $('.inicio').removeEventListener('pointermove', mover);
  },
});

/* ---------- Coleção Renascer ---------- */
const palavras = $$('[data-detalhe]'), dets = $$('.det');
let detAtual = -1;
function mostrarDetalhe(i) {
  if (i === detAtual) return;
  palavras.forEach((p, k) => p.classList.toggle('ativo', k <= i));
  if (!dets.length || !matchMedia(PC).matches) { detAtual = i; return; }
  const novo = dets[Math.max(i, 0)], velho = dets[detAtual];
  if (velho && velho !== novo) gsap.to(velho, { zIndex: 1, duration: 0 });
  gsap.set(novo, { zIndex: 2 });
  gsap.fromTo(novo, { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(75% at 50% 60%)', duration: 1.1, ease: 'expo.inOut' });
  gsap.fromTo(novo.querySelector('img'), { scale: 1.3 }, { scale: 1, duration: 1.4, ease: 'expo.out' });
  detAtual = i;
}
ScrollTrigger.matchMedia({
  [PC]: () => {
    gsap.set(dets, { clipPath: 'circle(0% at 50% 60%)' });
    gsap.set(dets[0], { clipPath: 'circle(75% at 50% 60%)', zIndex: 2 }); detAtual = 0;
    gsap.fromTo('[data-placa]', { rotation: -24, y: -60, opacity: 0 }, { rotation: 0, y: 0, opacity: 1, duration: 2.2, ease: 'elastic.out(1, .35)', scrollTrigger: { trigger: '.renascer', start: 'top 70%' } });
    ScrollTrigger.create({
      trigger: '.renascer', start: 'top top', end: () => '+=' + innerHeight * 2.2, pin: '.renascer__palco', anticipatePin: 1,
      onUpdate: s => mostrarDetalhe(Math.min(3, Math.floor(s.progress * 4.4))),
    });
    return () => { gsap.set(dets, { clearProps: 'all' }); detAtual = -1; };
  },
  [CEL]: () => {
    gsap.fromTo('[data-placa]', { rotation: -18, opacity: 0 }, { rotation: 0, opacity: 1, duration: 2, ease: 'elastic.out(1, .4)', scrollTrigger: { trigger: '[data-placa]', start: 'top 85%' } });
    palavras.forEach((p, i) => ScrollTrigger.create({ trigger: p, start: 'top 75%', onEnter: () => mostrarDetalhe(i) }));
  },
});
if (calmo) palavras.forEach(p => p.classList.add('ativo'));

/* ---------- Catálogo no bastidor ---------- */
const lista = $('[data-lista]'), ficha = $('[data-ficha]'), fotoEl = $('[data-foto]'), minis = $('[data-miniaturas]'), bastidor = $('[data-bastidor]');
const linhaBastidor = $('.bastidor__linha circle');
let linhaAtual = 'renascer', prodAtual = null, fotoAtual = 0;
const src = (n, w = 1600) => `img/${n}-${w}.webp`;

function trocarFoto(n, animar = true) {
  if (!animar || calmo) { fotoEl.src = src(n); return; }
  const tecido = fotoEl.parentElement;
  gsap.timeline()
    .to(tecido, { clipPath: 'circle(0% at 50% 50%)', duration: .45, ease: 'power3.in' })
    .add(() => { fotoEl.src = src(n); })
    .to(bastidor, { rotation: '+=14', duration: .9, ease: 'back.out(2)' }, '<.1')
    .fromTo(tecido, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(72% at 50% 50%)', duration: .9, ease: 'expo.out' })
    .fromTo(fotoEl, { scale: 1.25 }, { scale: 1, duration: 1.2, ease: 'expo.out' }, '<');
  const L = 2 * Math.PI * 48.5;
  gsap.fromTo(linhaBastidor, { strokeDasharray: `2.2 1.6`, strokeDashoffset: L, opacity: 0 }, { strokeDashoffset: 0, opacity: .9, duration: 1.4, ease: 'power2.out' });
}

function desenharLista(animar = false) {
  const itens = PRODUTOS.filter(p => p.linha === linhaAtual);
  lista.innerHTML = itens.map(p => `<li><button type="button" data-prod="${p.id}" aria-current="false"><span class="n">${p.nome}</span><span class="v">${p.preco ? reais(p.preco) : 'orçamento'}</span></button></li>`).join('');
  if (!calmo) gsap.from($$('li', lista), { x: -20, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out' });
  escolher(itens[0].id, animar);
}

function escolher(id, animar = true) {
  const p = PRODUTOS.find(p => p.id === id);
  if (!p || (prodAtual === id && animar)) return;
  prodAtual = id; fotoAtual = 0;
  $$('[data-prod]', lista).forEach(b => b.setAttribute('aria-current', b.dataset.prod === id));
  const ativo = $(`[data-prod="${id}"]`, lista);
  if (ativo && lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: ativo.parentElement.offsetLeft - 8, behavior: animar ? 'smooth' : 'auto' });
  fotoEl.alt = `${p.nome}: ${p.resumo}`;
  trocarFoto(p.fotos[0], animar);
  minis.innerHTML = p.fotos.length > 1 ? p.fotos.map((f, i) => `<button type="button" data-mini="${i}" aria-pressed="${i === 0}" aria-label="Ver foto ${i + 1} de ${p.nome}"><img src="${src(f, 800)}" alt="" width="64" height="64" loading="lazy"></button>`).join('') : '';
  const tamanhos = p.tamanhos ? `<fieldset><legend>Tamanho</legend>${p.tamanhos.map((t, i) => `<label class="opcao"><input type="radio" name="tam-${p.id}" value="${t}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}</fieldset>` : '';
  ficha.innerHTML = `
    <p class="ficha__linha cursiva">${LINHAS[p.linha].mao}</p>
    <h3>${p.nome}</h3>
    <p class="ficha__preco">${reais(p.preco)}${p.preco ? '<small>pagamento: 50% para começar, Pix ou cartão</small>' : '<small>valor conforme tema, tecidos e bordado</small>'}</p>
    <p class="ficha__resumo">${p.resumo}</p>
    ${p.itens ? `<ul class="ficha__itens">${p.itens.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
    ${p.nota ? `<p class="ficha__nota">${p.nota}</p>` : ''}
    ${tamanhos}
    <button class="btn" type="button" data-quero>Quero esta peça</button>
    <p class="ficha__ok" data-ok></p>`;
  if (animar && !calmo) gsap.from(ficha.children, { y: 18, opacity: 0, stagger: .05, duration: .7, ease: 'power3.out' });
}
lista.addEventListener('click', e => { const b = e.target.closest('[data-prod]'); if (b) escolher(b.dataset.prod); });
minis.addEventListener('click', e => {
  const b = e.target.closest('[data-mini]'); if (!b) return;
  const i = +b.dataset.mini; if (i === fotoAtual) return; fotoAtual = i;
  $$('[data-mini]', minis).forEach(x => x.setAttribute('aria-pressed', x === b));
  trocarFoto(PRODUTOS.find(p => p.id === prodAtual).fotos[i]);
});
$('[data-filtros]').addEventListener('click', e => {
  const b = e.target.closest('[data-linha]'); if (!b || b.dataset.linha === linhaAtual) return;
  linhaAtual = b.dataset.linha;
  $$('[data-linha]').forEach(x => x.setAttribute('aria-selected', x === b));
  prodAtual = null; desenharLista(true);
});
ficha.addEventListener('click', e => {
  if (!e.target.closest('[data-quero]')) return;
  const p = PRODUTOS.find(p => p.id === prodAtual);
  const tam = $('input[type=radio]:checked', ficha)?.value || '';
  sacola.push({ id: p.id, tamanho: tam }); salvar(); desenharSacola();
  $('[data-ok]', ficha).textContent = 'Adicionada à encomenda ✿';
  topo.classList.remove('some');
  const t = $('.topo__sacola'); t.classList.remove('pulou'); void t.offsetWidth; t.classList.add('pulou');
  if (!calmo) voar();
});
function voar() {
  // uma miniatura da foto sai do bastidor até o botão da encomenda
  const de = bastidor.getBoundingClientRect();
  const alvo = (innerWidth > 760 ? $('.topo__sacola') : $('.barra-cel button')).getBoundingClientRect();
  const b = document.createElement('img'); b.src = fotoEl.src; b.alt = '';
  const s = 90;
  b.style.cssText = `position:fixed;z-index:150;left:${de.left + de.width / 2 - s / 2}px;top:${de.top + de.height / 2 - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 4px #d9ae7c;pointer-events:none`;
  document.body.appendChild(b);
  const dx = alvo.left + alvo.width / 2 - (de.left + de.width / 2), dy = alvo.top + alvo.height / 2 - (de.top + de.height / 2);
  gsap.timeline({ onComplete: () => b.remove() })
    .to(b, { x: dx, duration: .9, ease: 'power2.inOut' }, 0)
    .to(b, { y: dy, duration: .9, ease: 'back.in(1.3)' }, 0)
    .to(b, { scale: .2, rotation: 200, duration: .9, ease: 'power2.in' }, 0);
}
desenharLista();
if (!calmo) gsap.from('[data-bastidor]', { rotation: -60, scale: .7, opacity: 0, duration: 1.8, ease: 'elastic.out(1, .7)', scrollTrigger: { trigger: '.vitrine', start: 'top 75%' } });

/* ---------- Como encomendar: a agulha segue o caminho ---------- */
ScrollTrigger.matchMedia({
  [PC]: () => {
    // redesenha o caminho na medida real da caixa, para a agulha e a linha andarem juntas
    const svg = $('.caminho__svg'), trilha = $('#trilha'), fio = $('.caminho__fio');
    const base = trilha.dataset.d || (trilha.dataset.d = trilha.getAttribute('d'));
    const w = svg.clientWidth, h = svg.clientHeight;
    let k = 0;
    const d = base.replace(/-?\d+(\.\d+)?/g, n => (+n * (k++ % 2 ? h / 600 : w / 1000)).toFixed(1));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    trilha.setAttribute('d', d); fio.setAttribute('d', d);
    const L = fio.getTotalLength();
    gsap.set(fio, { strokeDasharray: L, strokeDashoffset: L });
    const passos = $$('.passo');
    gsap.set(passos, { opacity: 0, y: 30, scale: .96 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-caminho]', start: 'top 75%', end: 'bottom 55%', scrub: 1 } });
    tl.to(fio, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
      .to('[data-agulha]', { motionPath: { path: '#trilha', align: '#trilha', alignOrigin: [0.85, 0.5], autoRotate: true }, ease: 'none', duration: 1 }, 0);
    [0, .28, .55, .82].forEach((t, i) => tl.to(passos[i], { opacity: 1, y: 0, scale: 1, duration: .14, ease: 'back.out(2)' }, t));
    return () => gsap.set([fio, passos, '[data-agulha]'], { clearProps: 'all' });
  },
  [CEL]: () => {
    $$('.passo').forEach(p => gsap.from(p, { x: 30, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 85%' } }));
  },
});

/* ---------- Materiais e ateliê ---------- */
if (!calmo) {
  gsap.to('[data-gira]', { rotation: 540, ease: 'none', scrollTrigger: { trigger: '.materiais', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.m1', { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.materiais', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.m3', { yPercent: -6 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.materiais', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('[data-atelie-foto] img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.atelie', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('[data-atelie-foto]', { clipPath: 'inset(8% 6% 0% 6% round 48px 48px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 48px 48px 0 0)', ease: 'none', scrollTrigger: { trigger: '.atelie', start: 'top bottom', end: 'top 20%', scrub: true } });
  gsap.from('.atelie__mini', { rotation: -20, x: -40, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.atelie__cartao', start: 'top 80%' } });
  const n = $('[data-conta]'), o = { v: 0 };
  gsap.to(o, { v: 4.9, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 85%' }, onUpdate: () => { n.textContent = o.v.toFixed(1).replace('.', ','); } });
}

/* ---------- Sacola de encomenda ---------- */
const caixa = $('#sacola'), itensEl = $('[data-itens]'), vazio = $('[data-vazio]'), totalEl = $('[data-total]'), form = $('[data-form]'), erro = $('[data-erro]');
function desenharSacola() {
  vazio.hidden = sacola.length > 0; form.hidden = sacola.length === 0;
  itensEl.innerHTML = sacola.map((it, i) => {
    const p = PRODUTOS.find(p => p.id === it.id);
    return `<div class="s-item"><img src="${src(p.fotos[0], 800)}" alt=""><span class="s-item__nome">${p.nome}<small>${it.tamanho ? 'Tamanho ' + it.tamanho + ' · ' : ''}${reais(p.preco)}</small></span><button class="s-item__tirar" type="button" data-tirar="${i}" aria-label="Tirar ${p.nome} da encomenda">×</button></div>`;
  }).join('');
  const soma = sacola.reduce((s, it) => s + (PRODUTOS.find(p => p.id === it.id).preco || 0), 0);
  const orc = sacola.some(it => !PRODUTOS.find(p => p.id === it.id).preco);
  totalEl.innerHTML = reais(soma) + (orc ? '<small>+ peças sob orçamento</small>' : '');
  $$('[data-contador]').forEach(c => c.textContent = sacola.length);
}
itensEl.addEventListener('click', e => { const b = e.target.closest('[data-tirar]'); if (b) { sacola.splice(+b.dataset.tirar, 1); salvar(); desenharSacola(); } });
let focoAntes = null;
function abrirSacola() {
  focoAntes = document.activeElement; caixa.hidden = false; lenis?.stop(); desenharSacola();
  if (!calmo) { gsap.fromTo('.sacola__fundo', { opacity: 0 }, { opacity: 1, duration: .35 }); gsap.fromTo('.sacola__painel', { xPercent: 100 }, { xPercent: 0, duration: .65, ease: 'expo.out' }); }
  $('.sacola__fechar').focus();
}
function fecharSacola() {
  const fim = () => { caixa.hidden = true; lenis?.start(); focoAntes?.focus?.(); };
  if (calmo) return fim();
  gsap.to('.sacola__fundo', { opacity: 0, duration: .3 });
  gsap.to('.sacola__painel', { xPercent: 100, duration: .4, ease: 'power3.in', onComplete: fim });
}
$$('[data-abrir-sacola]').forEach(b => b.addEventListener('click', abrirSacola));
$$('[data-fechar-sacola]').forEach(b => b.addEventListener('click', fecharSacola));
addEventListener('keydown', e => {
  if (caixa.hidden) return;
  if (e.key === 'Escape') fecharSacola();
  if (e.key === 'Tab') {
    const f = $$('button, input, textarea', caixa).filter(n => !n.closest('[hidden]') && n.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form), nome = (d.get('nome') || '').trim();
  if (!nome) { erro.textContent = 'Diga seu nome para Vitória saber de quem é a encomenda.'; form.nome.focus(); return; }
  erro.textContent = '';
  const linhas = sacola.map(it => { const p = PRODUTOS.find(p => p.id === it.id); return `• ${p.nome}${it.tamanho ? ` (tamanho ${it.tamanho})` : ''}: ${reais(p.preco)}`; });
  const bebe = (d.get('bebe') || '').trim(), obs = (d.get('obs') || '').trim();
  const soma = sacola.reduce((s, it) => s + (PRODUTOS.find(p => p.id === it.id).preco || 0), 0);
  const msg = `Olá, Vitória! Sou ${nome} e vim pelo site. Quero encomendar:\n\n${linhas.join('\n')}\n\nTotal do catálogo: ${reais(soma)}${sacola.some(it => !PRODUTOS.find(p => p.id === it.id).preco) ? ' + peças sob orçamento' : ''}${bebe ? `\nNome do bebê: ${bebe}` : ''}${obs ? `\nCores, tema ou data: ${obs}` : ''}\nEntrega: ${d.get('entrega')}\n\nPode me passar o prazo e como fazer o sinal?`;
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
desenharSacola();
addEventListener('load', () => ScrollTrigger.refresh());
