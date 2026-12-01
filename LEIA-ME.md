# JamLife — Guia de Execução Local, PWA e APK

## 1. Rodar no Localserver (com PWA e Notificações)
No terminal, dentro desta pasta, execute:
```bash
python3 iniciar-servidor.py
```
Depois abra `http://localhost:8080` no Chrome, Edge ou navegador Android para instalar o **JamLife** como PWA e ativar as notificações de lembretes.

## 2. Transformar em APK instalável (Android)
1. Hospede esta pasta em HTTPS (GitHub Pages, Netlify, Cloudflare Pages ou Vercel).
2. Acesse **https://www.pwabuilder.com/**, cole a URL publicada e gere o pacote Android (`.apk`), ou use `@bubblewrap/cli`.

## 3. Correções desta versão (v7)
- **Busca anti-cover:** o iTunes confirma o artista, a faixa e a duração originais; várias instâncias Piped/Invidious são consultadas em paralelo (com descoberta automática de instâncias vivas). Covers, releituras, karaokê, remixes, acústicos, tutoriais e Shorts são punidos, mas palavras que fazem parte do nome real da música (ex.: "While My **Guitar** Gently Weeps", "**Piano** Man") não contam. Sem resultado confiável, aparece "Buscar no YouTube" em vez de tocar um cover.
- **Erros do YouTube:** vídeo bloqueado pela gravadora (101/150), removido (100) ou erro 153 agora troca sozinho para outra versão oficial; se não houver, mostra um cartão com link direto em vez da tela preta.
- **Velocidade real:** knob, pitch, Quartz Lock e 33/45/78 RPM (proporção real 45/33⅓ = 1,35x) enviam o valor exato ao YouTube e ao áudio local, e ele é reaplicado a cada vídeo novo. A alavanca **CUE** levanta a agulha (o som para e o prato continua girando) e, ao abaixar, volta a tocar.
- **Tampa 3D:** Aberta (em pé) → Inclinada (para trás) → **Fechada** dobrada de verdade sobre o prato, como acrílico fumê com alça frontal. Um único espaço 3D, sem perspectiva dupla.
- **Lasers:** sem "pulo" nas bordas (fade de entrada e saída no pan infinito), mirando a mesma altura dos holofotes ao subir e descer; física por tempo real (igual em 60/120/144 Hz) e shader em alta precisão.
- **Outros:** listeners da letra que duplicavam a cada clique, vazamento de AudioContext do microfone, HUD da vitrola cortado no celular, zoom que cortava a tampa no modo só-teclado e compressão de brilho dos modos rápidos.

> Use sempre pelo servidor local (`python3 iniciar-servidor.py`) ou por HTTPS: aberto direto como arquivo (file://) o YouTube recusa o player embutido (Erro 153) e o site mostra o botão "Abrir no YouTube".
