/* ==========================================================================
   JamLife · Sincronização em Nuvem (Firebase Auth + Firestore)
   Permite logar com o Google e sincronizar automaticamente os dados entre
   celular e computador (mesmo no GitHub Pages e no APK).
   ========================================================================== */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    onAuthStateChanged,
    signOut
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    onSnapshot
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyCAUy-VI5XZnv5tnX-QB3TySLvmmahbNbk',
    authDomain: 'jamlife-3dd32.firebaseapp.com',
    projectId: 'jamlife-3dd32',
    storageBucket: 'jamlife-3dd32.firebasestorage.app',
    messagingSenderId: '935791245101',
    appId: '1:935791245101:android:55cd8426d962a5a6ee85a4'
};

const TS_KEY = 'jamlife_sync_ts';
const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

let usuarioAtual = null;
let unsubSnap = null;
let uploadTimer = null;
let aplicandoNuvem = false;
let ultimoTsEnviado = 0;

const B = () => window.JamLifeBridge || {};
const avisar = (msg, tipo = '') => {
    try { B().toast && B().toast(msg, tipo); } catch (e) {}
};
const lerTsLocal = () => Number(localStorage.getItem(TS_KEY) || 0);
const salvarTsLocal = (ts) => {
    try { localStorage.setItem(TS_KEY, String(ts)); } catch (e) {}
};

function atualizarBotoesGoogle(user) {
    const logado = Boolean(user);
    const primeiroNome = user?.displayName ? user.displayName.split(' ')[0] : 'Google';
    const foto = user?.photoURL || '';

    const btnTop = document.getElementById('btn-google-topbar');
    if (btnTop) {
        if (logado) {
            btnTop.innerHTML = `${foto ? `<img src="${foto}" alt="" style="width:16px;height:16px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:5px;">` : ''}<span>${primeiroNome} · Nuvem ✓</span>`;
            btnTop.title = `Logado como ${user.email || primeiroNome}. Clique para sair ou forçar sincronização.`;
            btnTop.classList.add('ativo');
        } else {
            btnTop.textContent = 'Entrar com Google';
            btnTop.title = 'Logar com Google para sincronizar celular e PC';
            btnTop.classList.remove('ativo');
        }
    }

    const btnMenu = document.getElementById('btn-google-menu');
    if (btnMenu) {
        btnMenu.innerHTML = logado
            ? `<span>Conta Google: ${primeiroNome} (Sair)</span>`
            : `<span>Entrar com Google (Sincronizar)</span>`;
    }

    const btnLand = document.getElementById('btn-google-landing');
    if (btnLand) {
        btnLand.textContent = logado ? `Continuar como ${primeiroNome}` : 'Entrar com Google';
    }

    const btnLogin = document.getElementById('btn-google-login');
    if (btnLogin) {
        btnLogin.textContent = logado ? `Google (${primeiroNome})` : 'Entrar com Google';
    }
}

async function enviarParaNuvem(estadoObj, silencioso = true) {
    if (!usuarioAtual || aplicandoNuvem || !estadoObj) return;
    const ts = Date.now();
    ultimoTsEnviado = ts;
    salvarTsLocal(ts);
    try {
        const ref = doc(db, 'jamlife_users', usuarioAtual.uid);
        await setDoc(ref, {
            estadoJson: JSON.stringify(estadoObj),
            updatedAt: ts,
            email: usuarioAtual.email || '',
            nome: usuarioAtual.displayName || ''
        }, { merge: true });
        if (!silencioso) avisar('Dados sincronizados na nuvem Google!');
    } catch (err) {
        console.warn('[JamLife Cloud] Erro ao salvar no Firestore:', err);
        if (err?.code === 'permission-denied') {
            avisar('Ative o Firestore e as Regras de segurança no Firebase Console.', 'aviso');
        }
    }
}

function agendarUpload(estadoObj) {
    if (!usuarioAtual || aplicandoNuvem) return;
    clearTimeout(uploadTimer);
    uploadTimer = setTimeout(() => enviarParaNuvem(estadoObj, true), 700);
}

function iniciarEscutaNuvem(user) {
    if (unsubSnap) { unsubSnap(); unsubSnap = null; }
    const ref = doc(db, 'jamlife_users', user.uid);

    // Primeira carga + sincronização inicial
    getDoc(ref).then((snap) => {
        const localTs = lerTsLocal();
        const estadoLocal = B().lerEstado ? B().lerEstado() : null;
        if (snap.exists()) {
            const dados = snap.data();
            const cloudTs = Number(dados.updatedAt || 0);
            if (dados.estadoJson && (cloudTs > localTs || localTs === 0)) {
                aplicandoNuvem = true;
                try {
                    const parsed = JSON.parse(dados.estadoJson);
                    salvarTsLocal(cloudTs || Date.now());
                    B().aplicarEstadoNuvem && B().aplicarEstadoNuvem(parsed);
                    avisar('Dados carregados da sua conta Google!');
                } finally {
                    aplicandoNuvem = false;
                }
            } else if (estadoLocal) {
                enviarParaNuvem(estadoLocal, true);
            }
        } else if (estadoLocal) {
            enviarParaNuvem(estadoLocal, false);
        }
    }).catch((err) => {
        console.warn('[JamLife Cloud] Erro ao ler Firestore:', err);
        if (err?.code === 'permission-denied') {
            avisar('Permissão negada no Firestore: publique as regras do banco no Firebase.', 'aviso');
        }
    });

    // Escuta em tempo real para atualizações de outro aparelho
    unsubSnap = onSnapshot(ref, (snap) => {
        if (!snap.exists()) return;
        const dados = snap.data();
        const cloudTs = Number(dados.updatedAt || 0);
        if (!dados.estadoJson || !cloudTs || cloudTs === ultimoTsEnviado || cloudTs <= lerTsLocal()) return;
        aplicandoNuvem = true;
        try {
            const parsed = JSON.parse(dados.estadoJson);
            salvarTsLocal(cloudTs);
            B().aplicarEstadoNuvem && B().aplicarEstadoNuvem(parsed);
            avisar('Sincronizado com outro dispositivo ✓');
        } catch (e) {
            console.warn('[JamLife Cloud] JSON inválido:', e);
        } finally {
            aplicandoNuvem = false;
        }
    }, (err) => {
        console.warn('[JamLife Cloud] Snapshot error:', err);
    });
}

async function entrarComGoogle(entrarNoApp = false) {
    if (usuarioAtual && entrarNoApp) {
        B().entrarAposGoogle && B().entrarAposGoogle();
        return;
    }
    try {
        await signInWithPopup(auth, provider);
        if (entrarNoApp) B().entrarAposGoogle && B().entrarAposGoogle();
    } catch (err) {
        const code = err?.code || '';
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
            try {
                sessionStorage.setItem('jamlife_google_redirect', entrarNoApp ? '1' : '0');
                await signInWithRedirect(auth, provider);
            } catch (e2) {
                avisar('Não foi possível abrir o login Google.', 'aviso');
            }
        } else if (code === 'auth/unauthorized-domain') {
            avisar('Adicione este domínio em Authentication → Domínios autorizados no Firebase.', 'aviso');
        } else if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
            avisar(`Erro no login Google: ${code || err.message}`, 'aviso');
        }
    }
}

async function sairDoGoogle() {
    if (!usuarioAtual) return;
    if (unsubSnap) { unsubSnap(); unsubSnap = null; }
    await signOut(auth);
    avisar('Conta Google desconectada (seus dados locais continuam salvos).');
}

function aoClicarBotaoGoogle(entrarNoApp = false) {
    if (!usuarioAtual) {
        entrarComGoogle(entrarNoApp);
        return;
    }
    if (entrarNoApp) {
        B().entrarAposGoogle && B().entrarAposGoogle();
        return;
    }
    const querSair = confirm(`Conectado como ${usuarioAtual.email || usuarioAtual.displayName}.\n\nOK = Sair da conta Google\nCancelar = Sincronizar agora`);
    if (querSair) sairDoGoogle();
    else {
        const est = B().lerEstado ? B().lerEstado() : null;
        if (est) enviarParaNuvem(est, false);
    }
}

// Retorno de login via redirect (mobile / PWA)
getRedirectResult(auth).then((res) => {
    if (res?.user && sessionStorage.getItem('jamlife_google_redirect') === '1') {
        sessionStorage.removeItem('jamlife_google_redirect');
        B().entrarAposGoogle && B().entrarAposGoogle();
    }
}).catch(() => {});

onAuthStateChanged(auth, (user) => {
    usuarioAtual = user || null;
    atualizarBotoesGoogle(usuarioAtual);
    if (usuarioAtual) iniciarEscutaNuvem(usuarioAtual);
    else if (unsubSnap) { unsubSnap(); unsubSnap = null; }
});

// Liga os botões do DOM
['btn-google-landing', 'btn-google-login'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => aoClicarBotaoGoogle(true));
});
['btn-google-topbar', 'btn-google-menu'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => aoClicarBotaoGoogle(false));
});

window.JamLifeCloud = {
    agendarUpload,
    entrarComGoogle,
    sairDoGoogle,
    estaLogado: () => Boolean(usuarioAtual)
};
