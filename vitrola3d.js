/* ==========================================================================
   JamLife · VITROLA 3D — "STAGE MODE"
   Cena 3D em tempo real (Three.js/WebGL): espaço intimista com palco, telão de
   LED com o vídeo do YouTube, moving heads com feixes difusos, lasers, luzes de
   fundo pulsantes e um toca-discos modelado em 3D que funciona de verdade
   (start/stop, 33/45, pitch, CUE, tampa, scratch no vinil).
   Câmeras: Cabine (DJ), Câmera Grua (robótica suave), Órbita e Cinemático.
   ========================================================================== */
import * as THREE from './vendor/three.module.min.js';
import { CSS3DRenderer, CSS3DObject } from './vendor/addons/CSS3DRenderer.js';
import { RoundedBoxGeometry } from './vendor/addons/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/addons/RoomEnvironment.js';

const JL = () => window.JamLife || {};
const V3 = THREE.Vector3;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (dt, k) => 1 - Math.exp(-dt * k);
const smooth = (t) => t * t * (3 - 2 * t);
const angDiff = (a, b) => {
    let d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
};
const lerpAng = (a, b, t) => a + angDiff(a, b) * t;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const fmtTempo = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
// Soma de luz pré-multiplicada: cor += rgb, alfa += a. Sobre o "furo" do telão a luz aparece por cima do vídeo.
const luzAditiva = (mat) => {
    mat.blending = THREE.CustomBlending;
    mat.blendEquation = THREE.AddEquation;
    mat.blendSrc = THREE.OneFactor; mat.blendDst = THREE.OneFactor;
    mat.blendSrcAlpha = THREE.OneFactor; mat.blendDstAlpha = THREE.OneFactor;
    return mat;
};
const ehToque = () => matchMedia('(pointer: coarse)').matches;
const reduzMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Configuração persistida (estado.config.vitrola3d no app principal)  */
/* ------------------------------------------------------------------ */
const CFG_PADRAO = {
    intensidade: 1.0,      // brilho geral das luzes
    velocidade: 1.0,       // velocidade dos movimentos
    spots: true, spotsBpm: true, lasers: true, strobe: true, haze: true, telao: true,
    flashesSeguros: true,  // limita strobes/flashes (fotossensibilidade)
    paleta: 'auto',        // 'auto' | índice | 'custom'
    corCustom: '#38bdf8',
    qualidade: 'auto',     // 'auto' | 'baixa' | 'media' | 'alta'
    sens: 1.0,             // sensibilidade do mouse
    somScratch: true,
    letra: 'auto',         // 'auto' | 'manual' | 'off'
    letraTamanho: 1.0,     // escala do tamanho da fonte da letra (0.5x a 1.5x)
    autoCena: false,       // troca de cena automática a cada 16 compassos
    gruaAuto: false,       // câmera grua automática sincronizada com o modo de luzes
    direcao: true,         // diretor de luz: segue o roteiro montado a partir da letra (e do clipe)
    camera: 'cabine',
    tampa: 0               // 0 aberta · 1 inclinada · 2 fechada
};
function lerCfg() {
    const raiz = JL().config ? JL().config() : {};
    raiz.vitrola3d = Object.assign({}, CFG_PADRAO, raiz.vitrola3d || {});
    if (raiz.vitrola3d.camera === 'pista') raiz.vitrola3d.camera = 'grua';
    return raiz.vitrola3d;
}
function salvarCfg() { try { JL().salvar && JL().salvar(); } catch (e) {} }

const PALETAS = [
    { nome: 'Safira', c: ['#38bdf8', '#2563eb', '#7dd3fc'] },
    { nome: 'Neon', c: ['#ec4899', '#a855f7', '#22d3ee'] },
    { nome: 'Fogo', c: ['#f59e0b', '#ef4444', '#fde047'] },
    { nome: 'Esmeralda', c: ['#10b981', '#2dd4bf', '#38bdf8'] },
    { nome: 'Carmesim', c: ['#f43f5e', '#ffffff', '#a855f7'] }
];

/* ------------------------------------------------------------------ */
/* Cenas de luz (teclas 1–0)                                           */
/* ------------------------------------------------------------------ */
const CENAS = [
    { id: 'holofotes', nome: 'Holofotes', icone: '◎' },
    { id: 'laser', nome: 'Laser Show', icone: '⟋' },
    { id: 'aurora', nome: 'Aurora', icone: '≋' },
    { id: 'rave', nome: 'Strobe Rave', icone: '✦' },
    { id: 'neon', nome: 'Pulse Neon', icone: '◉' },
    { id: 'noir', nome: 'Noir', icone: '◐' },
    { id: 'tempestade', nome: 'Tempestade', icone: 'ϟ' },
    { id: 'eclipse', nome: 'Eclipse', icone: '●' },
    { id: 'vortice', nome: 'Vórtice', icone: '◌' },
    { id: 'cyber', nome: 'Cyber', icone: '⌗' },
    { id: 'fundo', nome: 'Só Fundo', icone: '⚡', tecla: '-' }
];

const CAMERAS = [
    { id: 'cabine', nome: 'Cabine do DJ' },
    { id: 'grua', nome: 'Câmera Grua' },
    { id: 'orbita', nome: 'Órbita' },
    { id: 'cinema', nome: 'Cinemático' }
];

/* ------------------------------------------------------------------ */
/* Texturas procedurais                                                */
/* ------------------------------------------------------------------ */
function canvasTex(w, h, desenhar, { srgb = true, repeat = null } = {}) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    desenhar(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
    return t;
}
const texBrilho = () => canvasTex(128, 128, (g, w) => {
    const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,0.95)');
    gr.addColorStop(0.28, 'rgba(255,255,255,0.45)');
    gr.addColorStop(0.65, 'rgba(255,255,255,0.12)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, w);
}, { srgb: false });
const texVinil = () => canvasTex(1024, 1024, (g, w) => {
    const c = w / 2;
    g.fillStyle = '#070708'; g.fillRect(0, 0, w, w);
    for (let r = c; r > c * 0.36; r -= 1.6) {
        const l = 8 + Math.random() * 10 + (Math.abs(r - c * 0.7) < 3 ? 14 : 0);
        g.strokeStyle = `rgb(${l},${l},${l + 2})`;
        g.lineWidth = 1.1;
        g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.stroke();
    }
    // faixas entre músicas
    [0.82, 0.66, 0.52].forEach((f) => { g.strokeStyle = '#020202'; g.lineWidth = 5; g.beginPath(); g.arc(c, c, c * f, 0, Math.PI * 2); g.stroke(); });
    g.strokeStyle = '#151518'; g.lineWidth = 10; g.beginPath(); g.arc(c, c, c - 5, 0, Math.PI * 2); g.stroke();
});
const texTampoDeck = () => canvasTex(1024, 800, (g, w, h) => {
    g.fillStyle = '#15181f'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 2) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`; g.fillRect(x, 0, 1, h); }
    g.fillStyle = 'rgba(226,232,240,0.85)';
    g.font = '700 30px Inter, Arial, sans-serif';
    g.fillText('▲ audio-technica', 40, h - 34);
    g.font = '600 18px "JetBrains Mono", monospace';
    g.fillStyle = 'rgba(148,163,184,0.8)';
    g.fillText('AT-LP120X · DIRECT DRIVE', w - 330, h - 36);
    g.fillText('START', 42, h - 150);
    g.fillText('33   45', 160, h - 92);
    g.fillText('PITCH', w - 140, h - 330);
    g.fillText('+', w - 98, h - 300); g.fillText('–', w - 98, h - 60);
    g.fillText('SPEED', w - 140, 70);
    g.fillText('CUE', w - 150, 320);
});
const texPontosStrobe = () => canvasTex(1024, 32, (g, w, h) => {
    g.fillStyle = '#9aa3b2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 180; i++) { g.fillStyle = '#2b2f38'; g.fillRect(i * (w / 180) + 1, 8, 2.5, 16); }
}, { srgb: true });

/* ------------------------------------------------------------------ */
/* Shaders                                                             */
/* ------------------------------------------------------------------ */
const feixeVS = `
    uniform float uLen;
    varying float vAlong;
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vW;
    void main() {
        vAlong = clamp(-position.y / uLen, 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vW = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * mv;
    }`;
const feixeFS = `
    uniform vec3 uColor;
    uniform float uIntensity;
    uniform float uTime;
    uniform float uHaze;
    varying float vAlong;
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vW;
    void main() {
        float ndv = abs(dot(normalize(vN), normalize(vV)));
        float edge = pow(smoothstep(0.06, 0.96, ndv), 2.35);
        float fade = pow(1.0 - vAlong, 1.85) * smoothstep(0.0, 0.085, vAlong);
        float n = 0.76 + 0.24 * sin(vW.y * 2.1 + uTime * 0.8 + vW.x * 1.5) * sin(vW.z * 1.7 - uTime * 0.5);
        float a = edge * fade * uIntensity * mix(0.62, n, uHaze);
        gl_FragColor = vec4(uColor * a, clamp(a * 0.5, 0.0, 1.0));
    }`;
const laserFS = `
    uniform vec3 uColor;
    uniform float uIntensity;
    varying float vAlong;
    varying vec3 vN;
    varying vec3 vV;
    void main() {
        float core = pow(abs(dot(normalize(vN), normalize(vV))), 3.0);
        float fade = (1.0 - vAlong * 0.75) * smoothstep(0.0, 0.01, vAlong);
        float a = core * fade * uIntensity;
        gl_FragColor = vec4(mix(uColor, vec3(1.0), core * 0.35) * a, clamp(a, 0.0, 1.0));
    }`;
const painelFS = `
    uniform float uTime; uniform float uBass; uniform float uMid; uniform vec3 uC1; uniform vec3 uC2; uniform float uMode; uniform float uOn;
    varying vec2 vUv;
    void main() {
        vec2 uv = vUv;
        vec2 cell = vec2(floor(uv.x * 10.0), floor(uv.y * 30.0));
        vec2 f = fract(vec2(uv.x * 10.0, uv.y * 30.0));
        float led = smoothstep(0.5, 0.36, length(f - 0.5));
        float h = 0.18 + 0.75 * abs(sin(cell.x * 1.7 + uTime * (1.2 + uMode * 0.3))) * (0.45 + uBass * 0.7);
        float bar = step(uv.y, h);
        float wave = 0.5 + 0.5 * sin(uv.y * 9.0 - uTime * 3.0 + cell.x);
        float v = mix(bar, wave * (0.3 + uMid), step(4.5, uMode));
        vec3 col = mix(uC1, uC2, uv.y) * (0.25 + v * 1.6) * led;
        gl_FragColor = vec4(col * uOn, 1.0);
    }`;
const painelVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

/* ------------------------------------------------------------------ */
/* Módulo                                                              */
/* ------------------------------------------------------------------ */
let M = null; // instância ativa

function criar(faixaInicial) {
    const cfg = lerCfg();
    const qualidade = (() => {
        if (cfg.qualidade !== 'auto') return cfg.qualidade;
        const fraco = ehToque() || (navigator.hardwareConcurrency || 8) <= 4 || (JL().modoDesempenho && JL().modoDesempenho());
        return fraco ? 'baixa' : 'alta';
    })();
    const Q = {
        baixa: { pr: 1, haze: 220, spots: 2, aa: false },
        media: { pr: 1.25, haze: 420, spots: 4, aa: true },
        alta: { pr: Math.min(2, window.devicePixelRatio || 1), haze: 650, spots: 6, aa: true }
    }[qualidade] || { pr: 1, haze: 300, spots: 3, aa: true };

    /* ---------------- DOM ---------------- */
    const root = document.createElement('section');
    root.className = 'v3d';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Vitrola 3D — palco imersivo');
    root.innerHTML = `
        <div class="v3d-css"></div>
        <canvas class="v3d-canvas" tabindex="0" aria-label="Palco 3D"></canvas>
        <div class="v3d-flash"></div>
        <div class="v3d-vignette"></div>
        <div class="v3d-hud">
            <header class="v3d-top">
                <div class="v3d-now">
                    <img class="v3d-now-cover" src="img/perfil-fm.jpg" alt="">
                    <div class="v3d-now-text">
                        <span class="v3d-kicker">Tocando agora</span>
                        <strong class="v3d-title">—</strong>
                        <small class="v3d-artist">—</small>
                        <div class="v3d-progress"><i></i></div>
                        <div class="v3d-roteiro" title="Roteiro de luz montado pela letra: azul verso · roxo pré-refrão · vermelho refrão · amarelo ponte · verde instrumental"></div>
                        <span class="v3d-time">0:00 / 0:00</span>
                    </div>
                </div>
                <form class="v3d-search" autocomplete="off" role="search">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                    <input type="text" placeholder="Música, artista ou link do YouTube" aria-label="Buscar música">
                    <kbd>/</kbd>
                    <button type="submit">Tocar</button>
                </form>
                <div class="v3d-actions">
                    <button type="button" data-a="camera" title="Trocar câmera (V)"><span class="v3d-cam-nome">Cabine do DJ</span><kbd>V</kbd></button>
                    <button type="button" data-a="tampa" title="Tampa (T)"><span class="v3d-tampa-nome">Tampa aberta</span><kbd>T</kbd></button>
                    <button type="button" data-a="spotsBpm" title="Holofotes automáticos seguindo o BPM (O)">Holofotes BPM<kbd>O</kbd></button>
                    <button type="button" data-a="mesa" title="Mesa de luz (M)">Mesa de luz<kbd>M</kbd></button>
                    <button type="button" data-a="full" title="Tela cheia (F)">Tela cheia<kbd>F</kbd></button>
                    <button type="button" data-a="sair" class="v3d-sair" title="Sair (Esc)">Sair<kbd>Esc</kbd></button>
                </div>
            </header>

            <div class="v3d-crosshair" aria-hidden="true"></div>
            <div class="v3d-prompt" aria-live="polite"></div>
            <div class="v3d-tip" aria-hidden="true"></div>
            <div class="v3d-scratch" aria-hidden="true"></div>
            <div class="v3d-yt-erro" hidden></div>

            <div class="v3d-lyrics" aria-live="polite"><p class="l-prev"></p><p class="l-cur"></p><p class="l-next"></p></div>

            <footer class="v3d-bottom">
                <div class="v3d-deckbar">
                    <button type="button" data-a="play" class="v3d-play" title="Play/Pause (Espaço)">❚❚</button>
                    <button type="button" data-a="rew" title="-10s (,)">«10</button>
                    <button type="button" data-a="fwd" title="+10s (.)">10»</button>
                    <span class="v3d-rpm">33⅓ · 1.00x</span>
                </div>
                <nav class="v3d-hotbar" aria-label="Cenas de luz">
                    ${CENAS.map((c, i) => { const k = c.tecla || String((i + 1) % 10); return `<button type="button" data-cena="${i}" title="${c.nome} (${k})"><kbd>${k}</kbd><b>${c.icone}</b><span>${c.nome}</span></button>`; }).join('')}
                </nav>
                <div class="v3d-beat">
                    <i class="v3d-beat-dot"></i>
                    <span class="v3d-secao" title="Trecho da música segundo o diretor de luz (G liga/desliga)"></span>
                    <span class="v3d-bpm">110 BPM</span>
                    <button type="button" data-a="tap" title="Bater o tempo (Y)">TAP<kbd>Y</kbd></button>
                    <button type="button" data-a="drop" title="Drop! (C)">DROP<kbd>C</kbd></button>
                </div>
            </footer>
            <div class="v3d-help"></div>
            <div class="v3d-toasts" aria-live="polite"></div>
            <div class="v3d-joy" aria-hidden="true"><i></i></div>

            <aside class="v3d-panel" hidden aria-label="Mesa de luz">
                <header><strong>Mesa de luz</strong><button type="button" data-a="mesa" aria-label="Fechar">✕</button></header>
                <div class="v3d-panel-body">
                    <label class="v3d-row">Intensidade <output data-o="intensidade"></output><input type="range" min="0.2" max="2" step="0.05" data-c="intensidade"></label>
                    <label class="v3d-row">Velocidade <output data-o="velocidade"></output><input type="range" min="0.2" max="3" step="0.05" data-c="velocidade"></label>
                    <div class="v3d-group"><span>Paleta</span>
                        <div class="v3d-chips">
                            <button type="button" data-paleta="auto">Auto (capa)</button>
                            ${PALETAS.map((p, i) => `<button type="button" data-paleta="${i}" style="--c1:${p.c[0]};--c2:${p.c[1]}">${p.nome}</button>`).join('')}
                            <label class="v3d-cor">Cor <input type="color" data-c="corCustom"></label>
                        </div>
                    </div>
                    <div class="v3d-group"><span>Canais</span>
                        <div class="v3d-chips">
                            ${[['spots', 'Moving heads'], ['lasers', 'Lasers'], ['strobe', 'Strobes'], ['haze', 'Fumaça'], ['telao', 'Painéis LED']].map(([k, n]) => `<label class="v3d-tog"><input type="checkbox" data-c="${k}">${n}</label>`).join('')}
                        </div>
                    </div>
                    <div class="v3d-group"><span>Show</span>
                        <div class="v3d-chips">
                            <label class="v3d-tog"><input type="checkbox" data-c="direcao">Diretor de luz pela letra e clipe (G)</label>
                            <label class="v3d-tog"><input type="checkbox" data-c="spotsBpm">Holofotes automáticos no BPM (O)</label>
                            <label class="v3d-tog"><input type="checkbox" data-c="gruaAuto">Grua automática no BPM e luz (U)</label>
                            <label class="v3d-tog"><input type="checkbox" data-c="autoCena">Troca automática de cena</label>
                            <label class="v3d-tog"><input type="checkbox" data-c="flashesSeguros">Flashes seguros</label>
                            <label class="v3d-tog"><input type="checkbox" data-c="somScratch">Som de scratch</label>
                        </div>
                    </div>
                    <div class="v3d-group"><span>Ritmo das luzes</span>
                        <div class="v3d-chips">
                            <button type="button" data-a="tap">Tap BPM</button>
                            <button type="button" data-a="mic">Microfone</button>
                            <button type="button" data-a="pc" title="Compartilhe esta aba (com áudio): as luzes leem o som e as imagens do clipe — cortes, brilho e cores">Clipe + áudio do PC</button>
                        </div>
                    </div>
                    <label class="v3d-row">Letra <select data-c="letra"><option value="auto">Automática</option><option value="manual">Manual (J/K)</option><option value="off">Oculta</option></select></label>
                    <label class="v3d-row">Tamanho da letra <output data-o="letraTamanho"></output><input type="range" min="0.5" max="1.5" step="0.05" data-c="letraTamanho"></label>
                    <label class="v3d-row">Qualidade <select data-c="qualidade"><option value="auto">Automática</option><option value="baixa">Baixa</option><option value="media">Média</option><option value="alta">Alta</option></select></label>
                    <label class="v3d-row">Sensibilidade do mouse <output data-o="sens"></output><input type="range" min="0.3" max="2.5" step="0.05" data-c="sens"></label>
                    <p class="v3d-keys">
                        <b>Cabine:</b> WASD/setas miram as luzes · arraste para olhar · roda = zoom · clique nos controles da vitrola · arraste o disco = scratch<br>
                        <b>Câmera Grua:</b> WASD move suavemente · R/Z ou roda sobe/desce · Shift acelera · arraste gira a cabeça · U liga/desliga grua automática (segue o modo de luz) · setas miram luzes · E cabine<br>
                        <b>Diretor de luz:</b> lê a letra sincronizada (refrão, pré-refrão, ponte, pausas, palavras como fogo/chuva/luz) e, com "Clipe + áudio do PC", os cortes e cores do clipe · G liga/desliga<br>
                        <b>Sempre:</b> 1–0 e - cenas (Só Fundo) · O holofotes BPM · Q paleta · P piscar fundo (manual) · B blackout · X strobe · C drop · Y tap · Espaço play · , . ±10s · [ ] pitch · T tampa · V câmera · H esconde HUD · L letra
                    </p>
                </div>
            </aside>
        </div>
        <div class="v3d-loading">
            <div class="v3d-loading-box">
                <span class="v3d-loading-logo">JAMLIFE <b>STAGE</b></span>
                <div class="v3d-loading-bar"><i></i></div>
                <small class="v3d-loading-tip">Montando o palco…</small>
            </div>
        </div>`;
    document.body.appendChild(root);
    const $ = (s) => root.querySelector(s);
    const $$ = (s) => Array.from(root.querySelectorAll(s));
    const canvas = $('.v3d-canvas');
    const cssLayer = $('.v3d-css');
    const loadBar = $('.v3d-loading-bar i');
    const setLoad = (p, tip) => { loadBar.style.width = `${Math.round(p * 100)}%`; if (tip) $('.v3d-loading-tip').textContent = tip; };

    /* ---------------- Renderers ---------------- */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: Q.aa, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Q.pr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    const cssRenderer = new CSS3DRenderer();
    cssLayer.appendChild(cssRenderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04050a);
    scene.fog = new THREE.FogExp2(0x04050a, 0.028);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.22;

    const camera = new THREE.PerspectiveCamera(55, 1, 0.03, 120);
    camera.position.set(0, 3, 4);

    const descartaveis = [];
    const track = (o) => { descartaveis.push(o); return o; };

    /* ---------------- Materiais base ---------------- */
    const matEscuro = track(new THREE.MeshStandardMaterial({ color: 0x0a0c12, roughness: 0.85, metalness: 0.1 }));
    const matMetal = track(new THREE.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 0.35, metalness: 0.85 }));
    const matTruss = track(new THREE.MeshStandardMaterial({ color: 0x8b93a3, roughness: 0.35, metalness: 0.9 }));
    const glowTex = track(texBrilho());

    /* ================================================================ */
    /*  AMBIENTE: sala, piso, palco, telão, caixas de som                */
    /* ================================================================ */
    const sala = new THREE.Mesh(track(new THREE.BoxGeometry(46, 16, 40)), track(new THREE.MeshStandardMaterial({ color: 0x06070b, roughness: 0.95, side: THREE.BackSide })));
    sala.position.set(0, 7.9, 0);
    scene.add(sala);

    const piso = new THREE.Mesh(track(new THREE.PlaneGeometry(46, 40)), track(new THREE.MeshStandardMaterial({ color: 0x0b0d13, roughness: 0.26, metalness: 0.55 })));
    piso.rotation.x = -Math.PI / 2;
    scene.add(piso);

    // Palco
    const PALCO = { z0: -14.5, z1: -4.5, y: 1.0, w: 18 };
    const palco = new THREE.Mesh(track(new RoundedBoxGeometry(PALCO.w, PALCO.y, PALCO.z1 - PALCO.z0, 2, 0.05)), track(new THREE.MeshStandardMaterial({ color: 0x0d1018, roughness: 0.4, metalness: 0.4 })));
    palco.position.set(0, PALCO.y / 2, (PALCO.z0 + PALCO.z1) / 2);
    scene.add(palco);
    // fita de LED na borda do palco
    const matFita = track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false }));
    const fita = new THREE.Mesh(track(new THREE.BoxGeometry(PALCO.w, 0.04, 0.04)), matFita);
    fita.position.set(0, PALCO.y - 0.06, PALCO.z1 + 0.01);
    scene.add(fita);

    // Telão (o vídeo do YouTube aparece através de um "furo" na cena WebGL)
    const TELAO = { w: 14.2, h: 14.2 * 9 / 16, z: -13.6, y: 1.4 + (14.2 * 9 / 16) / 2 };
    const molduraTelao = new THREE.Mesh(track(new RoundedBoxGeometry(TELAO.w + 0.5, TELAO.h + 0.5, 0.3, 2, 0.08)), matEscuro);
    molduraTelao.position.set(0, TELAO.y, TELAO.z - 0.2);
    scene.add(molduraTelao);
    const matFuro = track(new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, blending: THREE.NoBlending, side: THREE.DoubleSide, fog: false, toneMapped: false }));
    const furoTelao = new THREE.Mesh(track(new THREE.PlaneGeometry(TELAO.w, TELAO.h)), matFuro);
    furoTelao.position.set(0, TELAO.y, TELAO.z);
    furoTelao.visible = false;
    scene.add(furoTelao);
    // tela de espera (capa do álbum gigante) quando não há vídeo
    const matTelaoIdle = track(new THREE.MeshBasicMaterial({ color: 0x8899aa, toneMapped: false, fog: false }));
    const telaoIdle = new THREE.Mesh(track(new THREE.PlaneGeometry(TELAO.w, TELAO.h)), matTelaoIdle);
    telaoIdle.position.copy(furoTelao.position);
    scene.add(telaoIdle);
    const matBordaTelao = track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false }));
    [[0, TELAO.h / 2 + 0.28, TELAO.w + 0.6, 0.05], [0, -TELAO.h / 2 - 0.28, TELAO.w + 0.6, 0.05], [TELAO.w / 2 + 0.28, 0, 0.05, TELAO.h + 0.6], [-TELAO.w / 2 - 0.28, 0, 0.05, TELAO.h + 0.6]].forEach(([x, y, w, h]) => {
        const b = new THREE.Mesh(track(new THREE.BoxGeometry(w, h, 0.05)), matBordaTelao);
        b.position.set(x, TELAO.y + y, TELAO.z + 0.02);
        scene.add(b);
    });

    // Painéis LED laterais (equalizador)
    const uPainel = { uTime: { value: 0 }, uBass: { value: 0 }, uMid: { value: 0 }, uC1: { value: new THREE.Color() }, uC2: { value: new THREE.Color() }, uMode: { value: 0 }, uOn: { value: 1 } };
    const matPainel = track(new THREE.ShaderMaterial({ uniforms: uPainel, vertexShader: painelVS, fragmentShader: painelFS, toneMapped: false }));
    [-1, 1].forEach((s) => {
        const p = new THREE.Mesh(track(new THREE.PlaneGeometry(2.4, 7.2)), matPainel);
        p.position.set(s * (TELAO.w / 2 + 2.3), 4.8, TELAO.z + 0.6);
        p.rotation.y = -s * 0.22;
        scene.add(p);
    });

    // Caixas de som (cones pulsam com o grave)
    const cones = [];
    const matCone = track(new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.6, metalness: 0.3 }));
    [-1, 1].forEach((s) => {
        const torre = new THREE.Group();
        torre.position.set(s * 10.4, PALCO.y, -6.2);
        torre.rotation.y = -s * 0.35;
        for (let k = 0; k < 3; k++) {
            const cx = new THREE.Mesh(track(new RoundedBoxGeometry(1.5, 1.4, 1.1, 2, 0.04)), matEscuro);
            cx.position.y = 0.7 + k * 1.42;
            torre.add(cx);
            const cone = new THREE.Mesh(track(new THREE.CylinderGeometry(0.5, 0.36, 0.12, 32)), matCone);
            cone.rotation.x = Math.PI / 2;
            cone.position.set(0, 0.7 + k * 1.42, 0.56);
            torre.add(cone);
            cones.push(cone);
        }
        scene.add(torre);
    });

    // Treliça (truss) sobre o palco
    const TRUSS_Y = 9.2;
    const truss = new THREE.Group();
    const tubo = (x1, y1, z1, x2, y2, z2, r = 0.045) => {
        const a = new V3(x1, y1, z1); const b = new V3(x2, y2, z2);
        const len = a.distanceTo(b);
        const m = new THREE.Mesh(track(new THREE.CylinderGeometry(r, r, len, 8)), matTruss);
        m.position.copy(a).add(b).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(new V3(0, 1, 0), b.clone().sub(a).normalize());
        truss.add(m);
    };
    [[-9.5, -5.0], [-9.5, -11.0], [9.5, -5.0], [9.5, -11.0]].forEach(([x, z]) => { tubo(x, 0, z, x, TRUSS_Y + 0.3, z, 0.08); });
    [-5.0, -11.0].forEach((z) => {
        tubo(-9.5, TRUSS_Y, z, 9.5, TRUSS_Y, z); tubo(-9.5, TRUSS_Y + 0.4, z, 9.5, TRUSS_Y + 0.4, z);
        for (let x = -9.5; x < 9.5; x += 1) tubo(x, TRUSS_Y, z, x + 1, TRUSS_Y + 0.4, z, 0.02);
    });
    [-9.5, 9.5].forEach((x) => { tubo(x, TRUSS_Y, -5.0, x, TRUSS_Y, -11.0); tubo(x, TRUSS_Y + 0.4, -5.0, x, TRUSS_Y + 0.4, -11.0); });
    scene.add(truss);

    // Luzes de base (preenchimento discreto para ler as silhuetas)
    const hemi = new THREE.HemisphereLight(0x1c2a4a, 0x050608, 0.55);
    scene.add(hemi);
    const luzDeck = new THREE.SpotLight(0xdbe7ff, 18, 6, 0.55, 0.8, 1.6);
    scene.add(luzDeck, luzDeck.target);
    const luzStrobe = new THREE.PointLight(0xffffff, 0, 40, 1.4);
    luzStrobe.position.set(0, 8, -6);
    scene.add(luzStrobe);

    setLoad(0.25, 'Pendurando os moving heads…');

    /* ================================================================ */
    /*  MOVING HEADS + FEIXES VOLUMÉTRICOS + POÇAS DE LUZ                 */
    /* ================================================================ */
    const N_HEADS = 8;
    const BEAM_LEN = 22;
    const geoFeixe = track(new THREE.ConeGeometry(BEAM_LEN, BEAM_LEN, 40, 1, true));
    geoFeixe.translate(0, -BEAM_LEN / 2, 0);
    const geoPoca = track(new THREE.PlaneGeometry(1, 1));
    geoPoca.rotateX(-Math.PI / 2);
    const heads = [];
    for (let i = 0; i < N_HEADS; i++) {
        const x = -7.7 + i * (15.4 / (N_HEADS - 1));
        const z = i % 2 ? -11.0 : -5.0;
        const base = new THREE.Group();
        base.position.set(x, TRUSS_Y - 0.08, z);
        const caixa = new THREE.Mesh(track(new RoundedBoxGeometry(0.42, 0.18, 0.32, 2, 0.03)), matEscuro);
        caixa.position.y = -0.09;
        base.add(caixa);
        const pan = new THREE.Group(); pan.position.y = -0.18; base.add(pan);
        const garfoL = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.34, 0.12)), matEscuro); garfoL.position.set(-0.2, -0.17, 0);
        const garfoR = garfoL.clone(); garfoR.position.x = 0.2;
        pan.add(garfoL, garfoR);
        const tilt = new THREE.Group(); tilt.position.y = -0.3; pan.add(tilt);
        const corpo = new THREE.Mesh(track(new THREE.CylinderGeometry(0.15, 0.12, 0.34, 20)), matEscuro);
        tilt.add(corpo);
        const lenteMat = track(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
        const lente = new THREE.Mesh(track(new THREE.CircleGeometry(0.115, 24)), lenteMat);
        lente.rotation.x = Math.PI / 2; lente.position.y = -0.172;
        tilt.add(lente);
        const brilho = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })));
        brilho.scale.set(1.3, 1.3, 1); brilho.position.y = -0.2;
        tilt.add(brilho);
        const uni = { uColor: { value: new THREE.Color() }, uIntensity: { value: 0 }, uTime: { value: 0 }, uLen: { value: BEAM_LEN }, uHaze: { value: 1 } };
        const feixe = new THREE.Mesh(geoFeixe, track(luzAditiva(new THREE.ShaderMaterial({
            uniforms: uni, vertexShader: feixeVS, fragmentShader: feixeFS,
            transparent: true, depthWrite: false, side: THREE.DoubleSide
        }))));
        feixe.position.y = -0.17;
        feixe.renderOrder = 5;
        tilt.add(feixe);
        const poca = new THREE.Mesh(geoPoca, track(new THREE.MeshBasicMaterial({ map: glowTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.6 })));
        poca.renderOrder = 4;
        scene.add(poca);
        let spot = null;
        if (i % Math.max(1, Math.round(N_HEADS / Q.spots)) === 0) {
            spot = new THREE.SpotLight(0xffffff, 0, 34, 0.34, 0.92, 1.25);
            scene.add(spot, spot.target);
        }
        scene.add(base);
        heads.push({ base, pan, tilt, lenteMat, brilho, feixe, uni, poca, spot, x, z, estado: { pan: 0, tilt: 0.5, cor: new THREE.Color(), int: 0, larg: 0.12 } });
    }

    /* ================================================================ */
    /*  LASERS                                                           */
    /* ================================================================ */
    const LASER_LEN = 34;
    const geoLaser = track(new THREE.CylinderGeometry(0.012, 0.012, LASER_LEN, 6, 1, true));
    geoLaser.translate(0, -LASER_LEN / 2, 0);
    const geoLaserGlow = track(new THREE.CylinderGeometry(0.07, 0.07, LASER_LEN, 8, 1, true));
    geoLaserGlow.translate(0, -LASER_LEN / 2, 0);
    const emissores = [];
    [[-6.2, TRUSS_Y - 0.4, -5.2], [0, TRUSS_Y - 0.4, -5.2], [6.2, TRUSS_Y - 0.4, -5.2], [-8.6, 2.4, -6.0], [8.6, 2.4, -6.0]].forEach((p, ei) => {
        const g = new THREE.Group(); g.position.set(p[0], p[1], p[2]);
        const caixa = new THREE.Mesh(track(new RoundedBoxGeometry(0.36, 0.2, 0.3, 2, 0.03)), matEscuro);
        g.add(caixa);
        const raios = [];
        for (let j = 0; j < 7; j++) {
            const uni = { uColor: { value: new THREE.Color(0x22ff88) }, uIntensity: { value: 0 }, uLen: { value: LASER_LEN } };
            const mat = track(luzAditiva(new THREE.ShaderMaterial({ uniforms: uni, vertexShader: feixeVS, fragmentShader: laserFS, transparent: true, depthWrite: false })));
            const r = new THREE.Mesh(geoLaser, mat);
            const uniG = { uColor: uni.uColor, uIntensity: { value: 0 }, uLen: { value: LASER_LEN } };
            const glow = new THREE.Mesh(geoLaserGlow, track(luzAditiva(new THREE.ShaderMaterial({ uniforms: uniG, vertexShader: feixeVS, fragmentShader: laserFS, transparent: true, depthWrite: false }))));
            const piv = new THREE.Group(); piv.rotation.order = 'YXZ';
            piv.add(r, glow);
            r.renderOrder = glow.renderOrder = 6;
            g.add(piv);
            raios.push({ piv, uni, uniG, yaw: Math.PI, pitch: -(Math.PI / 2 - 0.35), init: false });
        }
        scene.add(g);
        emissores.push({ g, raios, chao: ei >= 3 });
    });

    /* ================================================================ */
    /*  LUZES DO FUNDO DO PALCO (PISCAR / STROBES) E FUMAÇA              */
    /* ================================================================ */
    const strobes = [];
    for (let i = 0; i < 4; i++) {
        const x = -6 + i * 4;
        const m = new THREE.Mesh(track(new THREE.BoxGeometry(0.9, 0.16, 0.14)), track(new THREE.MeshBasicMaterial({ color: 0x050609, toneMapped: false })));
        m.position.set(x, TRUSS_Y - 0.25, -8);
        scene.add(m);
        const halo = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false })));
        halo.scale.set(3.8, 1.7, 1);
        halo.position.set(x, TRUSS_Y - 0.25, -7.85);
        halo.renderOrder = 5;
        scene.add(halo);
        strobes.push({ mesh: m, halo });
    }
    const luzFundo = new THREE.PointLight(0xffffff, 0, 28, 1.45);
    luzFundo.position.set(0, TRUSS_Y - 0.5, -8.3);
    scene.add(luzFundo);

    const nHaze = Q.haze;
    const hazePos = new Float32Array(nHaze * 3);
    const hazeVel = new Float32Array(nHaze * 3);
    for (let i = 0; i < nHaze; i++) {
        hazePos[i * 3] = (Math.random() - 0.5) * 30;
        hazePos[i * 3 + 1] = Math.random() * 9 + 0.3;
        hazePos[i * 3 + 2] = -14 + Math.random() * 26;
        hazeVel[i * 3] = (Math.random() - 0.5) * 0.12;
        hazeVel[i * 3 + 1] = (Math.random() - 0.3) * 0.05;
        hazeVel[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    }
    const geoHaze = track(new THREE.BufferGeometry());
    geoHaze.setAttribute('position', new THREE.BufferAttribute(hazePos, 3));
    const matHaze = track(new THREE.PointsMaterial({ map: glowTex, size: 3.2, sizeAttenuation: true, transparent: true, opacity: 0.05, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x6b8cff }));
    const haze = new THREE.Points(geoHaze, matHaze);
    haze.renderOrder = 3;
    scene.add(haze);

    setLoad(0.45, 'Preparando o ambiente intimista…');
    const _q = new THREE.Quaternion();

    /* ================================================================ */
    /*  CABINE DO DJ + TOCA-DISCOS 3D                                     */
    /* ================================================================ */
    const BOOTH = { x: 0, y: PALCO.y, z: -5.7 };
    const mesaDJ = new THREE.Group();
    mesaDJ.position.set(BOOTH.x, BOOTH.y, BOOTH.z);
    scene.add(mesaDJ);
    const tampoMesa = new THREE.Mesh(track(new RoundedBoxGeometry(2.6, 1.0, 0.95, 3, 0.04)), track(new THREE.MeshStandardMaterial({ color: 0x0e1118, roughness: 0.45, metalness: 0.6 })));
    tampoMesa.position.y = 0.5;
    mesaDJ.add(tampoMesa);
    const uFrente = { uTime: { value: 0 }, uBass: { value: 0 }, uMid: { value: 0 }, uC1: uPainel.uC1, uC2: uPainel.uC2, uMode: { value: 5 }, uOn: { value: 1 } };
    const frenteLED = new THREE.Mesh(track(new THREE.PlaneGeometry(2.4, 0.7)), track(new THREE.ShaderMaterial({ uniforms: uFrente, vertexShader: painelVS, fragmentShader: painelFS, toneMapped: false })));
    frenteLED.position.set(0, 0.5, 0.48);
    mesaDJ.add(frenteLED);

    const texVinilT = track(texVinil());
    const texTampo = track(texTampoDeck());
    const texStrobe = track(texPontosStrobe());
    texStrobe.wrapS = THREE.RepeatWrapping;
    const matLabel = track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }));
    const interativos = [];

    function criarToca(heroi) {
        const g = new THREE.Group();
        const matCorpo = track(new THREE.MeshStandardMaterial({ color: 0x1a1e27, roughness: 0.42, metalness: 0.7 }));
        const corpo = new THREE.Mesh(track(new RoundedBoxGeometry(0.45, 0.06, 0.352, 3, 0.008)), matCorpo);
        corpo.position.y = 0.03;
        g.add(corpo);
        const tampo = new THREE.Mesh(track(new THREE.PlaneGeometry(0.44, 0.342)), track(new THREE.MeshStandardMaterial({ map: texTampo, roughness: 0.5, metalness: 0.5 })));
        tampo.rotation.x = -Math.PI / 2; tampo.position.y = 0.0602;
        g.add(tampo);
        [[-0.19, -0.14], [0.19, -0.14], [-0.19, 0.14], [0.19, 0.14]].forEach(([x, z]) => {
            const p = new THREE.Mesh(track(new THREE.CylinderGeometry(0.026, 0.03, 0.02, 16)), matEscuro);
            p.position.set(x, -0.008, z); g.add(p);
        });
        // prato + disco
        const PX = -0.045;
        const prato = new THREE.Mesh(track(new THREE.CylinderGeometry(0.15, 0.15, 0.016, 64)), [
            track(new THREE.MeshStandardMaterial({ map: texStrobe, roughness: 0.3, metalness: 0.9 })),
            matMetal, matMetal
        ]);
        prato.position.set(PX, 0.068, 0);
        g.add(prato);
        const disco = new THREE.Group();
        disco.position.set(PX, 0.077, 0);
        const vinil = new THREE.Mesh(track(new THREE.CylinderGeometry(0.1495, 0.1495, 0.002, 96)), [
            matEscuro,
            track(new THREE.MeshStandardMaterial({ map: texVinilT, roughness: 0.32, metalness: 0.2, envMapIntensity: 1.4 })),
            matEscuro
        ]);
        disco.add(vinil);
        const label = new THREE.Mesh(track(new THREE.CircleGeometry(0.05, 48)), heroi ? matLabel : track(new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.6 })));
        label.rotation.x = -Math.PI / 2; label.position.y = 0.00105;
        disco.add(label);
        const eixo = new THREE.Mesh(track(new THREE.CylinderGeometry(0.0035, 0.0035, 0.018, 10)), matMetal);
        eixo.position.y = 0.008;
        disco.add(eixo);
        g.add(disco);
        // aro de luz sob o prato
        const aroMat = track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false, transparent: true, opacity: 0.9 }));
        const aro = new THREE.Mesh(track(new THREE.TorusGeometry(0.153, 0.0025, 8, 96)), aroMat);
        aro.rotation.x = Math.PI / 2; aro.position.set(PX, 0.061, 0);
        g.add(aro);
        // braço S
        const braco = new THREE.Group();
        braco.position.set(0.158, 0.064, -0.112);
        const baseBraco = new THREE.Mesh(track(new THREE.CylinderGeometry(0.032, 0.036, 0.016, 32)), matMetal);
        braco.add(baseBraco);
        g.add(braco);
        const yaw = new THREE.Group(); yaw.position.y = 0.03; braco.add(yaw);
        const coluna = new THREE.Mesh(track(new THREE.CylinderGeometry(0.008, 0.01, 0.03, 12)), matMetal);
        coluna.position.y = -0.012; yaw.add(coluna);
        const lift = new THREE.Group(); yaw.add(lift);
        const curva = new THREE.CatmullRomCurve3([
            new V3(0, 0, -0.03), new V3(0, 0, 0.06), new V3(-0.012, 0, 0.13), new V3(0.004, 0, 0.19), new V3(-0.02, -0.004, 0.228)
        ]);
        const matCromo = track(new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.22, metalness: 0.85, envMapIntensity: 3.5, emissive: 0x334155, emissiveIntensity: 0.35 }));
        g.userData.matCromo = matCromo;
        lift.add(new THREE.Mesh(track(new THREE.TubeGeometry(curva, 40, 0.0042, 10)), matCromo));
        const contrapeso = new THREE.Mesh(track(new THREE.CylinderGeometry(0.017, 0.017, 0.03, 24)), matEscuro);
        contrapeso.rotation.x = Math.PI / 2; contrapeso.position.z = -0.05;
        lift.add(contrapeso);
        const cabecote = new THREE.Mesh(track(new THREE.BoxGeometry(0.018, 0.006, 0.032)), matEscuro);
        cabecote.position.set(-0.022, -0.006, 0.236); cabecote.rotation.y = 0.35;
        lift.add(cabecote);
        const capsula = new THREE.Mesh(track(new THREE.BoxGeometry(0.012, 0.012, 0.018)), track(new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 })));
        capsula.position.set(-0.024, -0.013, 0.24); capsula.rotation.y = 0.35;
        lift.add(capsula);
        const descanso = new THREE.Mesh(track(new THREE.CylinderGeometry(0.005, 0.005, 0.03, 8)), matMetal);
        descanso.position.set(0.198, 0.075, 0.1);
        g.add(descanso);

        const parte = { g, disco, braco, yaw, lift, aroMat, PX, L: 0.232, labelMat: label.material };
        if (!heroi) return parte;

        // ---- Controles clicáveis do toca-discos principal ----
        const matBotao = () => track(new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.5, metalness: 0.4, emissive: 0x000000 }));
        const addInter = (mesh, acao, dica) => { mesh.userData = { acao, dica, emissiveBase: mesh.material.emissive ? mesh.material.emissive.getHex() : 0 }; interativos.push(mesh); return mesh; };
        const start = new THREE.Mesh(track(new RoundedBoxGeometry(0.05, 0.01, 0.034, 2, 0.003)), matBotao());
        start.position.set(-0.186, 0.064, 0.12); g.add(addInter(start, 'startstop', 'START / STOP (Espaço)'));
        const b33 = new THREE.Mesh(track(new RoundedBoxGeometry(0.022, 0.008, 0.016, 2, 0.002)), matBotao());
        b33.position.set(-0.13, 0.063, 0.143); g.add(addInter(b33, 'rpm33', '33⅓ RPM'));
        const b45 = b33.clone(); b45.material = matBotao(); b45.position.x = -0.1; g.add(addInter(b45, 'rpm45', '45 RPM'));
        const b78 = b33.clone(); b78.material = matBotao(); b78.position.x = -0.07; g.add(addInter(b78, 'rpm78', '78 RPM'));
        const trilho = new THREE.Mesh(track(new THREE.BoxGeometry(0.008, 0.002, 0.13)), matEscuro);
        trilho.position.set(0.19, 0.061, 0.075); g.add(trilho);
        const fader = new THREE.Mesh(track(new RoundedBoxGeometry(0.026, 0.014, 0.014, 2, 0.003)), matBotao());
        fader.position.set(0.19, 0.067, 0.075); g.add(addInter(fader, 'pitch', 'PITCH — arraste (ou [ e ])'));
        const quartz = new THREE.Mesh(track(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 16)), track(new THREE.MeshBasicMaterial({ color: 0x22c55e, toneMapped: false })));
        quartz.position.set(0.214, 0.062, 0.155); g.add(addInter(quartz, 'quartz', 'Quartz lock (volta a 0%)'));
        const knob = new THREE.Mesh(track(new THREE.CylinderGeometry(0.016, 0.018, 0.014, 32)), matBotao());
        knob.position.set(0.19, 0.068, -0.155); g.add(addInter(knob, 'knob', 'SPEED — arraste para cima/baixo'));
        const marca = new THREE.Mesh(track(new THREE.BoxGeometry(0.002, 0.002, 0.012)), track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, toneMapped: false })));
        marca.position.set(0, 0.0075, 0.008); knob.add(marca);
        const cue = new THREE.Group(); cue.position.set(0.212, 0.064, -0.055); g.add(cue);
        const alavanca = new THREE.Mesh(track(new THREE.BoxGeometry(0.006, 0.006, 0.03)), matBotao());
        alavanca.position.z = 0.012; cue.add(addInter(alavanca, 'cue', 'CUE — levantar/abaixar a agulha'));
        addInter(vinil, 'vinil', 'Arraste em círculo = scratch · clique = play/pause');
        // tampa de acrílico (dobradiça na traseira)
        const tampa = new THREE.Group(); tampa.position.set(0, 0.064, -0.176); g.add(tampa);
        const matAcrilico = track(new THREE.MeshPhysicalMaterial({ color: 0x8aa0b8, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.1, envMapIntensity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
        const tampaMesh = new THREE.Mesh(track(new RoundedBoxGeometry(0.455, 0.07, 0.356, 2, 0.006)), matAcrilico);
        tampaMesh.position.set(0, 0.035, 0.178);
        tampaMesh.renderOrder = 7;
        tampa.add(addInter(tampaMesh, 'tampa', 'Tampa de acrílico (T)'));
        Object.assign(parte, { start, b33, b45, b78, fader, quartz, knob, alavanca, cue, tampa, vinil });
        return parte;
    }
    const deck = criarToca(true);
    deck.g.position.set(-0.42, 1.0, 0.02);
    mesaDJ.add(deck.g);
    const deck2 = criarToca(false);
    deck2.g.position.set(0.86, 1.0, 0.02);
    mesaDJ.add(deck2.g);
    // mixer
    const mixer = new THREE.Mesh(track(new RoundedBoxGeometry(0.3, 0.07, 0.38, 2, 0.01)), track(new THREE.MeshStandardMaterial({ color: 0x151922, roughness: 0.4, metalness: 0.6 })));
    mixer.position.set(0.22, 1.035, 0.02);
    mesaDJ.add(mixer);
    const ledsMixer = [];
    for (let i = 0; i < 2; i++) for (let k = 0; k < 8; k++) {
        const l = new THREE.Mesh(track(new THREE.BoxGeometry(0.012, 0.003, 0.008)), track(new THREE.MeshBasicMaterial({ color: 0x111111, toneMapped: false })));
        l.position.set(0.17 + i * 0.1, 1.071, 0.12 - k * 0.016);
        mesaDJ.add(l); ledsMixer.push({ l, k, i });
    }
    const sombraDeck = new THREE.Mesh(track(new THREE.PlaneGeometry(0.8, 0.6)), track(new THREE.MeshBasicMaterial({ map: glowTex, color: 0x000000, transparent: true, opacity: 0.6, depthWrite: false })));
    sombraDeck.rotation.x = -Math.PI / 2; sombraDeck.position.set(-0.42, 1.0011, 0.02);
    mesaDJ.add(sombraDeck);

    const deckMundo = () => deck.g.getWorldPosition(new V3());
    mesaDJ.updateMatrixWorld(true);
    const DECK_POS = deckMundo();
    luzDeck.position.set(DECK_POS.x + 0.3, DECK_POS.y + 1.6, DECK_POS.z + 1.0);
    luzDeck.target.position.copy(DECK_POS);

    setLoad(0.7, 'Afinando a agulha…');

    /* ================================================================ */
    /*  TELÃO: vídeo do YouTube em CSS3D                                 */
    /* ================================================================ */
    const videoBox = document.createElement('div');
    videoBox.className = 'v3d-video';
    const VW = 1280; const VH = 720;
    videoBox.style.width = `${VW}px`; videoBox.style.height = `${VH}px`;
    const videoObj = new CSS3DObject(videoBox);
    videoObj.position.copy(furoTelao.position);
    videoObj.scale.setScalar(TELAO.w / VW);
    const cssScene = new THREE.Scene();
    cssScene.add(videoObj);

    /* ================================================================ */
    /*  ESTADO                                                           */
    /* ================================================================ */
    const S = {
        t: 0, tLuz: 0, tGrua: 0, ultimo: performance.now(),
        cena: 0, cenaPrev: 0, cenaMix: 1, cenaDesde: 0,
        bpm: 110, beatT0: performance.now(), taps: [],
        audio: { bass: 0, mid: 0, high: 0, pulso: 0, fonte: 'bpm', analyser: null, dados: null, ctx: null, stream: null, mediaBass: 0, ultimaBatida: 0, onsets: [] },
        flash: 0, flashManual: 0, piscaFundo: 0, blackout: false, bo: 1, fOutros: 1, drop: 0, ultimoFlashMs: 0,
        aim: { pan: 0, tilt: 0, vPan: 0, vTilt: 0 },
        teclas: new Set(),
        paletaIdx: 0, cores: [new THREE.Color('#38bdf8'), new THREE.Color('#2563eb'), new THREE.Color('#7dd3fc')], coresCapa: null,
        c1: new THREE.Color('#38bdf8'), c2: new THREE.Color('#2563eb'),
        deck: { girando: true, rpm: 33.3, pitch: 1, cueUp: false, cueAntes: false, ang: 0, vel: 0, scratch: false, tampa: Number(cfg.tampa) || 0, tampaAng: 0, bracoYaw: 0, bracoLift: 0 },
        video: { vid: '', tempo: 0, marca: 0, dur: 0, alt: [], titulo: '', artista: '', rateReal: 1, rateOk: false, iframe: null, token: 0, tocandoYT: false },
        letra: { linhas: [], sync: false, idx: -1 },
        cam: { modo: cfg.camera || 'cabine', zoom: 0.14, olharX: 0, olharY: 0, alvo: new V3(0, 2.4, -10), pos: new V3(0, 3, 4), olhar: new V3(0, 2, -10), shake: 0,
            grua: { pos: new V3(0, 3.2, 6.5), vel: new V3(0, 0, 0), yaw: 0, pitch: -0.06, alvoYaw: 0, alvoPitch: -0.06, roll: 0, alvoY: 3.2, manualAte: 0 },
            orb: { theta: 0.35, phi: 1.05, dist: 0.9 },
            cine: { idx: 0, t0: 0 }, lock: false, lockSaiu: 0 },
        ponteiro: { x: 0, y: 0, nx: 0, ny: 0, dentro: false, down: false, arrasto: null, movido: 0 },
        hover: null, hudOculto: false, ultimaAtividade: performance.now(), fps: 60, fpsAcum: 0, fpsN: 0,
        joy: { ativo: false, id: null, x0: 0, y0: 0, dx: 0, dy: 0 },
        roteiro: null, paletaDirecao: null, coresClipe: null, clipe: null,
        dir: { energia: 0.7, secAtual: null, tAnt: 0, respiroAte: 0, manualAte: 0 }
    };

    /* ================================================================ */
    /*  UTILITÁRIOS DE HUD                                               */
    /* ================================================================ */
    const el = { beatDot: $('.v3d-beat-dot'), flash: $('.v3d-flash'), prog: $('.v3d-progress i'), tempo: $('.v3d-time'), painel: $('.v3d-panel'), roteiro: $('.v3d-roteiro'), secao: $('.v3d-secao') };
    let ultimoTempoTxt = '';
    const corEclipse = new THREE.Color(1, 0.85, 0.6);
    const toast = (msg, tipo = '') => {
        const box = $('.v3d-toasts');
        const el = document.createElement('div');
        el.className = `v3d-toast ${tipo}`;
        el.textContent = msg;
        box.appendChild(el);
        while (box.children.length > 3) box.firstChild.remove();
        setTimeout(() => el.classList.add('saindo'), 2300);
        setTimeout(() => el.remove(), 2800);
    };
    const atualizarHotbar = () => $$('.v3d-hotbar button').forEach((b) => b.classList.toggle('ativo', Number(b.dataset.cena) === S.cena));
    const atualizarCamLabel = () => {
        const base = (CAMERAS.find((c) => c.id === S.cam.modo) || CAMERAS[0]).nome;
        $('.v3d-cam-nome').textContent = S.cam.modo === 'grua' && cfg.gruaAuto ? 'Grua (Auto)' : base;
        root.dataset.cam = S.cam.modo;
        atualizarAjuda();
    };
    const NOMES_TAMPA = ['Tampa aberta', 'Tampa inclinada', 'Tampa fechada'];
    const atualizarTampaLabel = () => { $('.v3d-tampa-nome').textContent = NOMES_TAMPA[S.deck.tampa]; };
    const rateEfetivo = () => clamp(S.deck.pitch * (S.deck.rpm / 33.3), 0.25, 2);
    const atualizarDeckBar = () => {
        $('.v3d-play').textContent = S.deck.girando && !S.deck.cueUp ? '❚❚' : '▶';
        const rpmTxt = S.deck.rpm < 40 ? '33⅓' : String(Math.round(S.deck.rpm));
        const pct = Math.round((S.deck.pitch - 1) * 100);
        $('.v3d-rpm').textContent = `${rpmTxt} RPM · ${rateEfetivo().toFixed(2)}x${pct ? ` (${pct > 0 ? '+' : ''}${pct}%)` : ''}${S.deck.cueUp ? ' · CUE' : ''}`;
    };
    function atualizarAjuda() {
        const m = S.cam.modo;
        const txt = {
            cabine: '<kbd>WASD</kbd> miram as luzes · arraste = olhar · roda = zoom · clique nos botões da vitrola · arraste o disco = scratch',
            grua: cfg.gruaAuto
                ? 'Grua automática seguindo o modo de luz · <kbd>U</kbd> modo manual · <kbd>WASD</kbd>/arraste assume temporariamente'
                : '<kbd>WASD</kbd> mover grua · <kbd>R</kbd>/<kbd>Z</kbd> ou roda = subir/descer · arraste = girar cabeça · <kbd>U</kbd> grua automática · <kbd>Shift</kbd> acelerar',
            orbita: 'Arraste para girar em volta da vitrola · roda = zoom · <kbd>WASD</kbd> miram as luzes',
            cinema: 'Diretor automático: câmeras e cenas trocam sozinhas · <kbd>V</kbd> troca a câmera'
        }[m];
        if (ehToque() && m === 'grua') { $('.v3d-help').innerHTML = 'Joystick à esquerda move a grua · arraste à direita para girar'; return; }
        $('.v3d-help').innerHTML = txt || '';
    }

    /* ================================================================ */
    /*  CORES                                                            */
    /* ================================================================ */
    function definirCoresPaleta() {
        if (cfg.paleta === 'custom') {
            const c = new THREE.Color(cfg.corCustom || '#38bdf8');
            const hsl = {}; c.getHSL(hsl);
            S.cores = [c, new THREE.Color().setHSL((hsl.h + 0.08) % 1, hsl.s, Math.max(0.35, hsl.l * 0.8)), new THREE.Color().setHSL(hsl.h, hsl.s * 0.6, 0.75)];
        } else if (cfg.paleta === 'auto') {
            // prioridade: cores reais do clipe (captura) > clima da letra > capa do álbum
            if (S.coresClipe) S.cores = S.coresClipe.map((c) => c.clone());
            else if (cfg.direcao && S.paletaDirecao !== null && S.paletaDirecao !== undefined) S.cores = PALETAS[S.paletaDirecao].c.map((h) => new THREE.Color(h));
            else S.cores = S.coresCapa ? S.coresCapa.map((c) => c.clone()) : PALETAS[0].c.map((h) => new THREE.Color(h));
        } else {
            const p = PALETAS[Number(cfg.paleta)] || PALETAS[0];
            S.cores = p.c.map((h) => new THREE.Color(h));
        }
        $$('[data-paleta]').forEach((b) => b.classList.toggle('ativo', String(b.dataset.paleta) === String(cfg.paleta)));
    }
    function coresDaImagem(img) {
        try {
            const cv = document.createElement('canvas'); cv.width = cv.height = 32;
            const g = cv.getContext('2d', { willReadFrequently: true });
            g.drawImage(img, 0, 0, 32, 32);
            const px = g.getImageData(0, 0, 32, 32).data;
            const faixas = Array.from({ length: 12 }, () => ({ p: 0, h: 0, s: 0 }));
            const c = new THREE.Color(); const hsl = {};
            for (let i = 0; i < px.length; i += 4) {
                c.setRGB(px[i] / 255, px[i + 1] / 255, px[i + 2] / 255, THREE.SRGBColorSpace).getHSL(hsl, THREE.SRGBColorSpace);
                if (hsl.l < 0.1 || hsl.l > 0.92 || hsl.s < 0.2) continue;
                const peso = hsl.s * (1 - Math.abs(hsl.l - 0.5));
                const f = faixas[Math.floor(hsl.h * 12) % 12];
                f.p += peso; f.h += hsl.h * peso; f.s += hsl.s * peso;
            }
            const ord = faixas.filter((f) => f.p > 0).sort((a, b) => b.p - a.p);
            if (!ord.length) return null;
            const cor = (f, l) => new THREE.Color().setHSL(f.h / f.p, clamp(f.s / f.p, 0.6, 1), l, THREE.SRGBColorSpace);
            const a = cor(ord[0], 0.58);
            const b = ord[1] && ord[1].p > ord[0].p * 0.2 ? cor(ord[1], 0.5) : new THREE.Color().setHSL((ord[0].h / ord[0].p + 0.1) % 1, 0.8, 0.5);
            const t = ord[2] ? cor(ord[2], 0.66) : a.clone().lerp(new THREE.Color(1, 1, 1), 0.35);
            return [a, b, t];
        } catch (e) { return null; }
    }

    /* ================================================================ */
    /*  CAPA / METADADOS / LETRA                                         */
    /* ================================================================ */
    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');
    let texCapaAtual = null;
    function aplicarCapa(url) {
        if (!url) return;
        $('.v3d-now-cover').src = url;
        texLoader.load(url, (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            if (texCapaAtual) texCapaAtual.dispose();
            texCapaAtual = t;
            matLabel.map = t; matLabel.needsUpdate = true;
            matTelaoIdle.map = t; matTelaoIdle.color.set(0x9aa6b8); matTelaoIdle.needsUpdate = true;
            const cores = t.image ? coresDaImagem(t.image) : null;
            if (cores) { S.coresCapa = cores; if (cfg.paleta === 'auto') definirCoresPaleta(); }
            try { JL().aplicarCorAmbienteDaCapa && JL().aplicarCorAmbienteDaCapa(url); } catch (e) {}
        }, undefined, () => {
            if (!/perfil-fm/.test(url)) aplicarCapa('img/perfil-fm.jpg');
        });
    }

    function separarArtistaTitulo(bruto, canal = '') {
        let artista = String(canal || '').replace(/\s*-\s*Topic$/i, '').replace(/VEVO$/i, '').replace(/\s*Official$/i, '').trim();
        let t = String(bruto || '')
            .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
            .replace(/\b(official\s+(music\s+)?(video|audio|lyric\s+video|visualizer)|lyric\s+video|lyrics|remaster(ed)?|hd|4k|hq)\b/gi, ' ')
            .replace(/[|·•]/g, ' ').trim();
        const partes = t.split(/\s[-–—]\s/);
        if (partes.length >= 2 && partes[0].trim().length >= 2) { artista = partes[0].trim(); t = partes.slice(1).join(' - ').trim(); }
        return { titulo: t.replace(/\s+/g, ' ').trim() || String(bruto || '').trim(), artista };
    }

    async function buscarCapa(titulo, artista, vid, token) {
        const q = `${artista ? artista + ' ' : ''}${titulo}`.trim();
        try {
            const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=25`);
            const d = r.ok ? await r.json() : null;
            if (token !== S.video.token) return;
            const nA = norm(artista); const nT = norm(titulo);
            const COMP = /(greatest hits|best of|essential|anthology|collection|ultimate|hits|live|tribute|karaoke|cover|soundtrack|playlist|very best|number ones)/i;
            const cand = (d?.results || []).filter((x) => {
                const xa = norm(x.artistName); const xt = norm(x.trackName);
                return x.artworkUrl100 && (!nA || xa.includes(nA) || nA.includes(xa)) && xt && nT && (xt === nT || xt.startsWith(nT) || nT.startsWith(xt));
            }).map((x) => {
                const ano = parseInt(String(x.releaseDate || '2099').slice(0, 4), 10) || 2099;
                let s = (norm(x.trackName) === nT ? 80 : 0) + ((x.trackCount || 0) >= 6 ? 50 : 0) + Math.max(0, 2030 - ano) * 2.5;
                if (COMP.test(x.collectionName || '')) s -= 180;
                return { x, s };
            }).sort((a, b) => b.s - a.s);
            if (cand[0]) { aplicarCapa(cand[0].x.artworkUrl100.replace(/\d+x\d+bb/, '600x600bb')); return; }
        } catch (e) {}
        if (token === S.video.token) aplicarCapa(vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : 'img/perfil-fm.jpg');
    }

    async function carregarLetra(titulo, artista, token) {
        S.letra = { linhas: [{ t: null, txt: titulo }, { t: null, txt: artista || '' }].filter((l) => l.txt), sync: false, idx: -1 };
        S.roteiro = null; S.paletaDirecao = null; S.dir.secAtual = null; renderRoteiro();
        renderLetra(true);
        if (!titulo) return;
        const nT = norm(titulo); const nA = norm(artista);
        const bateT = (xt) => xt === nT || ((xt.startsWith(nT) || nT.startsWith(xt)) && Math.min(xt.length, nT.length) / Math.max(xt.length, nT.length) >= 0.72);
        const bateA = (xa) => !nA || (xa && (xa.includes(nA) || nA.includes(xa)));
        try {
            const p = new URLSearchParams({ track_name: titulo }); if (artista) p.set('artist_name', artista);
            const r = await fetch(`https://lrclib.net/api/search?${p}`);
            const arr = r.ok ? await r.json() : [];
            if (token !== S.video.token) return;
            const val = (Array.isArray(arr) ? arr : []).filter((x) => x && !x.instrumental && (x.plainLyrics || x.syncedLyrics) && bateT(norm(x.trackName)) && bateA(norm(x.artistName)));
            const hit = val.find((x) => x.syncedLyrics) || val[0];
            if (!hit) return;
            let linhas = [];
            if (hit.syncedLyrics) {
                String(hit.syncedLyrics).split(/\r?\n/).forEach((ln) => { const m = ln.match(/^\s*\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/); if (m && m[3].trim()) linhas.push({ t: +m[1] * 60 + +m[2], txt: m[3].trim() }); });
            }
            if (linhas.length >= 3) S.letra = { linhas, sync: true, idx: -1 };
            else if (hit.plainLyrics) {
                linhas = String(hit.plainLyrics).split(/\r?\n/).map((x) => x.trim()).filter(Boolean).map((txt) => ({ t: null, txt }));
                if (linhas.length >= 3) S.letra = { linhas, sync: false, idx: -1 };
            }
            renderLetra(true);
            construirRoteiro();
        } catch (e) {}
    }
    function renderLetra(forcar = false, idx = null) {
        const L = S.letra;
        root.classList.toggle('v3d-sem-letra', cfg.letra === 'off');
        if (!L.linhas.length) return;
        let i = idx;
        if (i === null) {
            if (cfg.letra !== 'auto') i = Math.max(0, L.idx);
            else {
                const t = tempoAtual();
                if (L.sync) { i = 0; for (let k = 0; k < L.linhas.length; k++) { if (L.linhas[k].t <= t + 0.2) i = k; else break; } }
                else { const por = S.video.dur > 0 ? S.video.dur / (L.linhas.length + 2) : 4.5; i = Math.floor(t / por); }
            }
        }
        i = clamp(i, 0, L.linhas.length - 1);
        if (i === L.idx && !forcar) return;
        L.idx = i;
        const cur = $('.l-cur');
        $('.l-prev').textContent = L.linhas[i - 1]?.txt || '';
        cur.textContent = L.linhas[i].txt;
        $('.l-next').textContent = L.linhas[i + 1]?.txt || '';
        cur.classList.remove('entra'); void cur.offsetWidth; cur.classList.add('entra');
    }

    /* ================================================================ */
    /*  PLAYER DO YOUTUBE                                                */
    /* ================================================================ */
    const tempoAtual = () => S.video.tempo + (S.deck.girando && !S.deck.cueUp && S.video.marca && !S.deck.scratch ? Math.min(2.5, (performance.now() - S.video.marca) / 1000) * S.video.rateReal : 0);
    const cmd = (func, args = []) => {
        const f = S.video.iframe;
        if (!f || !f.contentWindow) return;
        try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args, id: 'v3d', channel: 'widget' }), '*'); } catch (e) {}
    };
    const aplicarRate = () => cmd('setPlaybackRate', [Number(rateEfetivo().toFixed(2))]);
    function mostrarErroVideo(msg, vid) {
        const box = $('.v3d-yt-erro');
        box.hidden = false;
        const url = vid ? `https://www.youtube.com/watch?v=${vid}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${S.video.artista} ${S.video.titulo}`.trim())}`;
        box.innerHTML = `<strong>${esc(msg)}</strong><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${vid ? 'Abrir no YouTube ↗' : 'Buscar no YouTube ↗'}</a><button type="button" aria-label="Fechar">✕</button>`;
        box.querySelector('button').onclick = () => { box.hidden = true; };
        furoTelao.visible = false; telaoIdle.visible = true;
        videoBox.innerHTML = '';
        S.video.iframe = null; S.video.vid = '';
        S.deck.girando = false; atualizarDeckBar();
    }
    function iniciarVideo(vid, titulo, alternativas = null) {
        if (Array.isArray(alternativas)) S.video.alt = alternativas.filter((v) => v && v !== vid);
        $('.v3d-yt-erro').hidden = true;
        if (JL().ehAmbienteEmbedRestrito && JL().ehAmbienteEmbedRestrito()) { mostrarErroVideo('Abra o JamLife pelo servidor local (o YouTube recusa o player em file://)', vid); return; }
        S.video.vid = vid; S.video.tempo = 0; S.video.marca = performance.now(); S.video.dur = 0; S.video.rateOk = false; S.video.rateReal = 1;
        S.deck.girando = true; S.deck.cueUp = false; atualizarDeckBar();
        let url = `https://www.youtube.com/embed/${encodeURIComponent(vid)}?autoplay=1&playsinline=1&rel=0&controls=0&iv_load_policy=3&disablekb=1&enablejsapi=1`;
        if (location.protocol.startsWith('http')) url += `&origin=${encodeURIComponent(location.origin)}`;
        videoBox.innerHTML = `<iframe src="${url}" title="${esc(titulo || 'YouTube')}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
        const f = videoBox.querySelector('iframe');
        S.video.iframe = f;
        furoTelao.visible = true; telaoIdle.visible = false;
        f.addEventListener('load', () => {
            const ouvir = () => { if (S.video.iframe === f && f.contentWindow) try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'v3d', channel: 'widget' }), '*'); } catch (e) {} };
            ouvir(); setTimeout(ouvir, 600); setTimeout(ouvir, 1600);
        });
    }
    function aoMensagemYT(e) {
        const f = S.video.iframe;
        if (!f || e.source !== f.contentWindow) return;
        let d = e.data;
        if (typeof d === 'string') { try { d = JSON.parse(d); } catch (err) { return; } }
        if (!d || typeof d !== 'object') return;
        if (d.event === 'infoDelivery' && d.info) {
            const i = d.info;
            if (typeof i.currentTime === 'number' && !S.deck.scratch) { S.video.tempo = i.currentTime; S.video.marca = performance.now(); }
            if (typeof i.duration === 'number' && i.duration > 0) {
                const primeira = !S.video.dur;
                S.video.dur = i.duration;
                if (primeira && S.letra.linhas.length >= 6) construirRoteiro(); // com a duração real o roteiro fica exato
            }
            if (typeof i.playbackRate === 'number') S.video.rateReal = i.playbackRate;
            if (typeof i.playerState === 'number') estadoPlayer(i.playerState);
        } else if (d.event === 'onStateChange') estadoPlayer(Number(d.info));
        else if (d.event === 'onPlaybackRateChange') S.video.rateReal = Number(d.info) || 1;
        else if (d.event === 'onError') {
            const prox = S.video.alt.shift();
            if (prox) { toast('Vídeo bloqueado fora do YouTube — tocando outra versão oficial'); iniciarVideo(prox, S.video.titulo); }
            else { const msgs = JL().ytMsgErro || {}; mostrarErroVideo(msgs[Number(d.info)] || 'Vídeo indisponível no player embutido', f.src.match(/embed\/([^?]+)/)?.[1]); }
        }
    }
    function estadoPlayer(st) {
        if (st === 1 && !S.video.rateOk) { S.video.rateOk = true; if (Math.abs(rateEfetivo() - 1) > 0.01) aplicarRate(); }
        if (S.deck.cueUp || S.deck.scratch) return;
        if (st === 1 || st === 3) S.deck.girando = true;
        else if (st === 2 || st === 0) S.deck.girando = false;
        atualizarDeckBar();
    }

    async function tocar({ vid = '', query = '', titulo = '', artista = '' } = {}) {
        const token = ++S.video.token;
        const hint = (artista === 'YouTube' || artista === 'Vitrola Audio-Technica') ? '' : artista;
        S.video.titulo = titulo || query || 'JamLife';
        S.video.artista = hint;
        $('.v3d-title').textContent = S.video.titulo;
        $('.v3d-artist').textContent = hint || 'Buscando versão oficial…';
        let id = vid;
        let tituloBruto = titulo;
        let canal = hint;
        if (!id && JL().catalogoLocal) { const loc = JL().catalogoLocal(`${query || titulo} ${hint}`); if (loc) { id = loc.vid; canal = loc.canal; } }
        if (id) iniciarVideo(id, titulo, []);
        else {
            furoTelao.visible = false; telaoIdle.visible = true; videoBox.innerHTML = ''; S.video.iframe = null;
            toast('Validando artista e faixa originais…');
            const achado = JL().buscarVideo ? await Promise.race([JL().buscarVideo(query || titulo, hint), new Promise((r) => setTimeout(() => r(null), 12000))]) : null;
            if (token !== S.video.token) return;
            if (achado && achado.vid) { id = achado.vid; tituloBruto = achado.titulo || tituloBruto; canal = achado.canal || canal; iniciarVideo(id, tituloBruto, achado.alternativas || []); }
            else { mostrarErroVideo('Não achei o clipe ou áudio oficial desta música', ''); }
        }
        if (id) {
            try {
                const meta = await Promise.race([fetch(`https://noembed.com/embed?url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`).then((r) => (r.ok ? r.json() : null)).catch(() => null), new Promise((r) => setTimeout(() => r(null), 2500))]);
                if (token !== S.video.token) return;
                if (meta && meta.title && !meta.error) { tituloBruto = meta.title; if (meta.author_name) canal = meta.author_name; }
            } catch (e) {}
        }
        const { titulo: tl, artista: al } = separarArtistaTitulo(tituloBruto, canal || hint);
        S.video.titulo = tl; S.video.artista = al;
        $('.v3d-title').textContent = tl;
        $('.v3d-artist').textContent = al || 'YouTube';
        S.bpm = palpiteBpm(`${tl} ${al}`); S.beatT0 = performance.now(); $('.v3d-bpm').textContent = `${S.bpm} BPM`;
        aplicarCapa(id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : 'img/perfil-fm.jpg');
        await Promise.all([buscarCapa(tl, al, id, token), carregarLetra(tl, al, token)]);
    }
    function palpiteBpm(txt) {
        const n = norm(txt);
        const tab = { 'billie jean': 117, 'human nature': 93, 'air tonight': 95, superstition: 101, sussudio: 122, 'beat it': 139, thriller: 118, 'smooth criminal': 118, africa: 93, rosanna: 86, 'dont stop til': 119, 'blinding lights': 171, 'get lucky': 116, 'uptown funk': 115 };
        for (const k of Object.keys(tab)) if (n.includes(k)) return tab[k];
        return 112;
    }

    /* ================================================================ */
    /*  AÇÕES DO TOCA-DISCOS                                             */
    /* ================================================================ */
    let scratchCtx = null; let scratchBuf = null; let ultimoScratchSom = 0;
    function somScratch(vel) {
        if (!cfg.somScratch) return;
        const now = performance.now();
        if (now - ultimoScratchSom < 45) return;
        ultimoScratchSom = now;
        try {
            if (!scratchCtx) {
                scratchCtx = new (window.AudioContext || window.webkitAudioContext)();
                const sr = scratchCtx.sampleRate;
                scratchBuf = scratchCtx.createBuffer(1, Math.floor(sr * 0.14), sr);
                const ch = scratchBuf.getChannelData(0);
                for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
            }
            if (scratchCtx.state === 'suspended') scratchCtx.resume();
            const t0 = scratchCtx.currentTime;
            const src = scratchCtx.createBufferSource(); src.buffer = scratchBuf;
            const bp = scratchCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 4;
            const f0 = clamp(620 + Math.abs(vel) * 34, 420, 2600);
            bp.frequency.setValueAtTime(f0, t0);
            bp.frequency.exponentialRampToValueAtTime(Math.max(240, f0 * (vel < 0 ? 0.55 : 1.45)), t0 + 0.065);
            const gn = scratchCtx.createGain();
            gn.gain.setValueAtTime(Math.min(0.24, 0.05 + Math.abs(vel) * 0.0045), t0);
            gn.gain.exponentialRampToValueAtTime(0.001, t0 + 0.075);
            src.connect(bp); bp.connect(gn); gn.connect(scratchCtx.destination);
            src.start(t0); src.stop(t0 + 0.08);
        } catch (e) {}
    }
    const scratchHud = (txt) => { const el = $('.v3d-scratch'); el.textContent = txt; el.classList.toggle('on', Boolean(txt)); clearTimeout(scratchHud.t); if (txt) scratchHud.t = setTimeout(() => el.classList.remove('on'), 1100); };
    function pular(delta) {
        const max = S.video.dur > 0 ? S.video.dur - 1 : 1e5;
        const nt = clamp(tempoAtual() + delta, 0, max);
        S.video.tempo = nt; S.video.marca = performance.now();
        cmd('seekTo', [nt, true]);
        S.deck.ang += delta * 7;
        somScratch(delta * 7);
        scratchHud(`${delta > 0 ? '+' : ''}${delta}s · ${fmtTempo(nt)}`);
    }
    function playPause() {
        S.deck.girando = !(S.deck.girando && !S.deck.cueUp);
        if (S.deck.girando) S.deck.cueUp = false;
        cmd(S.deck.girando ? 'playVideo' : 'pauseVideo');
        atualizarDeckBar();
    }
    function cue() {
        if (!S.deck.cueUp) { S.deck.cueAntes = S.deck.girando; S.deck.cueUp = true; cmd('pauseVideo'); toast('Agulha levantada (CUE)'); }
        else { S.deck.cueUp = false; if (S.deck.cueAntes || S.deck.girando) { S.deck.girando = true; cmd('playVideo'); } toast('Agulha abaixada'); }
        atualizarDeckBar();
    }
    function definirRpm(r) {
        S.deck.rpm = r === 33 ? 33.3 : r;
        aplicarRate(); atualizarDeckBar();
        toast(`${r === 33 ? '33⅓' : r} RPM · ${rateEfetivo().toFixed(2)}x${S.deck.pitch * (S.deck.rpm / 33.3) > 2 ? ' (limite do YouTube: 2x)' : ''}`);
    }
    function definirPitch(p) {
        S.deck.pitch = clamp(Math.round(p * 100) / 100, 0.5, 2);
        aplicarRate(); atualizarDeckBar();
    }
    function ciclarTampa() {
        S.deck.tampa = (S.deck.tampa + 1) % 3;
        cfg.tampa = S.deck.tampa; salvarCfg();
        atualizarTampaLabel(); toast(NOMES_TAMPA[S.deck.tampa]);
    }

    /* ================================================================ */
    /*  LUZES: AÇÕES                                                     */
    /* ================================================================ */
    function definirCena(i, avisar = true) {
        if (i === S.cena) return;
        S.cenaPrev = S.cena; S.cena = i; S.cenaMix = 0; S.cenaDesde = S.t;
        atualizarHotbar();
        if (avisar) { S.dir.manualAte = S.t + 25; toast(`Cena ${CENAS[i].nome}${cfg.direcao && S.roteiro ? ' (o diretor volta no próximo trecho)' : ''}`); }
    }
    function tap() {
        const now = performance.now();
        S.taps = S.taps.filter((t) => now - t < 2500); S.taps.push(now);
        S.beatT0 = now;
        if (S.taps.length >= 2) {
            let soma = 0; for (let i = 1; i < S.taps.length; i++) soma += S.taps[i] - S.taps[i - 1];
            S.bpm = clamp(Math.round(60000 / (soma / (S.taps.length - 1))), 60, 190);
        }
        $('.v3d-bpm').textContent = `${S.bpm} BPM`;
    }
    function drop(rotulo = 'DROP!') {
        S.drop = 1;
        S.flashManual = 1;
        S.cam.shake = reduzMovimento() ? 0 : 0.35;
        toast(rotulo);
    }

    /* ---- Áudio real (microfone / áudio do PC) ---- */
    function pararAudio() {
        const A = S.audio;
        if (A.stream) A.stream.getTracks().forEach((t) => t.stop());
        if (A.ctx) try { A.ctx.close(); } catch (e) {}
        Object.assign(A, { analyser: null, dados: null, ctx: null, stream: null, fonte: 'bpm' });
        pararLeituraClipe();
        $$('[data-a="mic"],[data-a="pc"]').forEach((b) => b.classList.remove('ativo'));
    }
    async function ligarAudio(tipo) {
        if (S.audio.fonte === tipo) { pararAudio(); toast('Luzes de volta ao BPM'); return; }
        pararAudio();
        try {
            let stream;
            if (tipo === 'mic') {
                const dev = JL().config ? JL().config().micDeviceId : null;
                stream = await navigator.mediaDevices.getUserMedia(dev ? { audio: { deviceId: { exact: dev } } } : { audio: true });
            } else {
                stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 12 }, audio: true, preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude', systemAudio: 'include' });
                const tv = stream.getVideoTracks()[0];
                if (tv) iniciarLeituraClipe(tv);
                if (!stream.getAudioTracks().length) {
                    // só imagem: as luzes seguem os cortes e cores do clipe; o ritmo continua pelo BPM
                    Object.assign(S.audio, { stream, fonte: 'pc' });
                    $$('[data-a="pc"]').forEach((b) => b.classList.add('ativo'));
                    toast('Lendo o clipe (sem áudio: marque "Compartilhar áudio" para o ritmo real)', 'aviso');
                    return;
                }
            }
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const an = ctx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = 0.55;
            ctx.createMediaStreamSource(stream).connect(an);
            Object.assign(S.audio, { analyser: an, dados: new Uint8Array(an.frequencyBinCount), ctx, stream, fonte: tipo, onsets: [] });
            $$(`[data-a="${tipo}"]`).forEach((b) => b.classList.add('ativo'));
            toast(tipo === 'mic' ? 'Luzes reagindo ao microfone' : 'Luzes seguindo o áudio e as imagens do clipe');
        } catch (e) { toast(tipo === 'mic' ? 'Microfone não liberado' : 'Captura de áudio cancelada', 'aviso'); }
    }

    /* ================================================================ */
    /*  DIRETOR DE LUZ: interpreta a letra (e o clipe, se capturado)     */
    /* ================================================================ */
    // Clima pelas palavras da letra (PT + EN, já sem acentos): cada clima sugere cenas e paleta
    const LEXICO = {
        fogo: /\b(fire|burn\w*|flame\w*|hot|heat|blaze|fogo|queim\w*|chama\w*|calor|arde\w*|inferno|hell)\b/g,
        chuva: /\b(rain\w*|storm\w*|thunder\w*|lightning|ocean|sea|waves?|tears?|chuva|tempestade|trov\w*|relamp\w*|raios?|mar|oceano|ondas?|lagrimas?)\b/g,
        noite: /\b(night|tonight|dark\w*|moon\w*|shadows?|midnight|noite|escur\w*|lua|sombras?|madrugada)\b/g,
        amor: /\b(love\w*|lover|heart\w*|kiss\w*|baby|darling|amor\w*|coracao|beij\w*|paixao|querid\w*)\b/g,
        festa: /\b(dance|dancing|party|jump|move|groove|club|floor|festa|danc\w*|pul[ae]\w*|baila\w*|balada|rebola\w*)\b/g,
        estrelas: /\b(stars?|sky|skies|light\w*|shine|shining|sun\w*|heaven|estrelas?|ceu|luz|luzes|brilh\w*|sol)\b/g,
        tristeza: /\b(cry\w*|alone|lonely|goodbye|sad\w*|broken|chor\w*|sozinh\w*|adeus|triste\w*|saudade)\b/g,
        raiva: /\b(fight\w*|scream\w*|war|kill\w*|rage|gritar|grito\w*|guerra|briga\w*|raiva)\b/g
    };
    const HUMOR = {
        fogo: { paleta: 2, cenas: ['rave', 'holofotes'], nome: 'fogo' },
        chuva: { paleta: 0, cenas: ['tempestade', 'aurora'], nome: 'tempestade' },
        noite: { paleta: 0, cenas: ['eclipse', 'noir'], nome: 'noite' },
        amor: { paleta: 1, cenas: ['neon', 'aurora'], nome: 'romance' },
        festa: { paleta: 1, cenas: ['laser', 'rave'], nome: 'festa' },
        estrelas: { paleta: 3, cenas: ['cyber', 'vortice'], nome: 'brilho' },
        tristeza: { paleta: 0, cenas: ['noir', 'aurora'], nome: 'melancolia' },
        raiva: { paleta: 4, cenas: ['tempestade', 'rave'], nome: 'tensão' }
    };
    const PALAVRA_FLASH = /\b(fire|thunder|lightning|light|shine|boom|explode\w*|fogo|trovao|relampago|luz|brilh\w*|explod\w*)\b/;
    const ROTULO_SECAO = { intro: 'Intro', verso: 'Verso', pre: 'Pré-refrão', refrao: 'Refrão', ponte: 'Ponte', instrumental: 'Instrumental', final: 'Final' };
    const idxCena = (id) => Math.max(0, CENAS.findIndex((c) => c.id === id));

    function climaDe(texto) {
        const n = norm(texto);
        let melhor = null; let max = 0;
        for (const k of Object.keys(LEXICO)) {
            const qtd = (n.match(LEXICO[k]) || []).length;
            if (qtd > max) { max = qtd; melhor = k; }
        }
        return max ? melhor : null;
    }

    // Monta o roteiro de luz da música: seções (com cena, paleta e energia) + momentos-chave
    function construirRoteiro() {
        const L = S.letra;
        const dur = S.video.dur;
        S.roteiro = null; S.dir.secAtual = null;
        if (!L.linhas || L.linhas.length < 6) { renderRoteiro(); return; }
        const aproximado = !L.sync;
        if (aproximado && !dur) { renderRoteiro(); return; }
        const linhas = L.linhas.map((l, i) => ({ txt: l.txt, t: L.sync ? l.t : (dur / (L.linhas.length + 2)) * (i + 1) }));
        const fimMusica = dur > 0 ? dur : linhas[linhas.length - 1].t + 20;

        // refrão = linhas que se repetem (ignorando "oh", "yeah"...)
        const chave = (txt) => norm(txt).replace(/\b(oh+|ooh+|yeah|uh+|na|la|hey|ah+|whoa)\b/g, ' ').replace(/\s+/g, ' ').trim();
        const cont = new Map();
        linhas.forEach((l) => { const k = chave(l.txt); if (k.length > 3) cont.set(k, (cont.get(k) || 0) + 1); });
        linhas.forEach((l, i) => { l.rep = (cont.get(chave(l.txt)) || 0) >= 2; l.prox = linhas[i + 1] ? linhas[i + 1].t : Math.min(fimMusica, l.t + 5); });

        // blocos: quebra em pausas longas ou quando muda de "repetido" para "único"
        // pausa entre estrofes: bem maior que o intervalo típico entre linhas desta música
        const intervalos = linhas.slice(1).map((l, i) => l.t - linhas[i].t).filter((x) => x > 0.5 && x < 15).sort((a, b2) => a - b2);
        const mediana = intervalos.length ? intervalos[Math.floor(intervalos.length / 2)] : 4;
        const limiarPausa = clamp(mediana * 1.4, 4.5, 8);
        const blocos = [];
        let b = null;
        linhas.forEach((l, i) => {
            const pausa = i > 0 && l.t - linhas[i - 1].t > limiarPausa;
            const mudou = b && b.linhas.length >= 2 && (b.linhas.filter((x) => x.rep).length / b.linhas.length >= 0.5) !== l.rep;
            if (!b || pausa || mudou) { b = { linhas: [] }; blocos.push(b); }
            b.linhas.push(l);
        });
        const secoes = [];
        const add = (tipo, t0, t1, texto = '') => { if (t1 - t0 >= 2) secoes.push({ tipo, t0, t1, texto }); };
        if (linhas[0].t > 6) add('intro', 0, linhas[0].t);
        blocos.forEach((bl, bi) => {
            const t0 = bl.linhas[0].t;
            const ultima = bl.linhas[bl.linhas.length - 1];
            const fimFala = Math.min(ultima.prox, ultima.t + 5.5);
            const rep = bl.linhas.filter((x) => x.rep).length / bl.linhas.length >= 0.5;
            add(rep ? 'refrao' : 'verso', t0, fimFala, bl.linhas.map((x) => x.txt).join(' '));
            const prox = blocos[bi + 1];
            const t1 = prox ? prox.linhas[0].t : fimMusica;
            if (t1 - fimFala > 8) add(prox ? 'instrumental' : 'final', fimFala, t1);
            else if (secoes.length) secoes[secoes.length - 1].t1 = t1;
        });
        if (!secoes.length) { renderRoteiro(); return; }
        // pré-refrão (verso curto logo antes de um refrão) e ponte (trecho único na parte final, entre refrões)
        const refroes = secoes.filter((s) => s.tipo === 'refrao');
        const ultimoRefrao = refroes[refroes.length - 1];
        secoes.forEach((s, i) => {
            const prox = secoes[i + 1];
            if (s.tipo === 'verso' && prox && prox.tipo === 'refrao' && s.t1 - s.t0 < 16) s.tipo = 'pre';
            const antesDoUltimo = ultimoRefrao && s.t0 < ultimoRefrao.t0;
            const refroesAntes = refroes.filter((r) => r.t0 < s.t0).length;
            if ((s.tipo === 'verso' || s.tipo === 'pre') && refroesAntes >= 2 && antesDoUltimo && s.t0 > fimMusica * 0.5) s.tipo = 'ponte';
        });
        secoes[0].t0 = 0;
        secoes[secoes.length - 1].t1 = fimMusica + 30;

        // clima e energia
        const climaGeral = climaDe(linhas.map((l) => l.txt).join(' '));
        const BASE = { intro: 0.3, verso: 0.48, pre: 0.64, refrao: 0.86, ponte: 0.42, instrumental: 0.7, final: 0.32 };
        let nRefrao = 0;
        secoes.forEach((s) => {
            const palavras = s.texto ? s.texto.split(/\s+/).length : 0;
            const densidade = palavras / Math.max(1, s.t1 - s.t0);
            s.clima = climaDe(s.texto) || (s.tipo === 'refrao' || s.tipo === 'verso' ? climaGeral : null);
            let e = BASE[s.tipo] + clamp((densidade - 1.6) * 0.08, -0.1, 0.12);
            if (/!/.test(s.texto)) e += 0.05;
            if (s.clima === 'tristeza') e -= 0.1;
            if (s.clima === 'festa' || s.clima === 'raiva' || s.clima === 'fogo') e += 0.08;
            if (s.tipo === 'instrumental' && secoes.indexOf(s) < 2) e = 0.4;
            if (s === ultimoRefrao && refroes.length >= 2) { e += 0.12; s.climax = true; }
            s.energia = clamp(e, 0.15, 1);
            // cena
            const h = s.clima ? HUMOR[s.clima] : null;
            let cena;
            if (s.tipo === 'refrao') { cena = h ? h.cenas[nRefrao % 2] : (s.energia > 0.8 ? 'laser' : 'holofotes'); if (s.climax) cena = h && h.cenas.includes('rave') ? 'rave' : 'vortice'; s.n = nRefrao++; }
            else if (s.tipo === 'verso') cena = h ? h.cenas[1] : (s.energia < 0.45 ? 'noir' : 'holofotes');
            else if (s.tipo === 'pre') cena = 'neon';
            else if (s.tipo === 'ponte') cena = h && h.cenas[1] !== 'rave' ? h.cenas[1] : 'aurora';
            else if (s.tipo === 'instrumental') cena = s.energia > 0.6 ? 'vortice' : 'aurora';
            else if (s.tipo === 'intro') cena = 'eclipse';
            else cena = 'noir';
            s.cena = idxCena(cena);
            s.paleta = h ? h.paleta : null;
        });

        // momentos-chave
        const momentos = [];
        secoes.forEach((s, i) => {
            if (s.tipo === 'refrao') {
                if (s.t0 > 2) momentos.push({ t: s.t0 - 1.1, tipo: 'respiro' });
                momentos.push({ t: s.t0, tipo: s.n === 0 || s.climax ? 'drop' : 'flash', rotulo: s.climax ? 'Clímax!' : 'Refrão!' });
            } else if ((s.tipo === 'ponte' || s.tipo === 'instrumental') && i > 0) momentos.push({ t: s.t0, tipo: 'virada' });
        });
        let ultimoFlash = -99;
        linhas.forEach((l) => {
            if (PALAVRA_FLASH.test(norm(l.txt)) && l.t - ultimoFlash > 6) { momentos.push({ t: l.t, tipo: 'palavra' }); ultimoFlash = l.t; }
        });
        momentos.sort((a, b2) => a.t - b2.t);
        S.roteiro = { secoes, momentos, aproximado, climaGeral, dur: fimMusica };
        S.dir.tAnt = tempoAtual();
        renderRoteiro();
        const n = (tp) => secoes.filter((s) => s.tipo === tp).length;
        const partes = [`${n('refrao')} refrão(ões)`];
        if (n('ponte')) partes.push(`${n('ponte')} ponte`);
        if (n('instrumental')) partes.push(`${n('instrumental')} trecho(s) instrumental(is)`);
        toast(`Roteiro de luz pela letra: ${partes.join(', ')}${climaGeral ? ` · clima: ${HUMOR[climaGeral].nome}` : ''}${aproximado ? ' (tempo aproximado)' : ''}`);
    }

    const COR_SECAO = { intro: '#64748b', verso: '#38bdf8', pre: '#a855f7', refrao: '#f43f5e', ponte: '#facc15', instrumental: '#22c55e', final: '#64748b' };
    function renderRoteiro() {
        const box = el.roteiro;
        const R = S.roteiro;
        root.classList.toggle('v3d-com-roteiro', Boolean(R && cfg.direcao));
        if (!R) { box.innerHTML = ''; el.secao.textContent = ''; return; }
        const D = R.dur;
        box.innerHTML = R.secoes.map((s) => `<i style="left:${(s.t0 / D * 100).toFixed(2)}%;width:${(Math.max(0, Math.min(s.t1, D) - s.t0) / D * 100).toFixed(2)}%;background:${COR_SECAO[s.tipo]}" title="${ROTULO_SECAO[s.tipo]}"></i>`).join('')
            + R.momentos.filter((m) => m.tipo === 'drop' || m.tipo === 'virada').map((m) => `<b style="left:${(m.t / D * 100).toFixed(2)}%"></b>`).join('');
    }

    function efeitoMomento(m) {
        if (m.tipo === 'drop') { drop(m.rotulo); }
        else if (m.tipo === 'flash') { S.flashManual = Math.max(S.flashManual, 0.7); S.aim.vPan += 1.2; }
        else if (m.tipo === 'respiro') { S.dir.respiroAte = S.t + 1.05; }
        else if (m.tipo === 'virada') { S.aim.vPan += 3.2; S.cam.shake = reduzMovimento() ? 0 : 0.2; }
        else if (m.tipo === 'palavra') { S.flashManual = Math.max(S.flashManual, 0.45); }
        else if (m.tipo === 'corte') { S.flashManual = Math.max(S.flashManual, 0.35); S.aim.vPan += (Math.random() < 0.5 ? -1 : 1) * 2; if (S.coresClipe) { S.c1.copy(S.coresClipe[0]); S.c2.copy(S.coresClipe[1]); } }
    }

    function atualizarDirecao(dt) {
        const R = S.roteiro;
        const ativo = cfg.direcao && R;
        if (!ativo) { S.dir.energia = lerp(S.dir.energia, 0.7, damp(dt, 1)); return; }
        const t = tempoAtual();
        const sec = R.secoes.find((s) => t >= s.t0 && t < s.t1) || R.secoes[R.secoes.length - 1];
        if (sec !== S.dir.secAtual) {
            S.dir.secAtual = sec;
            if (S.t > S.dir.manualAte) definirCena(sec.cena, false);
            S.paletaDirecao = sec.paleta;
            definirCoresPaleta();
            el.secao.textContent = `${ROTULO_SECAO[sec.tipo]}${sec.clima ? ' · ' + HUMOR[sec.clima].nome : ''}`;
            el.secao.style.setProperty('--c', COR_SECAO[sec.tipo]);
        }
        S.dir.energia = lerp(S.dir.energia, sec.energia, damp(dt, 1.4));
        // momentos-chave: dispara os que ficaram entre o quadro anterior e o atual (não em saltos/scratch)
        const tocando = S.deck.girando && !S.deck.cueUp && !S.deck.scratch;
        const passo = t - S.dir.tAnt;
        if (tocando && passo > 0 && passo < 1.5) {
            R.momentos.forEach((m) => { if (m.t > S.dir.tAnt && m.t <= t) efeitoMomento(m); });
        }
        S.dir.tAnt = t;
    }
    // multiplicadores aplicados pelo motor de luzes
    const fatorDirecao = () => {
        let f = 1;
        if (cfg.direcao && S.roteiro) f *= 0.5 + 0.62 * S.dir.energia;
        if (S.dir.respiroAte > S.t) f *= 0.3;
        if (S.clipe) f *= 0.7 + 0.6 * S.clipe.luma;
        return f;
    };

    /* ---- Leitura do clipe (só com a captura de tela/aba autorizada pelo usuário) ---- */
    const _cant = new V3();
    function retanguloTelaoNaTela() {
        const hw = TELAO.w / 2 * 0.86; const hh = TELAO.h / 2 * 0.86;
        let x0 = 1; let y0 = 1; let x1 = 0; let y1 = 0;
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            _cant.set(sx * hw, TELAO.y + sy * hh, TELAO.z).project(camera);
            if (_cant.z > 1) return null;
            const x = (_cant.x + 1) / 2; const y = (1 - _cant.y) / 2;
            x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        }
        x0 = clamp(x0, 0, 1); x1 = clamp(x1, 0, 1); y0 = clamp(y0, 0, 1); y1 = clamp(y1, 0, 1);
        if (x1 - x0 < 0.12 || y1 - y0 < 0.1) return null;
        return [x0, y0, x1 - x0, y1 - y0];
    }
    function analisarClipe(now) {
        const C = S.clipe;
        if (!C || now - C.ultimo < 110 || C.video.readyState < 2 || !furoTelao.visible) return;
        C.ultimo = now;
        const r = retanguloTelaoNaTela();
        if (!r) return;
        const vw = C.video.videoWidth; const vh = C.video.videoHeight;
        if (!vw || !vh) return;
        const W = 48; const H = 27;
        try { C.ctx.drawImage(C.video, r[0] * vw, r[1] * vh, r[2] * vw, r[3] * vh, 0, 0, W, H); } catch (e) { return; }
        const px = C.ctx.getImageData(0, 0, W, H).data;
        let soma = 0; let dif = 0;
        for (let i = 0, k = 0; i < px.length; i += 4, k++) {
            const l = (px[i] * 0.2126 + px[i + 1] * 0.7152 + px[i + 2] * 0.0722) / 255;
            soma += l;
            if (C.prev) dif += Math.abs(l - C.prev[k]);
            C.lum[k] = l;
        }
        const n = W * H;
        const media = soma / n;
        const mudanca = C.prev ? dif / n : 0;
        if (!C.prev) C.prev = new Float32Array(n);
        C.prev.set(C.lum);
        C.luma = lerp(C.luma, clamp(media * 1.6, 0, 1), 0.25);
        // corte de cena no clipe (ignora os quadros logo após um flash das próprias luzes)
        const nossoFlash = now - S.ultimoFlashMs < 350 || S.flashManual > 0.15;
        if (mudanca > 0.16 && !nossoFlash && now - C.ultimoCorte > 700) { C.ultimoCorte = now; C.cortes++; efeitoMomento({ tipo: 'corte' }); }
        if (now - C.ultimaCor > 700) {
            C.ultimaCor = now;
            const cores = coresDaImagem(C.canvas);
            if (cores) { S.coresClipe = cores; if (cfg.paleta === 'auto') definirCoresPaleta(); }
        }
    }
    function iniciarLeituraClipe(trackVideo) {
        const video = document.createElement('video');
        video.muted = true; video.playsInline = true;
        video.srcObject = new MediaStream([trackVideo]);
        video.play().catch(() => {});
        const canvas = document.createElement('canvas'); canvas.width = 48; canvas.height = 27;
        S.clipe = { video, canvas, ctx: canvas.getContext('2d', { willReadFrequently: true }), prev: null, lum: new Float32Array(48 * 27), luma: 0.5, ultimo: 0, ultimoCorte: 0, ultimaCor: 0, cortes: 0, track: trackVideo };
        trackVideo.addEventListener('ended', () => { if (S.audio.fonte === 'pc') { pararAudio(); toast('Captura encerrada: luzes de volta ao roteiro/BPM'); } });
    }
    function pararLeituraClipe() {
        if (!S.clipe) return;
        try { S.clipe.video.srcObject = null; } catch (e) {}
        S.clipe = null; S.coresClipe = null;
        definirCoresPaleta();
    }

    /* ================================================================ */
    /*  MOTOR DE LUZES                                                   */
    /* ================================================================ */
    const _c = new THREE.Color(); const _c2 = new THREE.Color(); const _w = new THREE.Color(1, 1, 1);
    // Devolve o estado de cada moving head para uma cena (pan/tilt em rad, cor, intensidade, largura)
    function programaHead(cena, i, n, t, beat, fase, A, out) {
        const lado = i % 2 ? 1 : -1;
        const u = i / (n - 1) - 0.5;
        const pulso = Math.pow(1 - fase, 3);
        const c = S.cores;
        switch (CENAS[cena].id) {
            case 'holofotes':
                out.pan = Math.sin(t * 0.35 + i * 0.7) * 0.5 + u * 0.6; out.tilt = 0.55 + Math.sin(t * 0.27 + i) * 0.18;
                out.cor.copy(c[i % 2]); out.int = 0.75 + A.bass * 0.35; out.larg = 0.16; break;
            case 'laser':
                out.pan = u * 1.4 + Math.sin(t * 0.6) * 0.3; out.tilt = 0.7; out.cor.copy(c[1]); out.int = 0.3 + pulso * 0.3; out.larg = 0.06; break;
            case 'aurora':
                out.pan = Math.sin(t * 0.18 + i * 0.5) * 0.9; out.tilt = 0.45 + Math.sin(t * 0.22 + i * 0.9) * 0.25;
                out.cor.copy(c[i % 3]).lerp(c[(i + 1) % 3], 0.5 + 0.5 * Math.sin(t * 0.3 + i)); out.int = 0.55 + A.mid * 0.3; out.larg = 0.22; break;
            case 'rave':
                out.pan = Math.sin(t * 2.2 + i * 1.3) * 0.9; out.tilt = 0.5 + Math.sin(t * 2.9 + i) * 0.35;
                out.cor.copy((beat + i) % 2 ? c[0] : c[1]); out.int = 0.35 + pulso * 0.65; out.larg = 0.07; break;
            case 'neon': {
                const ativo = (beat % n) === i || (beat % n) === n - 1 - i;
                out.pan = u * 0.9; out.tilt = 0.35 + (ativo ? 0.25 : 0); out.cor.copy(c[(beat >> 1) % 3]); out.int = ativo ? 1.1 : 0.12; out.larg = 0.12; break;
            }
            case 'noir':
                out.pan = -u * 1.6; out.tilt = 0.95; out.cor.set(0xfff1d6); out.int = i === 3 || i === 4 ? 1.1 : 0.0; out.larg = 0.09; break;
            case 'tempestade': {
                const raio = Math.random() < 0.012 + A.bass * 0.02;
                out.pan = Math.sin(t * 0.9 + i) * 0.7; out.tilt = 0.4 + Math.cos(t * 0.7 + i) * 0.3;
                out.cor.copy(c[0]).lerp(_w, 0.35); out.int = raio ? 1.3 : 0.18 + A.mid * 0.2; out.larg = 0.1; break;
            }
            case 'eclipse':
                out.pan = u * 2.4; out.tilt = -0.15 + Math.sin(t * 0.4 + i) * 0.08; out.cor.copy(c[2]).lerp(corEclipse, 0.4); out.int = 0.7 + A.bass * 0.3; out.larg = 0.2; break;
            case 'vortice':
                out.pan = t * 1.2 + i * (Math.PI * 2 / n); out.tilt = 0.6; out.cor.copy(c[i % 3]); out.int = 0.55 + pulso * 0.4; out.larg = 0.08; break;
            case 'cyber':
                out.pan = lado * (0.6 + Math.sin(t * 0.8) * 0.4); out.tilt = 0.8 + Math.sin(t * 1.1 + i * 0.4) * 0.2;
                out.cor.copy(i % 2 ? c[1] : c[0]); out.int = 0.45 + pulso * 0.45; out.larg = 0.05; break;
            case 'fundo':
                out.pan = 0; out.tilt = 0.5; out.cor.copy(c[0]); out.int = 0; out.larg = 0.12; break;
            default: out.pan = 0; out.tilt = 0.5; out.cor.copy(c[0]); out.int = 0.6; out.larg = 0.12;
        }
        return out;
    }
    function programaLaser(cena, t, beat, fase) {
        const id = CENAS[cena].id;
        const pulso = Math.pow(1 - fase, 2);
        const P = { int: 0, abertura: 0.9, yaw: 0, pitch: 0.35, giro: 0, cor: S.cores[1], chao: false };
        if (id === 'laser') Object.assign(P, { int: 1, abertura: 1.2, yaw: Math.sin(t * 0.7) * 0.6, pitch: 0.28 + Math.sin(t * 0.5) * 0.12, cor: S.cores[0] });
        else if (id === 'rave') Object.assign(P, { int: beat % 2 ? 0.9 : 0.25 + pulso * 0.4, abertura: 1.5, yaw: Math.sin(t * 2) * 0.9, pitch: 0.3 + Math.sin(t * 3.3) * 0.2 });
        else if (id === 'vortice') Object.assign(P, { int: 0.85, abertura: 0.7, giro: t * 1.6, pitch: 0.42 });
        else if (id === 'cyber') Object.assign(P, { int: 0.95, abertura: 1.0, yaw: Math.sin(t * 0.4) * 0.3, pitch: 0.06, chao: true, cor: S.cores[2] });
        else if (id === 'neon') Object.assign(P, { int: 0.35 * pulso, abertura: 0.8 });
        else if (id === 'tempestade') Object.assign(P, { int: 0.25, abertura: 1.6, yaw: Math.sin(t * 1.3) * 0.5 });
        return P;
    }

    const tmpHead = { pan: 0, tilt: 0, cor: new THREE.Color(), int: 0, larg: 0.1 };
    const tmpHead2 = { pan: 0, tilt: 0, cor: new THREE.Color(), int: 0, larg: 0.1 };
    const _dir = new V3(); const _pos = new V3();

    function atualizarLuzes(dt) {
        const A = S.audio;
        const bpmFator = clamp(S.bpm / 110, 0.55, 1.85);
        const velBase = cfg.velocidade * (cfg.direcao && S.roteiro ? 0.75 + 0.5 * S.dir.energia : 1);
        const vel = velBase * (cfg.spotsBpm ? bpmFator : 0.72);
        S.tLuz += dt * vel;
        const t = S.tLuz;
        // --- ritmo ---
        const beatF = ((performance.now() - S.beatT0) / 60000) * S.bpm;
        const beat = Math.floor(beatF);
        const fase = beatF - beat;
        if (A.analyser) {
            A.analyser.getByteFrequencyData(A.dados);
            const n = A.dados.length; const hz = (A.ctx.sampleRate / 2) / n;
            const banda = (f0, f1) => { const i0 = Math.max(1, Math.floor(f0 / hz)); const i1 = Math.max(i0 + 1, Math.ceil(f1 / hz)); let s = 0; for (let i = i0; i < i1; i++) s += A.dados[i]; return s / ((i1 - i0) * 255); };
            const g = banda(35, 160);
            A.bass = lerp(A.bass, Math.min(1.3, g * 1.6), 0.5); A.mid = lerp(A.mid, Math.min(1, banda(400, 2600) * 2), 0.3); A.high = lerp(A.high, Math.min(1, banda(4000, 12000) * 3), 0.3);
            A.mediaBass += (g - A.mediaBass) * 0.045;
            const now = performance.now();
            if (g > A.mediaBass * 1.3 + 0.035 && g > 0.25 && now - A.ultimaBatida > 180) {
                if (A.ultimaBatida) { A.onsets.push(now - A.ultimaBatida); if (A.onsets.length > 16) A.onsets.shift(); }
                A.ultimaBatida = now; A.pulso = 1;
                if (A.onsets.length >= 8) {
                    const ord = [...A.onsets].sort((a, b) => a - b); let iv = ord[Math.floor(ord.length / 2)];
                    while (iv < 330) iv *= 2; while (iv > 750) iv /= 2;
                    const bpm = Math.round(60000 / iv);
                    if (Math.abs(bpm - S.bpm) > 2) { S.bpm = bpm; $('.v3d-bpm').textContent = `${S.bpm} BPM`; }
                    S.beatT0 = now;
                }
            }
        } else {
            A.bass = Math.pow(1 - fase, 3.2) * (S.deck.girando && !S.deck.cueUp ? 1 : 0.25);
            A.mid = 0.5 + 0.5 * Math.sin(beatF * Math.PI);
            A.high = 0.4;
            if (fase < S._faseAnt) A.pulso = 1;
        }
        S._faseAnt = fase;
        A.pulso *= Math.exp(-dt * 7);
        el.beatDot.style.opacity = (0.25 + A.pulso * 0.75).toFixed(2);

        // troca automática de cena (a cada 16 compassos)
        if ((cfg.autoCena || S.cam.modo === 'cinema') && !(cfg.direcao && S.roteiro)) {
            if (S.t - S.cenaDesde > (64 * 60) / S.bpm) definirCena((S.cena + 1 + Math.floor(Math.random() * 3)) % CENAS.length, false);
        }
        S.cenaMix = Math.min(1, S.cenaMix + dt * 0.85);
        const mix = smooth(S.cenaMix);

        // cores (fade suave entre paletas/batidas)
        const ci = (beat >> 1) % S.cores.length;
        S.c1.lerp(S.cores[ci], damp(dt, 3)); S.c2.lerp(S.cores[(ci + 1) % S.cores.length], damp(dt, 3));

        // mira manual com inércia (WASD/setas): pan infinito, tilt com limite suave
        const k = S.teclas;
        const andando = S.cam.modo === 'grua';
        const dx = (k.has('ArrowRight') || (!andando && k.has('KeyD')) ? 1 : 0) - (k.has('ArrowLeft') || (!andando && k.has('KeyA')) ? 1 : 0);
        const dy = (k.has('ArrowUp') || (!andando && k.has('KeyW')) ? 1 : 0) - (k.has('ArrowDown') || (!andando && k.has('KeyS')) ? 1 : 0);
        S.aim.vPan = lerp(S.aim.vPan, dx * 1.6 * vel, damp(dt, dx ? 6 : 3));
        S.aim.vTilt = lerp(S.aim.vTilt, dy * 0.9 * vel, damp(dt, dy ? 6 : 3));
        S.aim.pan += S.aim.vPan * dt;
        S.aim.tilt += S.aim.vTilt * dt;
        S.aim.tilt *= dy ? 1 : Math.exp(-dt * 0.15);
        const tiltOff = Math.tanh(S.aim.tilt) * 0.85;

        // blackout total (pouquíssima luminosidade) / flash / piscar fundo do palco
        S.bo = lerp(S.bo, S.blackout ? 0 : 1, damp(dt, S.blackout ? 5.5 : 3));
        const idCena = CENAS[S.cena].id;
        const soFundo = idCena === 'fundo';
        S.fOutros = lerp(S.fOutros, soFundo ? 0 : 1, damp(dt, 4.5));
        const visOutros = S.bo * S.fOutros;
        const master = cfg.intensidade * S.bo * fatorDirecao();
        const seguro = cfg.flashesSeguros;
        let strobeAlvo = S.flashManual;
        if (cfg.strobe && !soFundo) {
            const minIntervalo = seguro ? 333 : 80;
            const now = performance.now();
            const querFlash = (idCena === 'rave' && fase < 0.08) || (idCena === 'tempestade' && Math.random() < 0.01 + A.bass * 0.015) || (S.drop > 0.6 && fase < 0.1) || S.teclas.has('KeyX');
            if (querFlash && now - S.ultimoFlashMs > minIntervalo) { S.ultimoFlashMs = now; S.flash = 1; }
        }
        S.flash *= Math.exp(-dt * 16);
        S.flashManual *= Math.exp(-dt * 6);
        S.drop *= Math.exp(-dt * 0.35);
        strobeAlvo = Math.max(S.flash, S.flashManual) * (cfg.strobe ? 1 : 0) * visOutros;
        const flashTela = strobeAlvo * (seguro ? 0.16 : 0.32);
        el.flash.style.opacity = flashTela.toFixed(3);
        if (S.teclas.has('KeyP')) S.piscaFundo = 1;
        else S.piscaFundo *= Math.exp(-dt * 7.5);
        const corFundo = _c.copy(S.c1).lerp(_w, 0.45);
        const piscaManual = S.piscaFundo * cfg.intensidade * S.bo * (seguro ? 1.35 : 2.1);
        // Modo "Só Fundo" (-): blackout total no espaço, deixando só os 4 strobes do fundo piscando freneticamente
        const freqStrobe = (seguro ? 10 : 18) * clamp(bpmFator * cfg.velocidade, 0.7, 2.0);
        const cicloStrobe = Math.floor(S.t * freqStrobe);
        const faseStrobe = (S.t * freqStrobe) - cicloStrobe;
        const pulsoFrenetico = faseStrobe < 0.36 ? 1 : Math.max(0, 1 - (faseStrobe - 0.36) * 6);
        let picoStrobeFundo = 0;
        let somaFundo = 0;
        strobes.forEach(({ mesh, halo }, i) => {
            let strobeFundo = 0;
            if (soFundo && S.bo > 0.02) {
                const padrao = (cicloStrobe >> 3) % 3;
                let acesa = false;
                if (padrao === 0) acesa = (i % 2) === (cicloStrobe & 1);        // alterna freneticamente pares
                else if (padrao === 1) acesa = i === (cicloStrobe % 4);        // corrida ultra rápida
                else acesa = (cicloStrobe & 1) === 0;                          // todas juntas em rajada
                strobeFundo = acesa ? pulsoFrenetico * (seguro ? 4.2 : 6.8) * cfg.intensidade * S.bo : 0;
                if (strobeFundo > picoStrobeFundo) picoStrobeFundo = strobeFundo;
            }
            const st = Math.max(strobeAlvo * (i % 2 === (beat & 1) ? 5.5 : 2.8), strobeFundo);
            const total = Math.max(piscaManual, st);
            somaFundo += piscaManual;
            if (st >= piscaManual && st > 0.01) {
                mesh.material.color.setScalar(0.015 * visOutros + st);
                halo.material.color.set(0xffffff);
            } else {
                mesh.material.color.copy(corFundo).multiplyScalar(0.02 * visOutros + piscaManual * 1.65);
                halo.material.color.copy(corFundo);
            }
            halo.material.opacity = clamp(total * (soFundo ? 0.28 : 0.58) * S.bo, 0, 0.96);
            halo.visible = halo.material.opacity > 0.01;
        });
        luzFundo.color.copy(soFundo ? _w : corFundo);
        luzFundo.intensity = soFundo ? picoStrobeFundo * 34 * S.bo : (somaFundo / strobes.length) * 62 * S.bo;
        luzStrobe.intensity = Math.max(strobeAlvo * (seguro ? 120 : 260), picoStrobeFundo * (seguro ? 38 : 62)) * cfg.intensidade;

        // moving heads (caminho angular mais curto + velocidade máxima limitada para nunca girar loucamente)
        const nH = heads.length;
        const maxPanStep = (2.6 + Math.min(2.0, vel) * 1.4) * dt;
        const maxTiltStep = (1.9 + Math.min(2.0, vel) * 1.0) * dt;
        heads.forEach((h, i) => {
            const a = programaHead(S.cena, i, nH, t, beat, fase, A, tmpHead);
            if (mix < 1) {
                const b = programaHead(S.cenaPrev, i, nH, t, beat, fase, A, tmpHead2);
                a.pan = lerpAng(b.pan, a.pan, mix);
                a.tilt = lerp(b.tilt, a.tilt, mix);
                a.cor.lerp(b.cor, 1 - mix);
                a.int = lerp(b.int, a.int, mix);
                a.larg = lerp(b.larg, a.larg, mix);
            }
            const e = h.estado;
            const kMov = damp(dt, lerp(2.6, 4.4, mix) * Math.min(1.8, Math.max(0.6, vel)));
            const dPan = angDiff(e.pan, a.pan + S.aim.pan) * kMov;
            e.pan += clamp(dPan, -maxPanStep, maxPanStep);
            const alvoTilt = clamp(a.tilt + tiltOff, -0.4, 1.45);
            e.tilt += clamp((alvoTilt - e.tilt) * kMov, -maxTiltStep, maxTiltStep);
            e.cor.lerp(a.cor, damp(dt, 3.5));
            const drop = S.drop > 0.3 ? S.drop * 0.5 : 0;
            const pulsoSpotBpm = cfg.spotsBpm ? (0.82 + Math.pow(1 - fase, 2.4) * 0.38) : 0.88;
            e.int = lerp(e.int, (a.int * pulsoSpotBpm + drop) * (cfg.spots ? 1 : 0) * S.fOutros, damp(dt, 6));
            e.larg = lerp(e.larg, a.larg * (cfg.spotsBpm ? (0.94 + A.pulso * 0.14) : 1), damp(dt, 3));
            h.pan.rotation.y = e.pan;
            h.tilt.rotation.x = -e.tilt;
            const intF = e.int * master;
            h.uni.uColor.value.copy(e.cor);
            h.uni.uIntensity.value = intF * 1.15;
            h.uni.uTime.value = S.t;
            h.uni.uHaze.value = cfg.haze ? 1 : 0;
            h.feixe.visible = intF > 0.008;
            h.feixe.scale.set(e.larg * 1.18, 1, e.larg * 1.18);
            h.lenteMat.color.copy(e.cor).multiplyScalar(0.35 * visOutros + intF * 2.3);
            h.brilho.material.color.copy(e.cor);
            h.brilho.material.opacity = clamp(intF * 0.9, 0, 1);
            // direção do feixe no mundo (para luz real e poça difusa no chão)
            h.tilt.getWorldPosition(_pos);
            _dir.set(0, -1, 0).applyQuaternion(h.tilt.getWorldQuaternion(_q));
            if (_dir.y < -0.05) {
                const chaoY = 0.02;
                const dist = (_pos.y - chaoY) / -_dir.y;
                h.poca.visible = intF > 0.015 && dist < 40;
                h.poca.position.copy(_pos).addScaledVector(_dir, dist); h.poca.position.y = chaoY;
                const r = Math.tan(e.larg * 0.95) * dist * 2.55;
                h.poca.scale.set(r / Math.max(0.3, -_dir.y), 1, r);
                h.poca.material.color.copy(e.cor); h.poca.material.opacity = clamp(intF * 0.42, 0, 0.72);
            } else h.poca.visible = false;
            if (h.spot) {
                h.spot.position.copy(_pos);
                h.spot.target.position.copy(_pos).addScaledVector(_dir, 10);
                h.spot.color.copy(e.cor);
                h.spot.angle = clamp(e.larg * 1.28, 0.05, 0.68);
                h.spot.intensity = intF * 240;
            }
        });

        // lasers (interpolação suave de ângulos, abertura e intensidade na troca de cena)
        const L = programaLaser(S.cena, t, beat, fase);
        let Lp = L;
        if (mix < 1) {
            const Lb = programaLaser(S.cenaPrev, t, beat, fase);
            Lp = {
                ...L,
                int: lerp(Lb.int, L.int, mix),
                abertura: lerp(Lb.abertura, L.abertura, mix),
                yaw: lerp(Lb.yaw, L.yaw, mix),
                pitch: lerp(Lb.pitch, L.pitch, mix),
                cor: _c2.copy(Lb.cor).lerp(L.cor, mix)
            };
        }
        const kLaser = damp(dt, 4.5);
        emissores.forEach((em, ei) => {
            const ativo = cfg.lasers && (em.chao ? Lp.chao || CENAS[S.cena].id === 'rave' : !Lp.chao || ei === 1);
            em.raios.forEach((r, j) => {
                const u = j / (em.raios.length - 1) - 0.5;
                const yawBase = (em.chao ? (em.g.position.x > 0 ? -0.9 : 0.9) : 0) + Lp.yaw + S.aim.pan * 0.6;
                const giro = Lp.giro ? Lp.giro + (j / em.raios.length) * Math.PI * 2 : 0;
                const alvoY = Math.PI + yawBase + u * Lp.abertura + (giro ? Math.sin(giro) * 0.5 : 0);
                const alvoX = -(Math.PI / 2 - (em.chao ? 0.02 : Lp.pitch + tiltOff * 0.35 + (giro ? Math.cos(giro) * 0.2 : 0)));
                if (!r.init) { r.yaw = alvoY; r.pitch = alvoX; r.init = true; }
                else { r.yaw = lerpAng(r.yaw, alvoY, kLaser); r.pitch = lerp(r.pitch, alvoX, kLaser); }
                r.piv.rotation.y = r.yaw;
                r.piv.rotation.x = r.pitch;
                const intL = ativo ? Lp.int * master * (0.75 + A.bass * 0.25) : 0;
                r.uni.uIntensity.value = lerp(r.uni.uIntensity.value, intL * 1.4, damp(dt, 6));
                r.uniG.uIntensity.value = r.uni.uIntensity.value * 0.22;
                r.uni.uColor.value.lerp(Lp.cor, damp(dt, 4));
                r.piv.visible = r.uni.uIntensity.value > 0.01;
            });
        });

        // painéis LED, fita, telão, aro do deck, mixer, haze, caixas
        uPainel.uTime.value = S.t; uPainel.uBass.value = A.bass; uPainel.uMid.value = A.mid;
        uPainel.uC1.value.copy(S.c1); uPainel.uC2.value.copy(S.c2); uPainel.uMode.value = S.cena;
        uPainel.uOn.value = lerp(uPainel.uOn.value, (cfg.telao ? 1 : 0.02) * visOutros, damp(dt, 4));
        uFrente.uTime.value = S.t; uFrente.uBass.value = A.bass; uFrente.uMid.value = A.mid; uFrente.uOn.value = uPainel.uOn.value * 0.8;
        matFita.color.copy(S.c1).multiplyScalar((0.6 + A.bass * 1.2) * visOutros);
        matBordaTelao.color.copy(S.c2).multiplyScalar((0.5 + A.mid * 0.8) * visOutros);
        matTelaoIdle.color.setScalar((0.35 + A.bass * 0.25) * lerp(0.025, 1, visOutros));
        videoBox.style.opacity = lerp(0.06, 1, visOutros).toFixed(3);
        deck.aroMat.color.copy(S.c1).multiplyScalar((0.8 + A.bass * 0.8) * lerp(0.04, 1, visOutros));
        deck2.aroMat.color.copy(S.c2).multiplyScalar((0.6 + A.bass * 0.6) * lerp(0.04, 1, visOutros));
        if (deck.g.userData.matCromo) deck.g.userData.matCromo.emissiveIntensity = lerp(0.015, 0.35, visOutros);
        if (deck2.g.userData.matCromo) deck2.g.userData.matCromo.emissiveIntensity = lerp(0.015, 0.35, visOutros);
        ledsMixer.forEach(({ l, k: kk, i }) => {
            const lv = (i ? A.mid : A.bass) * 8;
            if (kk < lv && visOutros > 0.04) l.material.color.set(kk > 5 ? 0xef4444 : kk > 3 ? 0xfacc15 : 0x22c55e).multiplyScalar(visOutros);
            else l.material.color.setScalar(0.01 * visOutros);
        });
        matHaze.color.copy(S.c1).lerp(_w, 0.3);
        matHaze.opacity = lerp(matHaze.opacity, cfg.haze ? (0.045 + A.mid * 0.02) * visOutros : 0, damp(dt, 2.5));
        haze.visible = matHaze.opacity > 0.002;
        cones.forEach((c) => { const s = 1 + A.bass * 0.06; c.scale.set(s, 1 + A.bass * 0.5, s); });
        luzDeck.intensity = lerp(0.55, 18, visOutros);
        scene.environmentIntensity = lerp(0.012, 0.22, visOutros);
        hemi.intensity = (0.38 + strobeAlvo * 0.6 + (CENAS[S.cena].id === 'eclipse' ? 0.28 : 0)) * visOutros + 0.008;
        hemi.color.copy(S.c2).lerp(_w, 0.5);
        scene.fog.color.copy(S.c2).multiplyScalar(0.04 * visOutros);
        scene.background.copy(scene.fog.color);
    }

    function atualizarParticulas(dt) {
        if (haze.visible) {
            for (let i = 0; i < nHaze; i++) {
                const o = i * 3;
                hazePos[o] += hazeVel[o] * dt; hazePos[o + 1] += hazeVel[o + 1] * dt; hazePos[o + 2] += hazeVel[o + 2] * dt;
                if (hazePos[o + 1] > 10) hazePos[o + 1] = 0.3;
                if (hazePos[o + 1] < 0.2) hazePos[o + 1] = 9.5;
                if (Math.abs(hazePos[o]) > 15) hazeVel[o] *= -1;
                if (hazePos[o + 2] > 12 || hazePos[o + 2] < -14) hazeVel[o + 2] *= -1;
            }
            geoHaze.attributes.position.needsUpdate = true;
        }
    }

    /* ================================================================ */
    /*  TOCA-DISCOS: animação                                            */
    /* ================================================================ */
    function anguloBracoPara(raio) {
        // yaw do braço que coloca a agulha a "raio" do centro do prato
        const px = deck.PX - deck.braco.position.x; const pz = -deck.braco.position.z;
        let lo = 0; let hi = 1.2;
        const d = (a) => { const sx = -Math.sin(a) * deck.L; const sz = Math.cos(a) * deck.L; return Math.hypot(sx - px, sz - pz); };
        for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (d(mid) > raio) lo = mid; else hi = mid; }
        return (lo + hi) / 2;
    }
    function atualizarDeck(dt) {
        const D = S.deck;
        const tocando = D.girando;
        const alvoVel = tocando ? D.rpm * 6 * D.pitch : 0;
        if (!D.scratch) {
            D.vel = lerp(D.vel, alvoVel, damp(dt, tocando ? 3.5 : 1.6));
            D.ang += D.vel * dt;
        }
        deck.disco.rotation.y = -THREE.MathUtils.degToRad(D.ang);
        deck2.disco.rotation.y -= dt * 3.5 * (S.deck.girando ? 1 : 0.1);
        // braço: descanso → borda do disco → miolo conforme a música avança
        const prog = S.video.dur > 0 ? clamp(tempoAtual() / S.video.dur, 0, 1) : 0;
        const noDisco = tocando || D.cueUp || D.scratch || S.video.vid;
        const alvoYaw = noDisco ? anguloBracoPara(lerp(0.142, 0.068, prog)) : 0;
        D.bracoYaw = lerp(D.bracoYaw, alvoYaw, damp(dt, 2.5));
        D.bracoLift = lerp(D.bracoLift, D.cueUp || !noDisco ? 0.09 : 0, damp(dt, 6));
        deck.yaw.rotation.y = -D.bracoYaw;
        deck.lift.rotation.x = -D.bracoLift;
        deck.cue.rotation.x = D.cueUp ? -0.6 : 0;
        // fader e knob
        deck.fader.position.z = 0.075 + clamp((D.pitch - 1) / 1, -0.5, 1) * -0.055;
        deck.knob.rotation.y = -((D.pitch - 0.5) / 1.5 - 0.5) * 4.7;
        const on = (m, v, cor = 0x38bdf8) => m.material.emissive.setHex(v ? cor : (m === S.hover ? 0x334155 : 0x000000));
        on(deck.start, tocando, 0x0ea5e9); on(deck.b33, D.rpm < 40); on(deck.b45, D.rpm > 40 && D.rpm < 60); on(deck.b78, D.rpm > 60); on(deck.alavanca, D.cueUp, 0xf59e0b);
        on(deck.fader, false); on(deck.knob, false);
        deck.quartz.material.color.set(Math.abs(D.pitch - 1) < 0.005 ? 0x22c55e : 0x334155);
        // tampa: 0 aberta (≈78°), 1 inclinada (≈40°), 2 fechada
        const alvoTampa = [-1.36, -0.7, 0][D.tampa];
        D.tampaAng = lerp(D.tampaAng, alvoTampa, damp(dt, 3.2));
        deck.tampa.rotation.x = D.tampaAng;
    }

    /* ================================================================ */
    /*  CÂMERA DE JOGO                                                   */
    /* ================================================================ */
    const CINE = [
        { de: [0, 1.25, 7], para: [0, 1.6, 3.5], olhar: [0, 4.5, -12], dur: 9 },
        { de: [-0.9, 2.5, -4.75], para: [-0.2, 2.35, -5.0], olhar: [-0.42, 2.05, -5.68], dur: 7 },
        { de: [-9, 6.5, 2], para: [9, 6.5, 2], olhar: [0, 4, -10], dur: 10 },
        { de: [3, 0.6, -2.5], para: [-3, 0.9, -2.8], olhar: [0, 8.8, -7], dur: 8 },
        { de: [0, 9, 9], para: [0, 7, 5], olhar: [0, 1.5, -6], dur: 9 },
        { de: [1.6, 2.4, -4.4], para: [-1.4, 2.6, -4.6], olhar: [0, 2.6, -14], dur: 8 }
    ];
    const _alvoPos = new V3(); const _alvoOlhar = new V3(); const _fw = new V3(); const _rt = new V3(); const _desVel = new V3();
    function ajustarFov() {
        const asp = camera.aspect;
        camera.fov = asp < 1 ? clamp(55 / asp * 0.62, 55, 80) : (S.cam.modo === 'grua' ? 58 : 55);
        camera.updateProjectionMatrix();
    }
    function atualizarCamera(dt) {
        const C = S.cam;
        const D = DECK_POS;
        let kPos = 4.5; let kOlhar = 5.5;
        if (C.modo === 'cabine') {
            // zoom 0 = close no toca-discos · 1 = cabine inteira com o telão; a vitrola fica sempre no terço de baixo
            // em tela retrato (celular em pé) a câmera recua para a vitrola caber na largura
            const z = clamp(C.zoom + Math.max(0, 1 - camera.aspect) * 0.75, 0, 1);
            const perto = new V3(D.x, D.y + 0.42, D.z + 0.48);
            const centraX = camera.aspect < 1 ? 1 : 0.35; // em retrato a vitrola fica no centro
            const longe = new V3(D.x * centraX, D.y + 0.95, D.z + 2.3);
            _alvoPos.lerpVectors(perto, longe, z);
            const olharPerto = new V3(D.x, D.y, D.z - 0.08);
            const olharLonge = new V3(D.x * (camera.aspect < 1 ? 1 : 0.3), camera.aspect < 1 ? 1.1 : 2.1, TELAO.z);
            _alvoOlhar.lerpVectors(olharPerto, olharLonge, smooth(z));
            _alvoOlhar.x += C.olharX * (1.2 + z * 5); _alvoOlhar.y += C.olharY * (0.8 + z * 3);
            _alvoPos.x += S.ponteiro.nx * 0.08 * (0.3 + z);
            _alvoPos.y -= S.ponteiro.ny * 0.05 * (0.3 + z);
        } else if (C.modo === 'orbita') {
            const o = C.orb;
            _alvoOlhar.set(D.x, D.y + 0.03, D.z);
            _alvoPos.set(D.x + Math.sin(o.theta) * Math.sin(o.phi) * o.dist, D.y + Math.cos(o.phi) * o.dist, D.z + Math.cos(o.theta) * Math.sin(o.phi) * o.dist);
            kPos = 8; kOlhar = 10;
        } else if (C.modo === 'grua') {
            const G = C.grua;
            const k = S.teclas;
            const rapido = k.has('ShiftLeft') || k.has('ShiftRight');
            let f = (k.has('KeyW') ? 1 : 0) - (k.has('KeyS') ? 1 : 0);
            let r = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0);
            const u = (k.has('KeyR') ? 1 : 0) - (k.has('KeyZ') ? 1 : 0);
            if (S.joy.ativo) { f = clamp(-S.joy.dy / 50, -1, 1); r = clamp(S.joy.dx / 50, -1, 1); }
            const movManual = Math.abs(f) + Math.abs(r) + Math.abs(u) > 0;
            if (movManual) G.manualAte = S.t + 3.5;

            if (cfg.gruaAuto && S.t > G.manualAte) {
                // Coreografia robótica automática guiada pelo modo de luz e adaptada ao BPM
                const idCena = CENAS[S.cena].id;
                const bpmFatorG = clamp(S.bpm / 110, 0.55, 1.85);
                const beatFG = ((performance.now() - S.beatT0) / 60000) * S.bpm;
                const velLuz = clamp(cfg.velocidade * bpmFatorG * (cfg.direcao && S.roteiro ? 0.8 + 0.35 * S.dir.energia : 1), 0.35, 2.6);
                S.tGrua += dt * velLuz;
                const tt = S.tGrua;
                let tx = 0; let ty = 3.4; let tz = 5.5;
                let lx = 0; let ly = 2.6; let lz = -8.5;
                let kAuto = 1.6;
                switch (idCena) {
                    case 'holofotes': // varredura ampla clássica de grua de show
                        tx = Math.sin(tt * 0.24) * 7.8;
                        ty = 3.8 + Math.sin(tt * 0.19) * 1.4;
                        tz = 5.8 + Math.cos(tt * 0.24) * 1.8;
                        lx = Math.sin(tt * 0.14) * 1.2; ly = 2.8; lz = -8.0;
                        break;
                    case 'laser': // grua alta panorâmica atravessando o feixe dos lasers
                        tx = Math.sin(tt * 0.28) * 6.5;
                        ty = 6.2 + Math.cos(tt * 0.22) * 1.1;
                        tz = 7.4 + Math.sin(tt * 0.16) * 1.5;
                        lx = 0; ly = 2.2; lz = -9.5;
                        break;
                    case 'aurora': // deriva lenta e hipnótica em figura-8
                        tx = Math.sin(tt * 0.16) * 5.8;
                        ty = 3.2 + Math.sin(tt * 0.32) * 1.25;
                        tz = 4.6 + Math.cos(tt * 0.16) * 2.0;
                        lx = 0; ly = 3.1; lz = -10.0;
                        kAuto = 1.2;
                        break;
                    case 'rave': // movimentos mais vivos e amplos acompanhando a energia
                        tx = Math.sin(tt * 0.52) * 8.2;
                        ty = 3.6 + Math.sin(tt * 0.41) * 2.2;
                        tz = 4.2 + Math.cos(tt * 0.52) * 2.8;
                        lx = Math.sin(tt * 0.35) * 1.8; ly = 2.5 + Math.cos(tt * 0.4) * 0.7; lz = -7.5;
                        kAuto = 2.4;
                        break;
                    case 'neon': // travelling rente à frente do palco e da cabine
                        tx = Math.sin(tt * 0.32) * 4.8;
                        ty = 2.35 + Math.sin(tt * 0.26) * 0.65;
                        tz = 2.4 + Math.cos(tt * 0.32) * 1.1;
                        lx = 0; ly = 2.1; lz = -6.5;
                        break;
                    case 'noir': // aproximação intimista e muito suave perto da vitrola
                        tx = Math.sin(tt * 0.14) * 2.9;
                        ty = 2.2 + Math.sin(tt * 0.11) * 0.45;
                        tz = 1.6 + Math.cos(tt * 0.14) * 1.3;
                        lx = D.x * 0.5; ly = D.y + 0.35; lz = D.z - 0.8;
                        kAuto = 1.1;
                        break;
                    case 'tempestade': // diagonal dramática subindo em direção à treliça
                        tx = Math.sin(tt * 0.34) * 8.0;
                        ty = 4.1 + Math.sin(tt * 0.34) * 2.5;
                        tz = 5.4 + Math.cos(tt * 0.23) * 2.2;
                        lx = 0; ly = 4.2; lz = -9.0;
                        kAuto = 2.0;
                        break;
                    case 'eclipse': // elevação vertical majestosa revelando a silhueta do palco
                        tx = Math.sin(tt * 0.15) * 2.6;
                        ty = 3.8 + Math.sin(tt * 0.21) * 2.6;
                        tz = 6.8 + Math.cos(tt * 0.15) * 1.6;
                        lx = 0; ly = 3.2; lz = -11.5;
                        kAuto = 1.3;
                        break;
                    case 'vortice': // órbita robótica ampla pelo espaço
                        tx = Math.sin(tt * 0.3) * 8.6;
                        ty = 3.6 + Math.sin(tt * 0.6) * 1.8;
                        tz = 2.2 + Math.cos(tt * 0.3) * 6.0;
                        lx = 0; ly = 2.4; lz = -6.8;
                        kAuto = 1.9;
                        break;
                    case 'cyber': // deslocamentos geométricos precisos em altura média-alta
                        tx = Math.sin(tt * 0.38) * 7.2;
                        ty = 4.8 + Math.cos(tt * 0.19) * 1.0;
                        tz = 4.6 + Math.sin(tt * 0.19) * 1.6;
                        lx = 0; ly = 2.6; lz = -9.0;
                        kAuto = 1.8;
                        break;
                    case 'fundo': // tomada baixa e dramática encarando as luzes do fundo pulsando no escuro
                        tx = Math.sin(tt * 0.22) * 5.2;
                        ty = 2.1 + Math.sin(tt * 0.18) * 0.9;
                        tz = 4.2 + Math.cos(tt * 0.22) * 1.8;
                        lx = 0; ly = 6.2; lz = -8.5;
                        kAuto = 1.4;
                        break;
                    default:
                        tx = Math.sin(tt * 0.22) * 6.0; ty = 3.5; tz = 5.5;
                        break;
                }
                const respiroBpm = Math.sin(beatFG * Math.PI * 0.5) * 0.14 * (S.deck.girando && !S.deck.cueUp ? 1 : 0.2);
                ty += respiroBpm;
                kAuto *= Math.sqrt(bpmFatorG);
                const prevX = G.pos.x; const prevZ = G.pos.z;
                G.pos.x = lerp(G.pos.x, clamp(tx, -13, 13), damp(dt, kAuto));
                G.pos.y = lerp(G.pos.y, clamp(ty, 0.65, 8.6), damp(dt, kAuto));
                G.pos.z = lerp(G.pos.z, clamp(tz, -11.5, 13.0), damp(dt, kAuto));
                G.alvoY = G.pos.y;
                G.vel.set((G.pos.x - prevX) / Math.max(dt, 0.001), 0, (G.pos.z - prevZ) / Math.max(dt, 0.001));
                const dirA = _desVel.set(lx - G.pos.x, ly - G.pos.y, lz - G.pos.z).normalize();
                G.alvoYaw = Math.atan2(-dirA.x, -dirA.z);
                G.alvoPitch = clamp(Math.asin(clamp(dirA.y, -0.95, 0.95)), -1.15, 1.15);
                // menor caminho angular no yaw (evita volta de 360°)
                let dYaw = G.alvoYaw - G.yaw;
                while (dYaw > Math.PI) dYaw -= Math.PI * 2;
                while (dYaw < -Math.PI) dYaw += Math.PI * 2;
                G.yaw += dYaw * damp(dt, 3.2);
                G.pitch = lerp(G.pitch, G.alvoPitch, damp(dt, 3.2));
                _rt.set(Math.cos(G.yaw), 0, -Math.sin(G.yaw));
                const latVel = G.vel.dot(_rt);
                G.roll = lerp(G.roll, clamp(-latVel * 0.007, -0.04, 0.04), damp(dt, 2.4));
                _alvoPos.copy(G.pos);
                _alvoOlhar.set(
                    _alvoPos.x - Math.sin(G.yaw) * Math.cos(G.pitch) * 4,
                    _alvoPos.y + Math.sin(G.pitch) * 4,
                    _alvoPos.z - Math.cos(G.yaw) * Math.cos(G.pitch) * 4
                );
                kPos = 5.0; kOlhar = 6.5;
            } else {
                const velMax = rapido ? 6.0 : 3.0;
                _fw.set(-Math.sin(G.yaw), 0, -Math.cos(G.yaw));
                _rt.set(Math.cos(G.yaw), 0, -Math.sin(G.yaw));
                _desVel.set(0, 0, 0).addScaledVector(_fw, f * velMax).addScaledVector(_rt, r * velMax);
                if (u !== 0) {
                    _desVel.y = u * (rapido ? 3.8 : 2.1);
                    G.alvoY = clamp(G.pos.y + _desVel.y * 0.25, 0.65, 8.6);
                } else {
                    _desVel.y = clamp((G.alvoY - G.pos.y) * 2.8, -3.5, 3.5);
                }
                // aceleração e desaceleração robóticas suaves (inércia de grua motorizada)
                G.vel.lerp(_desVel, damp(dt, 2.6));
                G.pos.addScaledVector(G.vel, dt);
                G.pos.x = clamp(G.pos.x, -13, 13);
                G.pos.y = clamp(G.pos.y, 0.65, 8.6);
                G.pos.z = clamp(G.pos.z, -11.5, 13.0);
                if (u === 0 && (G.pos.y <= 0.66 || G.pos.y >= 8.59)) G.alvoY = G.pos.y;
                // cabeça robótica (gimbal) persegue os ângulos alvo com amortecimento fluido
                G.yaw = lerp(G.yaw, G.alvoYaw, damp(dt, 5.2));
                G.pitch = lerp(G.pitch, G.alvoPitch, damp(dt, 5.2));
                const latVel = G.vel.dot(_rt);
                G.roll = lerp(G.roll, clamp(-latVel * 0.0085, -0.045, 0.045), damp(dt, 3.0));
                const flutuacao = Math.sin(S.t * 0.45) * 0.012;
                _alvoPos.set(G.pos.x, G.pos.y + flutuacao, G.pos.z);
                _alvoOlhar.set(
                    _alvoPos.x - Math.sin(G.yaw) * Math.cos(G.pitch) * 4,
                    _alvoPos.y + Math.sin(G.pitch) * 4,
                    _alvoPos.z - Math.cos(G.yaw) * Math.cos(G.pitch) * 4
                );
                kPos = 6.5; kOlhar = 9.0;
            }
            const perto = G.pos.distanceTo(D) < 3.4;
            $('.v3d-prompt').innerHTML = perto ? '<kbd>E</kbd> Assumir a cabine do DJ' : '';
        } else if (C.modo === 'cinema') {
            const cc = C.cine;
            if (!cc.t0) cc.t0 = S.t;
            let shot = CINE[cc.idx % CINE.length];
            let p = (S.t - cc.t0) / shot.dur;
            if (p >= 1) { cc.idx++; cc.t0 = S.t; shot = CINE[cc.idx % CINE.length]; p = 0; camera.position.set(...shot.de); C.olhar.set(...shot.olhar); }
            const e = smooth(clamp(p, 0, 1));
            _alvoPos.set(lerp(shot.de[0], shot.para[0], e), lerp(shot.de[1], shot.para[1], e), lerp(shot.de[2], shot.para[2], e));
            _alvoOlhar.set(...shot.olhar);
            kPos = 30; kOlhar = 30;
        }
        camera.position.lerp(_alvoPos, damp(dt, kPos));
        C.olhar.lerp(_alvoOlhar, damp(dt, kOlhar));
        camera.lookAt(C.olhar);
        if (C.modo === 'grua' && Math.abs(C.grua.roll) > 0.0002) camera.rotation.z += C.grua.roll;
        if (C.modo !== 'grua') $('.v3d-prompt').innerHTML = '';
        if (C.shake > 0.001) {
            C.shake *= Math.exp(-dt * 3);
            camera.rotation.z += (Math.random() - 0.5) * C.shake * 0.02;
            camera.position.y += (Math.random() - 0.5) * C.shake * 0.03;
        }
        if (C.modo === 'grua' && root.dataset.fov !== 'grua') { root.dataset.fov = 'grua'; ajustarFov(); }
        else if (C.modo !== 'grua' && root.dataset.fov !== 'outro') { root.dataset.fov = 'outro'; ajustarFov(); }
    }
    function definirCamera(modo, avisar = true) {
        const C = S.cam;
        if (document.pointerLockElement) document.exitPointerLock();
        C.modo = modo;
        cfg.camera = modo; salvarCfg();
        if (modo === 'grua') {
            const G = C.grua;
            const px = clamp(camera.position.x, -11, 11);
            const py = clamp(Math.max(camera.position.y, 2.8), 1.4, 7.5);
            const pz = clamp(camera.position.z < -2 ? 4.5 : camera.position.z, -8, 11);
            G.pos.set(px, py, pz);
            G.alvoY = py;
            G.vel.set(0, 0, 0);
            G.roll = 0;
            const dir = C.olhar.clone().sub(G.pos).normalize();
            G.yaw = G.alvoYaw = Math.atan2(-dir.x, -dir.z);
            G.pitch = G.alvoPitch = clamp(Math.asin(clamp(dir.y, -0.95, 0.95)), -1.2, 1.2);
            if (ehToque()) toast('Joystick move a grua · arraste para girar a cabeça');
        }
        if (modo === 'cinema') { C.cine.t0 = 0; C.cine.idx = 0; }
        if (modo === 'orbita') { C.orb.dist = 0.9; }
        atualizarCamLabel();
        if (avisar) toast(`Câmera: ${(CAMERAS.find((c) => c.id === modo) || {}).nome}`);
    }
    function ciclarCamera() {
        const i = CAMERAS.findIndex((c) => c.id === S.cam.modo);
        definirCamera(CAMERAS[(i + 1) % CAMERAS.length].id);
    }

    /* ================================================================ */
    /*  INTERAÇÃO (raycast nos controles da vitrola)                     */
    /* ================================================================ */
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    function pegar(clientX, clientY, centro = false) {
        const r = canvas.getBoundingClientRect();
        if (centro) ndc.set(0, 0);
        else ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const vis = interativos.filter((m) => m.visible && !(m.userData.acao === 'vinil' && S.deck.tampa === 2));
        const hits = ray.intersectObjects(vis, false);
        // a tampa fechada bloqueia o disco; aberta, o clique atravessa para os controles
        const h = hits.find((x) => x.object.userData.acao !== 'tampa' || S.deck.tampa === 2) || hits[0];
        if (!h) return null;
        if (centro && h.distance > 3.5) return null;
        return h;
    }
    function definirHover(obj, x, y) {
        if (S.hover === obj) { if (obj) posTip(x, y); return; }
        S.hover = obj;
        const tip = $('.v3d-tip');
        if (obj) { tip.textContent = obj.userData.dica; tip.classList.add('on'); posTip(x, y); canvas.style.cursor = obj.userData.acao === 'vinil' ? 'grab' : 'pointer'; }
        else { tip.classList.remove('on'); canvas.style.cursor = S.cam.modo !== 'cinema' ? 'grab' : ''; }
    }
    function posTip(x, y) { const tip = $('.v3d-tip'); tip.style.transform = `translate(${Math.round(x + 14)}px, ${Math.round(y + 16)}px)`; }
    function acionar(acao) {
        if (acao === 'startstop' || acao === 'vinil') playPause();
        else if (acao === 'rpm33') definirRpm(33);
        else if (acao === 'rpm45') definirRpm(45);
        else if (acao === 'rpm78') definirRpm(78);
        else if (acao === 'quartz') { definirPitch(1); toast('Quartz lock: 0% (1.00x)'); }
        else if (acao === 'cue') cue();
        else if (acao === 'tampa') ciclarTampa();
    }
    const planoDeck = new THREE.Plane();
    const _hit = new V3();
    function anguloNoDisco(clientX, clientY) {
        const r = canvas.getBoundingClientRect();
        ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const centro = deck.disco.getWorldPosition(new V3());
        planoDeck.setFromNormalAndCoplanarPoint(new V3(0, 1, 0), centro);
        if (!ray.ray.intersectPlane(planoDeck, _hit)) return null;
        return Math.atan2(_hit.z - centro.z, _hit.x - centro.x) * 180 / Math.PI;
    }

    function onPointerDown(e) {
        if (e.button === 2) return;
        S.ultimaAtividade = performance.now(); acordarHud();
        canvas.focus({ preventScroll: true });
        const P = S.ponteiro;
        P.down = true; P.movido = 0; P.x0 = e.clientX; P.y0 = e.clientY; P.x = e.clientX; P.y = e.clientY;
        if (S.cam.modo === 'grua' && ehToque()) {
            if (e.clientX < innerWidth * 0.45) { S.joy = { ativo: true, id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 }; posJoy(); }
            else P.arrasto = { tipo: 'olhar', id: e.pointerId };
            try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
            return;
        }
        const h = S.cam.modo === 'cinema' ? null : pegar(e.clientX, e.clientY);
        const acao = h?.object.userData.acao;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        if (acao === 'vinil') {
            const a = anguloNoDisco(e.clientX, e.clientY);
            P.arrasto = { tipo: 'scratch', ultimo: a, total: 0, acum: 0, base: tempoAtual(), tocava: S.deck.girando, ultimoSeek: 0 };
            S.deck.scratch = true; canvas.style.cursor = 'grabbing';
        } else if (acao === 'pitch' || acao === 'knob') {
            P.arrasto = { tipo: acao, y0: e.clientY, p0: S.deck.pitch };
        } else if (acao) {
            P.arrasto = { tipo: 'clique', acao };
        } else {
            P.arrasto = { tipo: 'olhar' };
            canvas.style.cursor = 'grabbing';
        }
    }
    function onPointerMove(e) {
        const P = S.ponteiro;
        const dx = e.clientX - P.x; const dy = e.clientY - P.y;
        P.x = e.clientX; P.y = e.clientY;
        P.nx = (e.clientX / innerWidth) * 2 - 1; P.ny = (e.clientY / innerHeight) * 2 - 1;
        if (Math.abs(dx) + Math.abs(dy) > 2) { S.ultimaAtividade = performance.now(); acordarHud(); }
        if (S.joy.ativo && e.pointerId === S.joy.id) { S.joy.dx = clamp(e.clientX - S.joy.x0, -60, 60); S.joy.dy = clamp(e.clientY - S.joy.y0, -60, 60); posJoy(); return; }
        const A = P.arrasto;
        if (P.down) P.movido += Math.abs(dx) + Math.abs(dy);
        if (S.cam.modo === 'grua' && A && A.tipo === 'olhar') {
            const G = S.cam.grua;
            G.alvoYaw -= dx * 0.0038 * cfg.sens;
            G.alvoPitch = clamp(G.alvoPitch - dy * 0.0032 * cfg.sens, -1.2, 1.2);
            G.manualAte = S.t + 3.5;
            return;
        }
        if (!A) {
            if (S.cam.modo !== 'cinema') { const h = pegar(e.clientX, e.clientY); definirHover(h ? h.object : null, e.clientX, e.clientY); }
            return;
        }
        if (A.tipo === 'scratch') {
            const a = anguloNoDisco(e.clientX, e.clientY);
            if (a === null || A.ultimo === null) { A.ultimo = a; return; }
            let d = a - A.ultimo; if (d > 180) d -= 360; if (d < -180) d += 360;
            A.ultimo = a;
            // no plano do disco o ângulo cresce no sentido horário visto de cima = sentido de rotação do prato
            S.deck.ang += d;
            A.total += Math.abs(d);
            A.acum += (d / 360) * 16;
            const max = S.video.dur > 0 ? S.video.dur - 1 : 1e5;
            const alvo = clamp(A.base + A.acum, 0, max);
            S.video.tempo = alvo; S.video.marca = performance.now();
            if (A.total > 5) {
                if (Math.abs(d) > 1.5) somScratch(d);
                scratchHud(`SCRATCH ${A.acum >= 0 ? '+' : ''}${A.acum.toFixed(1)}s · ${fmtTempo(alvo)}${S.video.dur ? ' / ' + fmtTempo(S.video.dur) : ''}`);
                const now = performance.now();
                if (now - A.ultimoSeek > 120) { A.ultimoSeek = now; cmd('seekTo', [alvo, true]); }
            }
        } else if (A.tipo === 'pitch' || A.tipo === 'knob') {
            definirPitch(A.p0 + (A.y0 - e.clientY) * (A.tipo === 'pitch' ? 0.008 : 0.006));
        } else if (A.tipo === 'olhar') {
            if (S.cam.modo === 'orbita') { S.cam.orb.theta -= dx * 0.008 * cfg.sens; S.cam.orb.phi = clamp(S.cam.orb.phi - dy * 0.006 * cfg.sens, 0.25, 1.45); }
            else if (S.cam.modo === 'cabine') { S.cam.olharX = clamp(S.cam.olharX + dx * 0.0025 * cfg.sens, -1, 1); S.cam.olharY = clamp(S.cam.olharY - dy * 0.0022 * cfg.sens, -0.6, 0.8); }
        }
    }
    function onPointerUp(e) {
        const P = S.ponteiro;
        if (S.joy.ativo && e.pointerId === S.joy.id) { S.joy.ativo = false; S.joy.dx = S.joy.dy = 0; posJoy(); }
        const A = P.arrasto;
        P.down = false; P.arrasto = null;
        if (!A) return;
        if (A.tipo === 'scratch') {
            S.deck.scratch = false;
            if (A.total < 6) playPause();
            else {
                const max = S.video.dur > 0 ? S.video.dur - 1 : 1e5;
                const alvo = clamp(A.base + A.acum, 0, max);
                S.video.tempo = alvo; S.video.marca = performance.now();
                cmd('seekTo', [alvo, true]);
                if (A.tocava) { S.deck.girando = true; cmd('playVideo'); S.deck.vel = S.deck.rpm * 6 * S.deck.pitch * 0.35; }
            }
        } else if (A.tipo === 'clique' && P.movido < 8) acionar(A.acao);
        canvas.style.cursor = '';
    }
    function onWheel(e) {
        e.preventDefault();
        const h = S.cam.modo === 'cabine' || S.cam.modo === 'orbita' ? pegar(e.clientX, e.clientY) : null;
        const acao = h?.object.userData.acao;
        if (acao === 'pitch' || acao === 'knob') { definirPitch(S.deck.pitch + (e.deltaY < 0 ? 0.05 : -0.05)); return; }
        if (acao === 'vinil') { pular(e.deltaY < 0 ? 3 : -3); return; }
        if (S.cam.modo === 'cabine') S.cam.zoom = clamp(S.cam.zoom + e.deltaY * 0.0009, 0, 1);
        else if (S.cam.modo === 'orbita') S.cam.orb.dist = clamp(S.cam.orb.dist * (1 + e.deltaY * 0.001), 0.35, 8);
        else if (S.cam.modo === 'grua') { S.cam.grua.alvoY = clamp(S.cam.grua.alvoY - e.deltaY * 0.004, 0.65, 8.6); S.cam.grua.manualAte = S.t + 3.5; }
    }
    function onMouseMoveLock(e) {
        if (!S.cam.lock) return;
        const G = S.cam.grua;
        G.alvoYaw -= e.movementX * 0.0022 * cfg.sens;
        G.alvoPitch = clamp(G.alvoPitch - e.movementY * 0.0022 * cfg.sens, -1.25, 1.25);
    }
    function onLockChange() {
        const antes = S.cam.lock;
        S.cam.lock = document.pointerLockElement === canvas;
        if (antes && !S.cam.lock) S.cam.lockSaiu = performance.now();
        root.classList.toggle('v3d-locked', S.cam.lock);
        atualizarAjuda();
    }
    function posJoy() {
        const j = $('.v3d-joy');
        j.classList.toggle('on', S.joy.ativo);
        if (S.joy.ativo) { j.style.left = `${S.joy.x0}px`; j.style.top = `${S.joy.y0}px`; j.firstElementChild.style.transform = `translate(${S.joy.dx}px, ${S.joy.dy}px)`; }
    }

    /* ---- Teclado ---- */
    const digitando = (el) => el && (el.matches?.('input[type="text"], input:not([type]), textarea, select') || el.isContentEditable);
    function onKeyDown(e) {
        if (!M || e.ctrlKey || e.metaKey || e.altKey) return;
        const alvo = e.target;
        if (e.key === 'Escape') {
            e.preventDefault(); e.stopPropagation();
            if (digitando(alvo)) { alvo.blur(); return; }
            if (performance.now() - S.cam.lockSaiu < 400) return; // o Esc só soltou o mouse
            if (!$('.v3d-panel').hidden) { alternarPainel(false); return; }
            fechar();
            return;
        }
        if (digitando(alvo)) return;
        e.stopPropagation();
        S.ultimaAtividade = performance.now();
        const c = e.code;
        const repetir = e.repeat;
        S.teclas.add(c);
        if (/^(Arrow|Key[WASDRZ]$|Space)/.test(c)) e.preventDefault();
        if (repetir && !/^(Arrow|Key[WASDRZ]|Shift|BracketLeft|BracketRight)/.test(c)) return;
        if (/^Digit\d$/.test(c)) { const n = Number(c.slice(5)); definirCena(n === 0 ? 9 : n - 1); return; }
        if (c === 'Minus' || c === 'NumpadSubtract' || e.key === '-') { e.preventDefault(); definirCena(CENAS.length - 1); return; }
        switch (c) {
            case 'Space': playPause(); break;
            case 'KeyQ': {
                const ordem = ['auto', ...PALETAS.map((_, i) => String(i))];
                cfg.paleta = ordem[(ordem.indexOf(String(cfg.paleta)) + 1) % ordem.length];
                definirCoresPaleta(); salvarCfg(); sincronizarPainel();
                toast(`Paleta: ${cfg.paleta === 'auto' ? 'Auto (capa)' : PALETAS[Number(cfg.paleta)].nome}`); break;
            }
            case 'KeyO':
                cfg.spotsBpm = !cfg.spotsBpm; salvarCfg(); sincronizarPainel();
                toast(cfg.spotsBpm ? `Holofotes automáticos no BPM (${S.bpm} BPM)` : 'Holofotes em movimento contínuo (sem pulso BPM)'); break;
            case 'KeyP':
                S.piscaFundo = 1; break;
            case 'KeyB': S.blackout = !S.blackout; toast(S.blackout ? 'Blackout total' : 'Luzes de volta'); break;
            case 'KeyX': S.flashManual = 1; break;
            case 'KeyC': drop(); break;
            case 'KeyY': tap(); break;
            case 'KeyG':
                cfg.direcao = !cfg.direcao; salvarCfg(); sincronizarPainel(); S.dir.secAtual = null;
                if (!cfg.direcao) { S.paletaDirecao = null; definirCoresPaleta(); }
                renderRoteiro();
                toast(cfg.direcao ? (S.roteiro ? 'Diretor de luz: seguindo a letra' : 'Diretor de luz ligado (aguardando letra sincronizada)') : 'Diretor de luz desligado: controle manual'); break;
            case 'KeyT': ciclarTampa(); break;
            case 'KeyU':
                cfg.gruaAuto = !cfg.gruaAuto; salvarCfg(); sincronizarPainel();
                if (cfg.gruaAuto && S.cam.modo !== 'grua') definirCamera('grua', false);
                else atualizarCamLabel();
                S.cam.grua.manualAte = 0;
                toast(cfg.gruaAuto ? `Grua automática ligada (seguindo ${CENAS[S.cena].nome})` : 'Grua em controle manual'); break;
            case 'KeyV': ciclarCamera(); break;
            case 'KeyM': case 'Tab': e.preventDefault(); alternarPainel(); break;
            case 'KeyH': alternarHud(); break;
            case 'KeyF': alternarTelaCheia(); break;
            case 'KeyL': cfg.letra = cfg.letra === 'auto' ? 'manual' : cfg.letra === 'manual' ? 'off' : 'auto'; salvarCfg(); renderLetra(true); sincronizarPainel(); toast(`Letra: ${{ auto: 'automática', manual: 'manual (J/K)', off: 'oculta' }[cfg.letra]}`); break;
            case 'KeyJ': case 'KeyK':
                if (cfg.letra !== 'manual') { cfg.letra = 'manual'; salvarCfg(); }
                renderLetra(true, S.letra.idx + (c === 'KeyK' ? 1 : -1)); break;
            case 'KeyE':
                if (S.cam.modo === 'grua' && S.cam.grua.pos.distanceTo(DECK_POS) < 3.4) { definirCamera('cabine'); }
                break;
            case 'Comma': pular(-10); break;
            case 'Period': pular(10); break;
            case 'BracketLeft': definirPitch(S.deck.pitch - 0.05); break;
            case 'BracketRight': definirPitch(S.deck.pitch + 0.05); break;
            case 'Slash': e.preventDefault(); $('.v3d-search input').focus(); break;
            default: break;
        }
    }
    function onKeyUp(e) { S.teclas.delete(e.code); }
    function onBlur() { S.teclas.clear(); }

    /* ---- HUD ---- */
    function acordarHud() { if (S.hudOculto === 'auto') { S.hudOculto = false; root.classList.remove('v3d-hud-off'); } }
    function alternarHud() { S.hudOculto = S.hudOculto ? false : true; root.classList.toggle('v3d-hud-off', Boolean(S.hudOculto)); toast(S.hudOculto ? 'HUD oculto (H mostra)' : 'HUD visível'); }
    function alternarTelaCheia() {
        if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
    }
    function alternarPainel(forcar) {
        const p = $('.v3d-panel');
        const abrir = typeof forcar === 'boolean' ? forcar : p.hidden;
        p.hidden = !abrir;
        if (abrir) { if (document.pointerLockElement) document.exitPointerLock(); sincronizarPainel(); }
    }
    function sincronizarPainel() {
        $$('[data-c]').forEach((el) => {
            const k = el.dataset.c;
            if (el.type === 'checkbox') el.checked = Boolean(cfg[k]);
            else el.value = cfg[k];
        });
        $$('[data-o]').forEach((o) => { o.textContent = `${Number(cfg[o.dataset.o]).toFixed(2)}x`; });
        root.style.setProperty('--v3d-letra-escala', String(clamp(Number(cfg.letraTamanho) || 1, 0.5, 1.5)));
        $$('[data-paleta]').forEach((b) => b.classList.toggle('ativo', String(b.dataset.paleta) === String(cfg.paleta)));
        $$('[data-a="spotsBpm"]').forEach((b) => b.classList.toggle('ativo', Boolean(cfg.spotsBpm)));
    }

    function onClickHud(e) {
        const b = e.target.closest('button');
        if (!b || !root.contains(b)) return;
        b.blur();
        if (b.dataset.cena !== undefined) { definirCena(Number(b.dataset.cena)); return; }
        if (b.dataset.paleta !== undefined) { cfg.paleta = b.dataset.paleta; definirCoresPaleta(); salvarCfg(); return; }
        const a = b.dataset.a;
        if (a === 'camera') ciclarCamera();
        else if (a === 'tampa') ciclarTampa();
        else if (a === 'spotsBpm') { cfg.spotsBpm = !cfg.spotsBpm; salvarCfg(); sincronizarPainel(); toast(cfg.spotsBpm ? `Holofotes automáticos no BPM (${S.bpm} BPM)` : 'Holofotes em movimento contínuo (sem pulso BPM)'); }
        else if (a === 'mesa') alternarPainel();
        else if (a === 'full') alternarTelaCheia();
        else if (a === 'sair') fechar();
        else if (a === 'play') playPause();
        else if (a === 'rew') pular(-10);
        else if (a === 'fwd') pular(10);
        else if (a === 'tap') tap();
        else if (a === 'drop') drop();
        else if (a === 'mic') ligarAudio('mic');
        else if (a === 'pc') ligarAudio('pc');
    }
    function onInputPainel(e) {
        const el = e.target;
        const k = el.dataset.c;
        if (!k) return;
        cfg[k] = el.type === 'checkbox' ? el.checked : (el.type === 'range' ? Number(el.value) : el.value);
        if (k === 'corCustom') { cfg.paleta = 'custom'; definirCoresPaleta(); }
        if (k === 'letra') renderLetra(true);
        if (k === 'direcao') { S.dir.secAtual = null; if (!cfg.direcao) { S.paletaDirecao = null; definirCoresPaleta(); } renderRoteiro(); }
        if (k === 'gruaAuto') { S.cam.grua.manualAte = 0; if (cfg.gruaAuto && S.cam.modo !== 'grua') definirCamera('grua', false); else atualizarCamLabel(); }
        if (k === 'qualidade') toast('A qualidade nova vale ao reabrir a vitrola');
        sincronizarPainel();
        salvarCfg();
    }
    function onSubmitBusca(e) {
        e.preventDefault();
        const inp = $('.v3d-search input');
        const val = inp.value.trim();
        if (!val) return;
        const vid = JL().extrairYoutubeId ? JL().extrairYoutubeId(val) : '';
        tocar({ vid, query: vid ? '' : val, titulo: vid ? 'YouTube' : val, artista: '' });
        try { JL().registrarAprendizado && JL().registrarAprendizado('Vitrola 3D', val, ''); } catch (err) {}
        inp.value = ''; inp.blur();
    }

    /* ================================================================ */
    /*  LOOP                                                             */
    /* ================================================================ */
    function redimensionar() {
        const w = root.clientWidth || innerWidth; const h = root.clientHeight || innerHeight;
        renderer.setSize(w, h, false);
        cssRenderer.setSize(w, h);
        camera.aspect = w / h;
        ajustarFov();
    }
    let raf = 0;
    function quadro(now) {
        raf = requestAnimationFrame(quadro);
        const dt = Math.min(0.05, (now - S.ultimo) / 1000 || 0.016);
        S.ultimo = now; S.t += dt;
        // auto-qualidade: se ficar abaixo de ~40fps, reduz a resolução
        S.fpsAcum += dt; S.fpsN++;
        if (S.fpsAcum > 2) {
            S.fps = S.fpsN / S.fpsAcum; S.fpsAcum = 0; S.fpsN = 0;
            if (cfg.qualidade === 'auto' && S.fps < 40 && renderer.getPixelRatio() > 0.75) { renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() - 0.25)); redimensionar(); }
        }
        // HUD some sozinho no modo pista travado / cinema
        if (!S.hudOculto && (S.cam.modo === 'cinema' || S.cam.lock) && now - S.ultimaAtividade > 4000 && el.painel.hidden) { S.hudOculto = 'auto'; root.classList.add('v3d-hud-off'); }
        atualizarDeck(dt);
        atualizarDirecao(dt);
        analisarClipe(now);
        atualizarLuzes(dt);
        atualizarParticulas(dt);
        atualizarCamera(dt);
        if (cfg.letra !== 'off') renderLetra(false);
        // progresso
        const ta = tempoAtual();
        if (S.video.dur > 0) {
            const txt = `${fmtTempo(ta)} / ${fmtTempo(S.video.dur)}`;
            if (txt !== ultimoTempoTxt) { ultimoTempoTxt = txt; el.tempo.textContent = txt; el.prog.style.width = `${(clamp(ta / S.video.dur, 0, 1) * 100).toFixed(2)}%`; }
        }
        renderer.render(scene, camera);
        cssRenderer.render(cssScene, camera);
    }

    /* ================================================================ */
    /*  ABRIR / FECHAR                                                   */
    /* ================================================================ */
    const ouvintes = [];
    const on = (alvo, ev, fn, opt) => { alvo.addEventListener(ev, fn, opt); ouvintes.push([alvo, ev, fn, opt]); };
    on(canvas, 'pointerdown', onPointerDown);
    on(window, 'pointermove', onPointerMove, { passive: true });
    on(window, 'pointerup', onPointerUp);
    on(window, 'pointercancel', onPointerUp);
    on(canvas, 'wheel', onWheel, { passive: false });
    on(canvas, 'contextmenu', (e) => e.preventDefault());
    on(document, 'mousemove', onMouseMoveLock);
    on(document, 'pointerlockchange', onLockChange);
    on(window, 'keydown', onKeyDown, true);
    on(window, 'keyup', onKeyUp, true);
    on(window, 'blur', onBlur);
    on(window, 'resize', redimensionar);
    on(window, 'message', aoMensagemYT);
    on(root, 'click', onClickHud);
    on(root, 'input', onInputPainel);
    on(root, 'change', onInputPainel);
    on($('.v3d-search'), 'submit', onSubmitBusca);
    on(document, 'fullscreenchange', () => setTimeout(redimensionar, 60));

    let fechado = false;
    function fechar() {
        if (fechado) return;
        fechado = true;
        const estadoFinal = { vid: S.video.vid, tempo: tempoAtual(), titulo: S.video.titulo, artista: S.video.artista, tocando: S.deck.girando && !S.deck.cueUp && Boolean(S.video.vid) };
        cancelAnimationFrame(raf);
        ouvintes.forEach(([a, ev, fn, opt]) => a.removeEventListener(ev, fn, opt));
        if (document.pointerLockElement) document.exitPointerLock();
        if (document.fullscreenElement === root) document.exitFullscreen?.().catch(() => {});
        pararAudio();
        if (scratchCtx) try { scratchCtx.close(); } catch (e) {}
        videoBox.innerHTML = '';
        root.classList.add('saindo');
        setTimeout(() => {
            root.remove();
            descartaveis.forEach((d) => { try { d.dispose(); } catch (e) {} });
            if (texCapaAtual) texCapaAtual.dispose();
            envTex.dispose(); pmrem.dispose();
            renderer.dispose();
            renderer.forceContextLoss?.();
        }, 450);
        document.body.classList.remove('modo-vitrola-3d');
        M = null;
        try { window.dispatchEvent(new CustomEvent('jamlife:vitrola-fechada', { detail: estadoFinal })); } catch (e) {}
        return estadoFinal;
    }

    // início
    document.body.classList.add('modo-vitrola-3d');
    definirCoresPaleta();
    atualizarHotbar(); atualizarCamLabel(); atualizarTampaLabel(); atualizarDeckBar(); sincronizarPainel();
    S.deck.tampaAng = [-1.36, -0.7, 0][S.deck.tampa];
    redimensionar();
    // posiciona a câmera já no lugar certo (sem voo inicial pelo clube)
    S.cam.olhar.set(0, 3, -10);
    camera.position.set(0, 4.5, 6);
    setLoad(1, 'Luzes acesas!');
    raf = requestAnimationFrame(quadro);
    setTimeout(() => root.classList.add('pronto'), 250);
    setTimeout(() => { if (!fechado) toast('1–0 trocam as cenas · V troca a câmera · M abre a mesa de luz'); }, 1400);
    tocar(faixaInicial || {});

    return {
        tocar, fechar,
        get aberta() { return !fechado; },
        _debug: { S, scene, camera, deck, heads, definirCena, definirCamera, drop, renderer, iniciarLeituraClipe, construirRoteiro }
    };
}

const Vitrola3D = {
    abrir(faixa) {
        if (M) { if (faixa) M.tocar(faixa); return M; }
        M = criar(faixa);
        return M;
    },
    tocar(faixa) { if (M) M.tocar(faixa); },
    fechar() { return M ? M.fechar() : null; },
    get aberta() { return Boolean(M); },
    get _m() { return M; }
};
window.JamVitrola3D = Vitrola3D;
export default Vitrola3D;
