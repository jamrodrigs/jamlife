/* ==========================================================================
   JamLife — Lógica Vanilla ES6+ (Sem frameworks, 100% client-side + PWA)
   ========================================================================== */

(() => {
    'use strict';

    /* ---------- BIBLIOTECA DE ÍCONES SVG (SUBSTITUINDO EMOJIS) ---------- */
    const ICO = {
        board: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v11"/></svg>',
        news: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Z"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/></svg>',
        tag: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><circle cx="7" cy="7" r="1"/></svg>',
        compass: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
        mail: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
        music: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
        sheet: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>',
        star: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
        piano: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 5v8M10 5v8M14 5v8M18 5v8M8 13v6M12 13v6M16 13v6"/></svg>',
        gear: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        palette: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="8" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="16" cy="10" r="1" fill="currentColor"/></svg>',
        bell: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
        spark: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
        play: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
        globe: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        check: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
        cal: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
        clock: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        mic: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>',
        book: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>'
    };

    /* GIFs reais da internet (Giphy / Tenor / MJ Beats) com fallback local automático */
    const GIF_WEB = {
        mj: 'https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyOWUwMjVmdjI5aTJzbjVqN2hsODkzOG5vbjBxZnlweTZyM2owNTk2diZlcD12MV9naWZzX3NlYXJjaCZjdD1n/fxpPSvdGnxfR6/200w.gif',
        phil: 'https://media.tenor.com/hWCZEZkLJiEAAAAM/phil-collins-genesis.gif',
        mjBeats: 'https://mjbeats.com.br/wp-content/uploads/2026/11/mjbeats.com_.br-Jaafar-Jackson-Human-Nature-MICHAEL-1.gif'
    };

    /* Moods do Dia -> Frase em Inglês + Tradução + Música do Dia (rotação diária automática) */
    const MOODS_DIA = {
        foco: {
            nome: 'Foco',
            frases: [
                { en: '“Leave space in the arrangement for the music to breathe.” — Quincy Jones', pt: '“Deixe espaço no arranjo para a música respirar.” — Quincy Jones' },
                { en: '“Study the greats and become greater.” — Michael Jackson', pt: '“Estude os grandes e torne-se ainda maior.” — Michael Jackson' },
                { en: '“Simplicity is the hardest thing to master in the studio.” — Studio Note', pt: '“A simplicidade é a coisa mais difícil de dominar no estúdio.”' },
                { en: '“Good groove is discipline disguised as ease.” — Studio Note', pt: '“Um bom groove é disciplina disfarçada de leveza.”' },
                { en: '“Listen closely before you play the first note.” — Miles Davis', pt: '“Ouça com atenção antes de tocar a primeira nota.” — Miles Davis' }
            ],
            musicas: [
                { titulo: 'Human Nature', artista: 'Michael Jackson', vid: 'Qzr0FvjOc3A', detalhe: 'Thriller (1982) · Sintetizadores de Steve Porcaro.' },
                { titulo: 'Another Day in Paradise', artista: 'Phil Collins', vid: 'qkDVozHVeM8', detalhe: '...But Seriously (1989) · Produção limpa de estúdio.' },
                { titulo: "I Can't Help It", artista: 'Michael Jackson', vid: '', detalhe: 'Off the Wall (1979) · Composição de Stevie Wonder com groove suave.' },
                { titulo: 'Africa', artista: 'Toto', vid: 'oh1SOD7E6mY', detalhe: 'Toto IV (1982) · Camadas de CS-80, kalimba e percussão precisa.' },
                { titulo: 'Give Me the Night', artista: 'George Benson', vid: '', detalhe: 'Produção de Quincy Jones (1980) · Clareza rítmica impecável.' },
                { titulo: 'Smooth Operator', artista: 'Sade', vid: '', detalhe: 'Diamond Life (1984) · Elegância minimalista para manter o fluxo.' },
                { titulo: 'I.G.Y.', artista: 'Donald Fagen', vid: '', detalhe: 'The Nightfly (1982) · Referência absoluta de mixagem e precisão.' },
                { titulo: 'Liberian Girl', artista: 'Michael Jackson', vid: '', detalhe: 'Bad (1987) · Atmosfera envolvente e sintetizadores aveludados.' },
                { titulo: 'One More Night', artista: 'Phil Collins', vid: '', detalhe: 'No Jacket Required (1985) · Balada de estúdio com sax marcante.' },
                { titulo: "Breezin'", artista: 'George Benson', vid: '', detalhe: 'Clássico instrumental de 1976 perfeito para concentração.' },
                { titulo: 'Aja', artista: 'Steely Dan', vid: '', detalhe: '1977 · Arranjo cirúrgico e dinâmica de estúdio lendária.' },
                { titulo: 'Stranger in Moscow', artista: 'Michael Jackson', vid: '', detalhe: 'HIStory (1995) · Beatbox minimalista e clima introspectivo.' },
                { titulo: "I Won't Hold You Back", artista: 'Toto', vid: '', detalhe: 'Toto IV (1982) · Piano cristalino e arranjo de cordas.' },
                { titulo: 'Sailing', artista: 'Christopher Cross', vid: '', detalhe: '1979 · Suavidade melódica e harmonia relaxante.' }
            ]
        },
        energia: {
            nome: 'Energia / Palco',
            frases: [
                { en: '“The greatest education in the world is watching the masters at work.” — Michael Jackson', pt: '“A maior educação do mundo é observar os mestres trabalhando.” — Michael Jackson' },
                { en: '“If you don’t go all the way, why go at all?” — Joe Namath / Palco', pt: '“Se não for para ir até o fim, por que começar?”' },
                { en: '“When the lights hit the stage, give them everything.” — Live Note', pt: '“Quando as luzes batem no palco, entregue tudo.”' },
                { en: '“Rhythm is something you either have or don’t, and when you have it, you own the room.” — Elvis / Live', pt: '“Ritmo é energia pura: quando entra no tempo, domina o espaço.”' },
                { en: '“Play every show like it’s Wembley.” — Stage Note', pt: '“Toque cada show como se estivesse em Wembley.”' }
            ],
            musicas: [
                { titulo: "Wanna Be Startin' Somethin' (Live)", artista: 'Michael Jackson', vid: 'bZ_FznnO2Io', detalhe: 'Bad World Tour · Abertura de estádio.' },
                { titulo: 'In the Air Tonight (Live Montreux ’04)', artista: 'Phil Collins', vid: 'KTBMmAd7CjY', detalhe: 'Montreux Jazz Festival · Virada histórica.' },
                { titulo: 'Billie Jean', artista: 'Michael Jackson', vid: '8GGcG--rAlA', detalhe: 'Thriller (1982) · A linha de baixo mais icônica do pop.' },
                { titulo: 'Sussudio', artista: 'Phil Collins', vid: '', detalhe: 'No Jacket Required (1985) · Metais explosivos e groove acelerado.' },
                { titulo: 'September', artista: 'Earth, Wind & Fire', vid: '', detalhe: '1978 · Energia instantânea de pista e metais impecáveis.' },
                { titulo: 'I Wanna Dance with Somebody', artista: 'Whitney Houston', vid: 'G_ghBq6JQ-I', detalhe: '1987 · Explosão pop dos anos 80 com vocais gigantes.' },
                { titulo: 'Rosanna', artista: 'Toto', vid: 'SGtVZgCYVgk', detalhe: 'Toto IV (1982) · O lendário Rosanna Shuffle de Jeff Porcaro.' },
                { titulo: "Don't Stop 'Til You Get Enough", artista: 'Michael Jackson', vid: '', detalhe: 'Off the Wall (1979) · Disco-funk com cordas e percussão vibrantes.' },
                { titulo: 'Easy Lover', artista: 'Philip Bailey & Phil Collins', vid: '', detalhe: '1984 · Dueto elétrico com bateria e sintetizadores cortantes.' },
                { titulo: 'Beat It', artista: 'Michael Jackson', vid: '', detalhe: 'Thriller (1982) · Riff incendiário e solo de Eddie Van Halen.' },
                { titulo: 'Radio Ga Ga', artista: 'Queen', vid: '', detalhe: 'The Works (1984) · Hino de estádio feito para ecoar alto.' },
                { titulo: "Let's Go Crazy", artista: 'Prince', vid: '', detalhe: 'Purple Rain (1984) · Abertura eletrizante de show.' },
                { titulo: 'Boogie Wonderland', artista: 'Earth, Wind & Fire', vid: '', detalhe: '1979 · Groove contagiante e arranjo de banda grande.' },
                { titulo: 'Jam', artista: 'Michael Jackson', vid: '', detalhe: 'Dangerous (1991) · New Jack Swing com impacto de arena.' }
            ]
        },
        nostalgico: {
            nome: 'Nostálgico',
            frases: [
                { en: '“People living without rights, without their dignity.” — Phil Collins', pt: '“Pessoas vivendo sem direitos, sem sua dignidade.” — Phil Collins (Colours, 1990)' },
                { en: '“Music has been my outlet, my gift to all of the lovers in this world.” — Michael Jackson', pt: '“A música tem sido minha válvula de escape, meu presente para o mundo.” — Michael Jackson' },
                { en: '“A great song is a time machine you can step into anytime.” — Archive Note', pt: '“Uma grande música é uma máquina do tempo disponível a qualquer hora.”' },
                { en: '“Memories fade, melodies stay forever.” — Vinyl Note', pt: '“Memórias se apagam, melodias ficam para sempre.”' },
                { en: '“Every era has a sound that still echoes in our heads.” — FM Group', pt: '“Cada era tem um som que continua ecoando na nossa memória.”' }
            ],
            musicas: [
                { titulo: 'Colours (Live in Berlin 1990)', artista: 'Phil Collins', vid: 'Zd4iAZvCHzE', detalhe: 'Waldbühne, 15/07/1990 · Performance ao vivo.' },
                { titulo: 'Silly Love Songs (Live 1976)', artista: 'Paul McCartney & Wings', vid: 'w1-LNZi4ZGE', detalhe: 'Rockshow 1976 · Linha de baixo lendária.' },
                { titulo: 'Rock with You', artista: 'Michael Jackson', vid: '', detalhe: 'Off the Wall (1979) · Clássico atemporal de Rod Temperton.' },
                { titulo: 'Everybody Wants to Rule the World', artista: 'Tears for Fears', vid: '', detalhe: 'Songs from the Big Chair (1985) · Retrato sonoro dos anos 80.' },
                { titulo: 'Remember the Time', artista: 'Michael Jackson', vid: '', detalhe: 'Dangerous (1991) · Nostalgia pura dos anos 90.' },
                { titulo: 'Against All Odds (Take a Look at Me Now)', artista: 'Phil Collins', vid: '', detalhe: '1984 · Piano emocional e interpretação inesquecível.' },
                { titulo: 'Careless Whisper', artista: 'George Michael', vid: '', detalhe: '1984 · O saxofone mais reconhecível da década.' },
                { titulo: 'All Night Long (All Night)', artista: 'Lionel Richie', vid: '', detalhe: 'Can’t Slow Down (1983) · Clima festivo e solar dos anos 80.' },
                { titulo: 'How Deep Is Your Love', artista: 'Bee Gees', vid: '', detalhe: '1977 · Harmonias vocais perfeitas da era disco.' },
                { titulo: 'Vienna', artista: 'Billy Joel', vid: '', detalhe: 'The Stranger (1977) · Piano intimista e letra reflexiva.' },
                { titulo: 'The Lady in My Life', artista: 'Michael Jackson', vid: '', detalhe: 'Thriller (1982) · Encerramento sedoso do álbum mais vendido da história.' },
                { titulo: 'Take On Me', artista: 'a-ha', vid: '', detalhe: 'Hunting High and Low (1985) · Synthpop clássico inesquecível.' },
                { titulo: 'Goodbye Yellow Brick Road', artista: 'Elton John', vid: '', detalhe: '1973 · Piano grandioso e melodia eterna.' },
                { titulo: 'Maneater', artista: 'Hall & Oates', vid: '', detalhe: 'H2O (1982) · Baixo pulsante e charme pop dos anos 80.' }
            ]
        },
        criativo: {
            nome: 'Criativo / Estúdio',
            frases: [
                { en: '“I always want to do music that inspires or influences another generation.” — Michael Jackson', pt: '“Eu sempre quero fazer música que inspire ou influencie outra geração.” — Michael Jackson' },
                { en: '“A cool riff is nothing until it makes the whole room move.” — Studio Note', pt: '“Um bom riff não é nada até fazer a sala inteira se mexer.”' },
                { en: '“Break the formula once you know why it works.” — Producer Note', pt: '“Quebre a fórmula depois de entender por que ela funciona.”' },
                { en: '“Great timbre turns three chords into a whole universe.” — Synth Note', pt: '“Um grande timbre transforma três acordes em um universo inteiro.”' },
                { en: '“Experiment until the speakers smile back.” — Studio Note', pt: '“Experimente até as caixas de som sorrirem de volta.”' }
            ],
            musicas: [
                { titulo: 'Superstition (Sesame Street 1973)', artista: 'Stevie Wonder', vid: 'FZeigvMA4go', detalhe: 'Clavinet ao vivo no estúdio com banda completa.' },
                { titulo: 'While My Guitar Gently Weeps (Rock Hall)', artista: 'Prince, Tom Petty & More', vid: '3MC6s9HHonU', detalhe: 'Rock & Roll Hall of Fame 2004 · Solo inesquecível.' },
                { titulo: 'Sir Duke', artista: 'Stevie Wonder', vid: '', detalhe: 'Songs in the Key of Life (1976) · Aula de arranjo de metais.' },
                { titulo: 'Ai No Corrida', artista: 'Quincy Jones', vid: '', detalhe: 'The Dude (1981) · Laboratório de produção da equipe de Thriller.' },
                { titulo: 'Lingus', artista: 'Snarky Puppy', vid: '', detalhe: 'We Like It Here (2014) · Solo histórico de teclado de Cory Henry.' },
                { titulo: "Sign o' the Times", artista: 'Prince', vid: '', detalhe: '1987 · Minimalismo genial de Fairlight e bateria eletrônica.' },
                { titulo: 'Something About Us', artista: 'Daft Punk', vid: '', detalhe: 'Discovery (2001) · Groove lento, vocoder e timbres quentes.' },
                { titulo: 'Chameleon', artista: 'Herbie Hancock', vid: '', detalhe: 'Head Hunters (1973) · ARP Odyssey e funk-fusion revolucionário.' },
                { titulo: 'As', artista: 'Stevie Wonder', vid: '', detalhe: '1976 · Progressão harmônica rica e energia crescente.' },
                { titulo: 'Get Lucky', artista: 'Daft Punk', vid: '', detalhe: 'Random Access Memories (2013) · Guitarra de Nile Rodgers e analogia moderna.' },
                { titulo: 'Le Freak', artista: 'Chic', vid: '', detalhe: '1978 · Precisão cirúrgica de baixo e guitarra funk.' },
                { titulo: "Let's Dance", artista: 'David Bowie', vid: '', detalhe: '1983 · Produção de Nile Rodgers com guitarra de Stevie Ray Vaughan.' },
                { titulo: 'Golden Lady', artista: 'Stevie Wonder', vid: '', detalhe: 'Innervisions (1973) · Modulações brilhantes e piano elétrico.' },
                { titulo: 'Purple Rain', artista: 'Prince', vid: '', detalhe: '1984 · Dinâmica épica de estúdio e palco.' }
            ]
        },
        madrugada: {
            nome: 'Madrugada',
            frases: [
                { en: '“I can feel it coming in the air tonight, hold on.” — Phil Collins', pt: '“Eu sinto isso chegando no ar esta noite, aguente firme.” — Phil Collins' },
                { en: '“In a world filled with noise, silence is part of the groove.” — Studio Note', pt: '“Num mundo cheio de ruído, o silêncio também faz parte do groove.”' },
                { en: '“Late night is when the best melodies finally speak.” — Midnight Note', pt: '“É na madrugada que as melhores melodias finalmente falam.”' },
                { en: '“Dim the lights and let the bassline carry the room.” — Vitrola 3D', pt: '“Abaixe as luzes e deixe o grave conduzir o ambiente.”' },
                { en: '“Some songs were made to be heard after midnight.” — Vinyl Note', pt: '“Algumas músicas foram feitas para serem ouvidas depois da meia-noite.”' }
            ],
            musicas: [
                { titulo: 'In the Air Tonight (Montreux ’04)', artista: 'Phil Collins', vid: 'KTBMmAd7CjY', detalhe: 'Clima noturno até a explosão na bateria.' },
                { titulo: 'Colours (Seriously, Live!)', artista: 'Phil Collins', vid: 'Zd4iAZvCHzE', detalhe: 'Berlim 1990 · Para ouvir de fone no escuro.' },
                { titulo: 'Who Is It', artista: 'Michael Jackson', vid: '', detalhe: 'Dangerous (1991) · Atmosfera sombria, cordas tensas e groove hipnótico.' },
                { titulo: 'No Ordinary Love', artista: 'Sade', vid: '', detalhe: 'Love Deluxe (1992) · Baixo profundo e clima totalmente intimista.' },
                { titulo: 'Take Me Home', artista: 'Phil Collins', vid: '', detalhe: 'No Jacket Required (1985) · Viagem noturna com bateria marcante.' },
                { titulo: 'Heaven Can Wait', artista: 'Michael Jackson', vid: '', detalhe: 'Invincible (2001) · R&B sedoso feito para a madrugada.' },
                { titulo: 'Mama', artista: 'Genesis', vid: '', detalhe: '1983 · Bateria eletrônica sombria e vocal dramático de Phil Collins.' },
                { titulo: 'Never Too Much', artista: 'Luther Vandross', vid: '', detalhe: '1981 · Soul aveludado e refinamento vocal.' },
                { titulo: 'Sweet Love', artista: 'Anita Baker', vid: '', detalhe: 'Rapture (1986) · Quiet storm clássico para ouvir com luz baixa.' },
                { titulo: 'Sexual Healing', artista: 'Marvin Gaye', vid: '', detalhe: '1982 · Roland TR-808 e soul noturno inesquecível.' },
                { titulo: 'Out of Time', artista: 'The Weeknd', vid: '', detalhe: 'Dawn FM (2022) · City pop noturno com sabor anos 80.' },
                { titulo: 'Dreams', artista: 'Fleetwood Mac', vid: '', detalhe: 'Rumours (1977) · Dois acordes hipnóticos para desacelerar.' },
                { titulo: 'Fragile', artista: 'Sting', vid: '', detalhe: '...Nothing Like the Sun (1987) · Violão delicado e clima contemplativo.' },
                { titulo: 'Earth Song', artista: 'Michael Jackson', vid: '', detalhe: 'HIStory (1995) · Construção dramática do silêncio ao clímax.' }
            ]
        }
    };

    // Rotação diária determinística (música e frase diferentes todos os dias, sem repetir até rodar o catálogo inteiro)
    function indiceDiaContinuo() {
        const hoje = new Date();
        return Math.floor(Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) / 86400000);
    }
    function embaralharComSemente(tamanho, semente) {
        const arr = Array.from({ length: tamanho }, (_, i) => i);
        let s = (semente >>> 0) || 1;
        for (let i = tamanho - 1; i > 0; i--) {
            s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
            const j = s % (i + 1);
            const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
        return arr;
    }
    function obterSugestaoMoodDoDia(moodKey, offset = 0) {
        const chave = MOODS_DIA[moodKey] ? moodKey : 'foco';
        const moodObj = MOODS_DIA[chave];
        let hashMood = 0;
        for (let i = 0; i < chave.length; i++) hashMood = ((hashMood * 31) + chave.charCodeAt(i)) >>> 0;
        const dia = indiceDiaContinuo();
        const nMus = moodObj.musicas.length;
        const cicloMus = Math.floor(dia / nMus);
        const ordemMus = embaralharComSemente(nMus, (cicloMus + 1) * 2654435761 ^ hashMood);
        const idxMus = ordemMus[((dia % nMus) + offset) % nMus];

        const nFra = moodObj.frases.length;
        const cicloFra = Math.floor(dia / nFra);
        const ordemFra = embaralharComSemente(nFra, (cicloFra + 7) * 2246822519 ^ hashMood);
        const idxFra = ordemFra[((dia % nFra) + offset) % nFra];

        return { moodObj, musica: moodObj.musicas[idxMus], frase: moodObj.frases[idxFra] };
    }

    const STORAGE_KEY = 'jamlife_estado_v1';

    /* ---------- UTILITÁRIOS DE ARMAZENAMENTO E TEXTO ---------- */
    function carregarStorage() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    }

    function salvarStorage(pularNuvem = false) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
            if (!pularNuvem) {
                localStorage.setItem('jamlife_sync_ts', String(Date.now()));
                if (window.JamLifeCloud && typeof window.JamLifeCloud.agendarUpload === 'function') {
                    window.JamLifeCloud.agendarUpload(estado);
                }
            }
        } catch (err) {
            // Silencioso em ambientes restritos
        }
    }

    function normalizar(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    function esc(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatarMoeda(valor) {
        const n = Number(valor) || 0;
        return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function uid(prefixo = 'id') {
        return `${prefixo}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    }

    /* ---------- BANCO DE PERGUNTAS DE LOGIN (40 PERGUNTAS) ---------- */
    const PERGUNTAS_PADRAO = [
        {
            id: 1,
            texto: 'Free speech is a fundamental human right, but not in...',
            tipo: 'palavras',
            respostas: ['south africa', 'africa do sul', 'áfrica do sul'],
            dica: 'País em inglês (ou português) ligado ao tema de "Colours".'
        },
        {
            id: 2,
            texto: 'Fale três anos que o Michael Jackson lançou álbuns.',
            tipo: 'tres_anos_mj',
            anosValidos: ['1972', '1973', '1975', '1979', '1982', '1987', '1991', '1995', '2001'],
            dica: 'Ex.: 1979, 1982, 1987 (ou 1991, 1995, 2001).'
        },
        {
            id: 3,
            texto: 'Phil Collins teve quantos divórcios?',
            tipo: 'palavras',
            respostas: ['3', 'tres', 'três'],
            dica: 'Andrea Bertorelli, Jill Tavelman e Orianne Cevey.'
        },
        {
            id: 4,
            texto: 'Diga uma lost media de um cantor no Brasil.',
            tipo: 'palavras',
            respostas: ['the jacksons na tv tupi', 'jacksons na tv tupi', 'whitney houston em sao paulo', 'whitney houston em são paulo'],
            dica: 'Ex.: The Jacksons na TV Tupi ou Whitney Houston em São Paulo.'
        },
        {
            id: 5,
            texto: 'People living without rights...',
            tipo: 'palavras',
            respostas: ['without their dignity'],
            dica: 'Trecho de "Colours" (Phil Collins).'
        },
        {
            id: 6,
            texto: 'Qual foi o produtor de Off the Wall, Thriller e Bad?',
            tipo: 'palavras',
            respostas: ['quincy jones', 'quincy'],
            dica: 'Lendário produtor e arranjador americano.'
        },
        {
            id: 7,
            texto: 'Em que ano Michael Jackson apresentou o Moonwalk no especial Motown 25?',
            tipo: 'palavras',
            respostas: ['1983'],
            dica: 'Um ano após o lançamento de Thriller.'
        },
        {
            id: 8,
            texto: 'Qual é o nome da banda de rock progressivo da qual Phil Collins foi baterista e vocalista?',
            tipo: 'palavras',
            respostas: ['genesis'],
            dica: 'Começou nos anos 70 com Peter Gabriel.'
        },
        {
            id: 9,
            texto: 'Qual música de Phil Collins tem a famosa virada de bateria com gated reverb?',
            tipo: 'palavras',
            respostas: ['in the air tonight'],
            dica: 'Faixa de abertura do álbum Face Value (1981).'
        },
        {
            id: 10,
            texto: 'Qual é o álbum mais vendido da história da música?',
            tipo: 'palavras',
            respostas: ['thriller'],
            dica: 'Lançado em novembro de 1982 por Michael Jackson.'
        },
        {
            id: 11,
            texto: 'Em qual cidade alemã Phil Collins gravou o show lendário "Seriously, Live!" em 1990?',
            tipo: 'palavras',
            respostas: ['berlim', 'berlin'],
            dica: 'Gravado na Waldbühne em 15 de julho de 1990.'
        },
        {
            id: 12,
            texto: 'Em qual cidade brasileira Michael Jackson fez os dois shows da Dangerous Tour em 1993?',
            tipo: 'palavras',
            respostas: ['sao paulo', 'são paulo', 'sp'],
            dica: 'Estádio do Morumbi, em outubro de 1993.'
        },
        {
            id: 13,
            texto: 'Qual música de Michael Jackson teve clipe gravado no Pelourinho e no Morro Santa Marta?',
            tipo: 'palavras',
            respostas: ['they dont care about us', "they don't care about us"],
            dica: 'Dirigido por Spike Lee em 1996, com o Olodum.'
        },
        {
            id: 14,
            texto: 'Qual é o nome do primeiro álbum solo de Phil Collins (1981)?',
            tipo: 'palavras',
            respostas: ['face value'],
            dica: 'Capa icônica em close do rosto dele.'
        },
        {
            id: 15,
            texto: 'Qual filme de 1992 estrelado por Whitney Houston trouxe o clássico "I Will Always Love You"?',
            tipo: 'palavras',
            respostas: ['o guarda costas', 'o guarda-costas', 'the bodyguard', 'bodyguard'],
            dica: 'Ela contracenou com Kevin Costner.'
        },
        {
            id: 16,
            texto: 'Quem compôs originalmente "I Will Always Love You", eternizada por Whitney Houston?',
            tipo: 'palavras',
            respostas: ['dolly parton', 'parton'],
            dica: 'Ícone da música country americana (1974).'
        },
        {
            id: 17,
            texto: 'Qual guitarrista gravou o solo de "Beat It" sem cobrar cachê?',
            tipo: 'palavras',
            respostas: ['eddie van halen', 'van halen'],
            dica: 'Líder da banda Van Halen.'
        },
        {
            id: 18,
            texto: 'Qual é o nome do rancho onde Michael Jackson morou na Califórnia?',
            tipo: 'palavras',
            respostas: ['neverland'],
            dica: 'Inspirado na Terra do Nunca de Peter Pan.'
        },
        {
            id: 19,
            texto: 'Em que ano aconteceu o histórico festival Live Aid, onde Queen e Phil Collins tocaram?',
            tipo: 'palavras',
            respostas: ['1985'],
            dica: 'Phil Collins pegou o Concorde para tocar em Londres e na Filadélfia no mesmo dia.'
        },
        {
            id: 20,
            texto: 'Qual avião supersônico Phil Collins pegou para tocar nos dois palcos do Live Aid?',
            tipo: 'palavras',
            respostas: ['concorde'],
            dica: 'Ligou Londres à Filadélfia em poucas horas.'
        },
        {
            id: 21,
            texto: 'Qual foi o álbum de 1984 que consolidou Prince como superestrela mundial?',
            tipo: 'palavras',
            respostas: ['purple rain'],
            dica: 'Também deu nome ao filme estrelado por ele.'
        },
        {
            id: 22,
            texto: 'Qual música de Stevie Wonder de 1972 é famosa pelo riff de clavinete?',
            tipo: 'palavras',
            respostas: ['superstition'],
            dica: 'Do álbum Talking Book.'
        },
        {
            id: 23,
            texto: 'Qual é o nome completo do vocalista do Queen?',
            tipo: 'palavras',
            respostas: ['freddie mercury', 'farrokh bulsara'],
            dica: 'Nome artístico ou nome de batismo.'
        },
        {
            id: 24,
            texto: 'Qual clássico do Queen de 1975 mistura balada, ópera e hard rock?',
            tipo: 'palavras',
            respostas: ['bohemian rhapsody'],
            dica: 'Do álbum A Night at the Opera.'
        },
        {
            id: 25,
            texto: 'Qual foi a primeira turnê solo mundial de Michael Jackson (1987–1989)?',
            tipo: 'palavras',
            respostas: ['bad tour', 'bad world tour', 'bad'],
            dica: 'Passou por Wembley, Yokohama e Brisbane.'
        },
        {
            id: 26,
            texto: 'Qual música de Phil Collins ganhou o Oscar de Melhor Canção Original por Tarzan (1999)?',
            tipo: 'palavras',
            respostas: ['youll be in my heart', "you'll be in my heart", 'no meu coracao voce vai sempre estar', 'no meu coração você vai sempre estar'],
            dica: 'Ele chegou a gravar a trilha em vários idiomas.'
        },
        {
            id: 27,
            texto: 'Qual banda dos anos 80 gravou os sucessos "Africa" e "Rosanna" e tocou no álbum Thriller?',
            tipo: 'palavras',
            respostas: ['toto'],
            dica: 'Steve Lukather, Jeff Porcaro e David Paich estavam nas sessões de Thriller.'
        },
        {
            id: 28,
            texto: 'Qual é o nome da gravadora fundada por Berry Gordy onde o Jackson 5 começou?',
            tipo: 'palavras',
            respostas: ['motown'],
            dica: 'Conhecida como "The Sound of Young America".'
        },
        {
            id: 29,
            texto: 'Qual é o nome do álbum de 1989 de Phil Collins que contém "Another Day in Paradise" e "Colours"?',
            tipo: 'palavras',
            respostas: ['but seriously', '...but seriously'],
            dica: 'Quarto álbum solo de estúdio dele.'
        },
        {
            id: 30,
            texto: 'Qual música de Michael Jackson abre o álbum Bad (1987)?',
            tipo: 'palavras',
            respostas: ['bad'],
            dica: 'Faixa-título do disco.'
        },
        {
            id: 31,
            texto: 'Qual é o nome do primeiro single de Madonna que a levou ao topo das paradas em 1984?',
            tipo: 'palavras',
            respostas: ['like a virgin'],
            dica: 'Produzido por Nile Rodgers.'
        },
        {
            id: 32,
            texto: 'Qual banda Paul McCartney formou após o fim dos Beatles nos anos 70?',
            tipo: 'palavras',
            respostas: ['wings'],
            dica: 'Lançou Band on the Run e Silly Love Songs.'
        },
        {
            id: 33,
            texto: 'Qual era o nome do alter ego alienígena glam rock criado por David Bowie em 1972?',
            tipo: 'palavras',
            respostas: ['ziggy stardust', 'ziggy'],
            dica: 'The Rise and Fall of...'
        },
        {
            id: 34,
            texto: 'Qual música do Earth, Wind & Fire começa com "Do you remember the 21st night of..."?',
            tipo: 'palavras',
            respostas: ['september'],
            dica: 'Clássico absoluto da disco/funk de 1978.'
        },
        {
            id: 35,
            texto: 'Quantas notas existem em uma escala cromática ocidental (oitava)?',
            tipo: 'palavras',
            respostas: ['12', 'doze'],
            dica: '7 teclas brancas + 5 teclas pretas.'
        },
        {
            id: 36,
            texto: 'Qual acorde é formado pelas notas Dó, Mi e Sol?',
            tipo: 'palavras',
            respostas: ['do maior', 'dó maior', 'c', 'do', 'dó'],
            dica: 'A tríade mais fundamental do teclado.'
        },
        {
            id: 37,
            texto: 'Em que ano foi lançado o álbum duplo HIStory: Past, Present and Future, Book I?',
            tipo: 'palavras',
            respostas: ['1995'],
            dica: 'Trouxe Scream, You Are Not Alone e Earth Song.'
        },
        {
            id: 38,
            texto: 'Qual dupla britânica dos anos 80 lançou "Careless Whisper" e "Wake Me Up Before You Go-Go"?',
            tipo: 'palavras',
            respostas: ['wham', 'wham!'],
            dica: 'Formada por George Michael e Andrew Ridgeley.'
        },
        {
            id: 39,
            texto: 'Qual cidade suíça sediou o famoso show de Phil Collins no festival de jazz em 2004?',
            tipo: 'palavras',
            respostas: ['montreux'],
            dica: 'Montreux Jazz Festival (DVD Live at Montreux 2004).'
        },
        {
            id: 40,
            texto: 'Complete o verso de Michael Jackson: "If you wanna make the world a better place, take a look at yourself and..."',
            tipo: 'palavras',
            respostas: ['make a change', 'then make a change'],
            dica: 'Refrão de "Man in the Mirror" (1987).'
        }
    ];

    /* ---------- DADOS INICIAIS VERIFICADOS ---------- */
    const ESTADO_INICIAL = {
        autenticado: false,
        secao: 'pessoal',
        aba: 'inicio',
        mesCal: 10, // Novembro (0-indexed)
        anoCal: 2026,
        diaSelecionado: '2026-11-28',
        respostasCustom: {
            1: ''
        },
        lembretes: [
            { id: 'lem_1', secao: 'pessoal', titulo: 'Revisar orçamento e contas do mês', data: '2026-11-28', hora: '19:00', prioridade: 'alta', feito: false },
            { id: 'lem_2', secao: 'pessoal', titulo: 'Verificar queda de preço do pedal sustain para Teclado', data: '2026-11-30', hora: '10:00', prioridade: 'media', feito: false },
            { id: 'lem_3', secao: 'profissional', titulo: 'Especial 39 anos Bad Tour Brisbane (28/11/1987)', data: '2026-11-28', hora: '18:00', prioridade: 'alta', feito: false },
            { id: 'lem_4', secao: 'profissional', titulo: 'Publicar vídeo comemorativo: 44 anos de Thriller (30/11/1982)', data: '2026-11-30', hora: '17:00', prioridade: 'alta', feito: false },
            { id: 'lem_5', secao: 'profissional', titulo: 'Ensaio geral com a banda — revisar timbres do Teclado', data: '2026-12-04', hora: '20:00', prioridade: 'media', feito: false }
        ],
        kanban: [
            { id: 'k_1', secao: 'pessoal', coluna: 'fazer', titulo: 'Organizar backup de fotos e arquivos do notebook', tag: 'Rotina', prioridade: 'media', prazo: '2026-12-02' },
            { id: 'k_2', secao: 'pessoal', coluna: 'andamento', titulo: 'Montar roteiro de viagem de férias', tag: 'Viagem', prioridade: 'alta', prazo: '2026-12-15' },
            { id: 'k_3', secao: 'pessoal', coluna: 'concluido', titulo: 'Exportar histórico do YouTube via Google Takeout', tag: 'Música', prioridade: 'baixa', prazo: '2026-11-27' },
            { id: 'k_4', secao: 'profissional', coluna: 'fazer', titulo: 'Separar arquivos brutos vs. editados da planilha HIStory Tour', tag: 'Canal FM', prioridade: 'alta', prazo: '2026-11-29' },
            { id: 'k_5', secao: 'profissional', coluna: 'andamento', titulo: 'Roteiro: 44 anos de Thriller + curiosidades de estúdio', tag: 'Efeméride', prioridade: 'alta', prazo: '2026-11-30' },
            { id: 'k_6', secao: 'profissional', coluna: 'concluido', titulo: 'Organizar setlist e timbres no Teclado', tag: 'Tecladista', prioridade: 'media', prazo: '2026-11-26' }
        ],
        wishlist: [
            {
                id: 'w_1',
                nome: 'Pedal Sustain para Teclado',
                categoria: 'Teclado',
                precoAlvo: 290,
                precoAnterior: 369,
                ofertas: [
                    { loja: 'Mercado Livre', preco: 285, url: 'https://lista.mercadolivre.com.br/pedal-sustain-teclado' },
                    { loja: 'Amazon Brasil', preco: 319, url: 'https://www.amazon.com.br/s?k=pedal+sustain+teclado' },
                    { loja: 'Kabum', preco: 339, url: 'https://www.kabum.com.br/busca/pedal-sustain-teclado' }
                ]
            },
            {
                id: 'w_2',
                nome: 'Fone In-Ear KZ ZS10 Pro X',
                categoria: 'Áudio / Palco',
                precoAlvo: 220,
                precoAnterior: 289,
                ofertas: [
                    { loja: 'Amazon Brasil', preco: 245, url: 'https://www.amazon.com.br/s?k=KZ+ZS10+Pro+X' },
                    { loja: 'Mercado Livre', preco: 238, url: 'https://lista.mercadolivre.com.br/kz-zs10-pro-x' },
                    { loja: 'Shopee', preco: 229, url: 'https://shopee.com.br/search?keyword=kz%20zs10%20pro%20x' }
                ]
            },
            {
                id: 'w_3',
                nome: 'SSD Externo SanDisk Extreme 1TB (Edição Canal FM)',
                categoria: 'Canal FM',
                precoAlvo: 580,
                precoAnterior: 699,
                ofertas: [
                    { loja: 'Kabum', preco: 619, url: 'https://www.kabum.com.br/busca/sandisk-extreme-1tb' },
                    { loja: 'Amazon Brasil', preco: 575, url: 'https://www.amazon.com.br/s?k=SanDisk+Extreme+1TB' }
                ]
            }
        ],
        categoriasPlanos: [
            { id: 'cat_viagem', nome: 'Viagem', cor: '#38bdf8' },
            { id: 'cat_meta', nome: 'Meta', cor: '#ff7a3d' },
            { id: 'cat_equip', nome: 'Equipamento', cor: '#a855f7' },
            { id: 'cat_estudo', nome: 'Estudos', cor: '#2ee6c5' }
        ],
        planos: [
            {
                id: 'p_1',
                categoriaId: 'cat_viagem',
                titulo: 'Viagem para Salvador / Show ao vivo',
                prazo: '2027-02-15',
                etapas: [
                    { texto: 'Definir datas e hospedagem', feito: true },
                    { texto: 'Reservar transporte', feito: false },
                    { texto: 'Separar verba de emergência', feito: false }
                ]
            },
            {
                id: 'p_2',
                categoriaId: 'cat_meta',
                titulo: 'Consolidar cronograma semanal do Canal FM',
                prazo: '2027-01-10',
                etapas: [
                    { texto: 'Catalogar planilhas de arquivos brutos e editados', feito: true },
                    { texto: 'Criar pauta mensal com efemérides', feito: true },
                    { texto: 'Publicar 4 vídeos consecutivos no prazo', feito: false }
                ]
            },
            {
                id: 'p_3',
                categoriaId: 'cat_equip',
                titulo: 'Upgrade no setup de palco (Teclado + retorno)',
                prazo: '2027-03-20',
                etapas: [
                    { texto: 'Organizar timbres e setlist do Teclado', feito: true },
                    { texto: 'Comprar pedal sustain e case reforçado', feito: false }
                ]
            }
        ],
        emailConfig: {
            endereco: '',
            provedor: 'Gmail (IMAP Localserver)',
            sincronizado: false
        },
        emails: [
            {
                id: 'em_1',
                remetente: 'YouTube Creators',
                assunto: 'Resumo de desempenho semanal — Canal FM',
                data: '2026-11-28 09:15',
                categoria: 'Canal',
                urgente: true,
                lido: false,
                resumo: 'Seus vídeos sobre turnês raras tiveram aumento de retenção esta semana. Confira os horários de pico da audiência.'
            },
            {
                id: 'em_2',
                remetente: 'Produção de Shows',
                assunto: 'Confirmação de passagem de som — Evento de Dezembro',
                data: '2026-11-27 18:40',
                categoria: 'Música',
                urgente: true,
                lido: false,
                resumo: 'Passagem de som marcada para 17h30. Confirmar lista de canais de linha estéreo para o Teclado.'
            },
            {
                id: 'em_3',
                remetente: 'Alerta de Preço',
                assunto: 'Queda de preço detectada: SSD SanDisk Extreme 1TB',
                data: '2026-11-26 14:22',
                categoria: 'Urgente',
                urgente: false,
                lido: true,
                resumo: 'O item monitorado ficou abaixo da sua meta de R$ 580,00.'
            }
        ],
        aprendizadoMusical: { artistas: {}, generos: {}, palavras: {}, totalAnalisado: 0 },
        historicoYoutube: [
            { titulo: 'Michael Jackson - Bad Tour Live in Brisbane (1987)', artista: 'Michael Jackson', genero: 'Pop / Funk' },
            { titulo: 'Phil Collins - Colours (Seriously Live in Berlin 1990)', artista: 'Phil Collins', genero: 'Pop Rock / Soft Rock' },
            { titulo: 'Michael Jackson - Human Nature (Live)', artista: 'Michael Jackson', genero: 'R&B / Synth-Pop' },
            { titulo: 'Toto - Africa / Rosanna (Live Keyboard Solo)', artista: 'Toto', genero: 'AOR / Synth' },
            { titulo: 'Whitney Houston - Live in São Paulo (Archive)', artista: 'Whitney Houston', genero: 'R&B / Soul' }
        ],
        openaiKey: '',
        planilhaResultados: [],
        artistas: [
            {
                id: 'art_mj',
                nome: 'Michael Jackson',
                nomeCompleto: 'Michael Joseph Jackson',
                nascimento: '29 de agosto de 1958 — Gary, Indiana, EUA',
                falecimento: '25 de junho de 2009 — Los Angeles, Califórnia, EUA',
                idade: '50 anos (1958–2009)',
                ocupacao: 'Cantor, compositor, dançarino, produtor musical e filantropo',
                albunsChave: 'Off the Wall (1979), Thriller (1982), Bad (1987), Dangerous (1991), HIStory (1995), Invincible (2001)',
                foto: 'https://commons.wikimedia.org/wiki/Special:FilePath/Michael_Jackson_Lausanne_20_juin_1997.jpg',
                biografia: 'Conhecido mundialmente como o Rei do Pop, iniciou a carreira com o Jackson 5 na Motown e redefiniu a música pop, os videoclipes cinematográficos e as turnês de estádio. Seu álbum Thriller (novembro de 1982), produzido por Quincy Jones, tornou-se o disco mais vendido da história.',
                wikiUrl: 'https://en.wikipedia.org/wiki/Michael_Jackson'
            },
            {
                id: 'art_pc',
                nome: 'Phil Collins',
                nomeCompleto: 'Philip David Charles Collins',
                nascimento: '30 de janeiro de 1951 — Londres, Inglaterra',
                falecimento: '—',
                idade: '75 anos (em 2026)',
                ocupacao: 'Músico, cantor, compositor, baterista, produtor musical e ator',
                albunsChave: 'Face Value (1981), Hello, I Must Be Going! (1982), No Jacket Required (1985), ...But Seriously (1989), Both Sides (1993)',
                foto: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phil_Collins_-_Royal_Albert_Hall_-_Wednesday_7th_June_2017_PhilCollinsRAH070617-7_(35215802066).jpg',
                biografia: 'Baterista e vocalista do Genesis e um dos artistas solo mais bem-sucedidos dos anos 1980, com mais de 100 milhões de discos vendidos, 7 Grammys, 6 Brit Awards e 1 Oscar. Em 1990 gravou o lendário show Seriously, Live! na Waldbühne, em Berlim.',
                wikiUrl: 'https://en.wikipedia.org/wiki/Phil_Collins'
            }
        ],
        cronogramaCanal: [
            { id: 'cr_1', data: '2026-11-28', titulo: 'Bad Tour Brisbane 1987 — 39 anos hoje (análise de palco)', fonte: 'MJ Beats / Arquivo FM', status: 'Em produção', artista: 'Michael Jackson' },
            { id: 'cr_2', data: '2026-11-30', titulo: '44 anos de Thriller + HIStory Tour Perth 1996 (30 anos)', fonte: 'MJ Culture / Cartas para Michael', status: 'Agendado', artista: 'Michael Jackson' },
            { id: 'cr_3', data: '2026-12-09', titulo: 'Bad Tour Tokyo Dome 1988 — bastidores e som ao vivo', fonte: 'MJ Beats', status: 'Pauta', artista: 'Michael Jackson' }
        ],
        repertorio: [
            { id: 'rep_1', musica: 'Human Nature', artista: 'Michael Jackson', tom: 'G / Em', bpm: 93, timbre: 'R1: DX7 EP + R2: Warm Pad', banco: 'Banco 1', status: 'No Palco' },
            { id: 'rep_2', musica: 'In the Air Tonight', artista: 'Phil Collins', tom: 'Dm', bpm: 95, timbre: 'R1: Prophet Pad + Left: Synth Bass', banco: 'Banco 2', status: 'No Palco' },
            { id: 'rep_3', musica: 'Billie Jean', artista: 'Michael Jackson', tom: 'F#m', bpm: 117, timbre: 'R1: Synth Strings + Left: Bass Synth', banco: 'Banco 3', status: 'Ensaiando' },
            { id: 'rep_4', musica: 'Africa', artista: 'Toto', tom: 'B / F#m', bpm: 93, timbre: 'R1: CS-80 Brass + R2: Kalimba', banco: 'Banco 4', status: 'Tirando' }
        ],
        destaquesMusicais: [
            {
                id: 'dm_1',
                titulo: 'Paul McCartney tocando baixo em "Silly Love Songs" (1976)',
                curiosidade: 'Uma das linhas de baixo mais complexas do pop — e Paul toca cantando o tempo inteiro ao vivo com os Wings.',
                qualidade: 'FULL HD',
                fonte: 'YouTube',
                videoId: 'w1-LNZi4ZGE',
                url: 'https://www.youtube.com/watch?v=w1-LNZi4ZGE'
            },
            {
                id: 'dm_2',
                titulo: 'Madonna no SNL (1993) gritando "Fight the real enemy!"',
                curiosidade: 'No final de "Bad Girl" ao vivo no Saturday Night Live, Madonna rasga a foto de Joey Buttafuoco em referência direta ao protesto de Sinéad O’Connor.',
                qualidade: 'ARQUIVO HD',
                fonte: 'YouTube',
                videoId: 'WFYHnuYamiM',
                url: 'https://www.youtube.com/watch?v=WFYHnuYamiM'
            },
            {
                id: 'dm_3',
                titulo: 'Stevie Wonder transformando a Vila Sésamo em show de funk (1973)',
                curiosidade: 'Performance histórica de "Superstition" ao vivo no estúdio do Sesame Street com clavinet pulsando e banda completa.',
                qualidade: 'STEREO HD',
                fonte: 'YouTube',
                videoId: 'FZeigvMA4go',
                url: 'https://www.youtube.com/watch?v=FZeigvMA4go'
            },
            {
                id: 'dm_4',
                titulo: 'Prince no solo lendário de "While My Guitar Gently Weeps" (2004)',
                curiosidade: 'Após ficar de fora da lista de maiores guitarristas da Rolling Stone, Prince rouba a cena no Rock & Roll Hall of Fame e joga a guitarra pro alto.',
                qualidade: 'REMASTER HD',
                fonte: 'YouTube',
                videoId: '3MC6s9HHonU',
                url: 'https://www.youtube.com/watch?v=3MC6s9HHonU'
            },
            {
                id: 'dm_5',
                titulo: 'Phil Collins — "Colours" ao vivo em Berlim (1990)',
                curiosidade: 'Gravado na Waldbühne durante a Seriously, Live! World Tour, com uma das viradas de banda mais intensas da carreira.',
                qualidade: 'OFICIAL HD',
                fonte: 'YouTube',
                videoId: 'Zd4iAZvCHzE',
                url: 'https://www.youtube.com/watch?v=Zd4iAZvCHzE'
            },
            {
                id: 'dm_6',
                titulo: 'Michael Jackson — Bad Tour ao vivo em Brisbane (28/11/1987)',
                curiosidade: 'Registro raro da primeira perna australiana da Bad World Tour no Brisbane Entertainment Centre.',
                qualidade: 'ARQUIVO HD',
                fonte: 'YouTube',
                videoId: 'bZ_FznnO2Io',
                url: 'https://www.youtube.com/watch?v=bZ_FznnO2Io'
            },
            {
                id: 'dm_7',
                titulo: 'Michael Jackson — HIStory Tour ao vivo em Auckland (1996)',
                curiosidade: 'Show histórico no Ericsson Stadium, na Nova Zelândia, diante de 86 mil pessoas na turnê HIStory.',
                qualidade: 'ARQUIVO HD',
                fonte: 'YouTube',
                videoId: 'T888XpC_kIA',
                url: 'https://www.youtube.com/watch?v=T888XpC_kIA'
            }
        ],
        eventosProfissionais: [
            { id: 'evp_1', data: '2026-11-30', hora: '18:00', titulo: 'Publicação Especial 44 anos de Thriller (Canal FM)', tipo: 'Canal FM', local: 'YouTube / FM Group', status: 'Confirmado' },
            { id: 'evp_2', data: '2026-12-04', hora: '19:30', titulo: 'Ensaio geral da banda — passagem de repertório', tipo: 'Ensaio', local: 'Estúdio · Feira de Santana', status: 'Confirmado' },
            { id: 'evp_3', data: '2026-12-05', hora: '21:00', titulo: 'Show ao Vivo — Palco Principal', tipo: 'Show', local: 'Feira de Santana, BA', status: 'Confirmado' },
            { id: 'evp_4', data: '2026-12-10', hora: '15:00', titulo: 'Reunião editorial e planejamento de acervo FM Group', tipo: 'Reunião', local: 'Online', status: 'Pendente' }
        ],
        anexosRepertorio: [
            { id: 'anx_1', nome: 'Setlist_Show_Dezembro_2026.pdf', data: '2026-11-28', nota: 'Versão atualizada para passagem de som' }
        ],
        gigs: [
            { id: 'g_1', data: '2026-12-05', evento: 'Show ao Vivo — Palco Principal', local: 'Feira de Santana, BA', cache: 650, pago: false },
            { id: 'g_2', data: '2026-12-19', evento: 'Confraternização Acústico & Pop 80s', local: 'Feira de Santana, BA', cache: 800, pago: false }
        ],
        checklistPalco: [
            { id: 'ck_1', item: 'Teclado + Fonte original', ok: true },
            { id: 'ck_2', item: 'Estante Stay (verificar travas e base)', ok: true },
            { id: 'ck_3', item: 'Pen drive com timbres e Registration Banks', ok: true },
            { id: 'ck_4', item: 'Pedal Sustain + 2 cabos P10 estéreo', ok: false },
            { id: 'ck_5', item: 'Fone In-Ear + adaptador P2/P10', ok: false }
        ],
        abasAbertas: [
            { secao: 'pessoal', aba: 'inicio' },
            { secao: 'pessoal', aba: 'noticias' }
        ],
        noticiasTopicos: ['Michael Jackson', 'Música & Teclados', 'Tecnologia & Dev', 'Phil Collins / Clássicos'],
        noticiasFontes: [
            { id: 'nf_1', nome: 'MJ Beats', url: 'https://mjbeats.com.br/', rss: 'https://mjbeats.com.br/feed/', topico: 'Michael Jackson' },
            { id: 'nf_2', nome: 'MJ Culture', url: 'https://mjculture.com.br/', rss: 'https://mjculture.com.br/feed/', topico: 'Michael Jackson' },
            { id: 'nf_3', nome: 'Cartas para Michael', url: 'https://cartasparamichael.blogspot.com/', rss: 'https://cartasparamichael.blogspot.com/feeds/posts/default?alt=rss', topico: 'Michael Jackson' },
            { id: 'nf_4', nome: 'MJVibe', url: 'https://www.mjvibe.com/', rss: 'https://www.mjvibe.com/feed/', topico: 'Michael Jackson' }
        ],
        noticiasItens: [
            {
                id: 'ni_1',
                topico: 'Michael Jackson',
                fonte: 'MJ Beats',
                titulo: 'Hoje na HIStória: 39 anos do show da Bad World Tour em Brisbane (28/11/1987)',
                resumo: 'Relembre a passagem marcante da primeira turnê solo de Michael Jackson pela Austrália no Brisbane Entertainment Centre.',
                url: 'https://mjbeats.com.br/',
                data: '28/11/2026',
                salvo: false
            },
            {
                id: 'ni_2',
                topico: 'Michael Jackson',
                fonte: 'Cartas para Michael',
                titulo: 'Michael Jackson no Brasil: a história por trás da fotografia de fevereiro de 1996',
                resumo: 'Curadoria histórica relembra os bastidores das gravações no Rio de Janeiro e a recepção dos fãs brasileiros.',
                url: 'https://cartasparamichael.blogspot.com/',
                data: '28/11/2026',
                salvo: false
            },
            {
                id: 'ni_3',
                topico: 'Michael Jackson',
                fonte: 'MJVibe',
                titulo: 'MJ Charts Weekly (28 de novembro de 2026) — destaque para Thriller e This Is It',
                resumo: 'Acompanhamento semanal do desempenho do catálogo oficial nos charts globais às vésperas dos 44 anos de Thriller.',
                url: 'https://www.mjvibe.com/mj-charts-weekly-on-november-28-2026/',
                data: '28/11/2026',
                salvo: false
            },
            {
                id: 'ni_4',
                topico: 'Phil Collins / Clássicos',
                fonte: 'Arquivo Musical',
                titulo: 'Phil Collins revisita legado de shows históricos e família em entrevistas de 2026',
                resumo: 'Retrospectiva da carreira solo, os bastidores de Seriously, Live! em Berlim (1990) e sua discografia marcante.',
                url: 'https://en.wikipedia.org/wiki/Phil_Collins',
                data: '2026',
                salvo: false
            }
        ],
        eraAtiva: 'palco',
        modoDesempenho: false,
        config: {
            fundoGemini: true,
            galeriaCantores3D: true,
            capaAlbumFundo: true,
            frasesMotivacionais: true,
            tilt3D: true,
            particulasAzuis: true,
            youtubeModo: 'auto',
            perfilPadrao: 'pessoal',
            micDeviceId: '',
            micSens: 1.4,
            dmxInt: 1.2,
            dmxMasterVel: 1.0,
            dmxVel: 1.0,
            dmxLaserVel: 1.0,
            dmxCamVel: 1.0,
            dmxCoverVel: 1.0,
            dmxLidAngle: 0,
            dmxCoverFx: 'off',
            dmxCinematic: false,
            dmxDramatic: false,
            dmxScratchSfx: true,
            dmxAng: 28,
            dmxStrobe: 1.0,
            dmxStrobeVel: 1.0,
            dmxBass: 1.2,
            dmxCorCustom: '#38bdf8',
            dmxUsarCorCustom: false,
            dmxBpmDiv: 1,
            boFade: 0.6,
            boLevel: 0.04,
            dmxCanais: { beams: true, lasers: true, halos: true, prism: true, spectrum: true, strobe: true, lyrics: true, coverfx: true }
        },
        moodHoje: 'foco',
        gostoMusicalAtual: 'Pop anos 80, arranjos de teclado, grooves de baixo e shows ao vivo',
        generoMusicalAtivo: 'Pop',
        artistasMoonwalk: [
            { id: 'am_1', nome: 'Michael Jackson', estilo: 'Pop / R&B · Rei do Pop', fonte: 'https://mjbeats.com.br/', gif: 'https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyOWUwMjVmdjI5aTJzbjVqN2hsODkzOG5vbjBxZnlweTZyM2owNTk2diZlcD12MV9naWZzX3NlYXJjaCZjdD1n/fxpPSvdGnxfR6/200w.gif', fallback: 'img/mj-moonwalk.gif', marco: '29/11/1982 — Thriller' },
            { id: 'am_2', nome: 'Phil Collins', estilo: 'Pop Rock / Soft Rock', fonte: 'https://en.wikipedia.org/wiki/Phil_Collins', gif: 'https://media.tenor.com/hWCZEZkLJiEAAAAM/phil-collins-genesis.gif', fallback: 'img/phil-drums.gif', marco: '15/07/1990 — Seriously, Live! Berlim' },
            { id: 'am_3', nome: 'Whitney Houston', estilo: 'R&B / Soul', fonte: 'https://en.wikipedia.org/wiki/Whitney_Houston', gif: 'https://commons.wikimedia.org/wiki/Special:FilePath/Whitney_Houston_Welcome_Heroes_6.JPEG', fallback: 'img/perfil-fm.jpg', marco: 'Show histórico em São Paulo (1994)' }
        ],
        vistaTrello: 'quadro',
        listasTrello: {
            pessoal: [
                { id: 'fazer', nome: 'A Fazer', cor: '#ffd23d' },
                { id: 'andamento', nome: 'Em Andamento', cor: '#ff7a3d' },
                { id: 'concluido', nome: 'Concluído', cor: '#2ee6c5' }
            ],
            profissional: [
                { id: 'fazer', nome: 'Pesquisa / Pauta', cor: '#ffd23d' },
                { id: 'andamento', nome: 'Edição / Produção', cor: '#579dff' },
                { id: 'concluido', nome: 'Agendado / Publicado', cor: '#2ee6c5' }
            ]
        },
        aparencia: {
            ink: '#040714',
            panel: '#182030',
            trelloList: '#0d121d',
            accent: '#38bdf8',
            teal: '#2ee6c5',
            text: '#f2f0ea',
            radius: 12,
            colW: 292,
            gapBoard: 14,
            fontScale: 100,
            fontMain: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
            btnEstilo: 'c2',
            customCss: '/* Escreva seu CSS vanilla aqui — aplica ao vivo no JamLife! */\n/* Exemplo: .kanban-card:hover { transform: translateY(-2px); } */'
        },
        bancosPSR: [
            { slot: 1, nome: 'Grand Piano + Warm Pad', detalhes: 'Ballads / Introduções' },
            { slot: 2, nome: 'DX7 E.Piano + Chorus', detalhes: 'Pop 80s / Human Nature' },
            { slot: 3, nome: 'Analog Brass Section', detalhes: 'Funk / Michael Jackson' },
            { slot: 4, nome: 'Synth Strings + Saw Lead', detalhes: 'Billie Jean / Thriller' },
            { slot: 5, nome: 'Dark Prophet Pad', detalhes: 'Phil Collins / Atmosfera' },
            { slot: 6, nome: 'Hammond Organ Rotary', detalhes: 'Soul / Gospel / Rock' },
            { slot: 7, nome: 'Acordeon / Sanfona Live', detalhes: 'Repertório Regional / Banda' },
            { slot: 8, nome: 'Split Bass + Clavinet', detalhes: 'Groove / Funk ao vivo' }
        ]
    };

    /* ---------- EFEMÉRIDES VERIFICADAS PARA O CRONOGRAMA ---------- */
    const EFEMERIDES = [
        {
            dia: 28, mes: 11, ano: 1987,
            artista: 'Michael Jackson',
            titulo: 'Bad World Tour — Brisbane, Austrália (Brisbane Entertainment Centre)',
            tipo: 'Show',
            fonte: 'MJ Beats / Bad World Tour Archive',
            url: 'https://mjbeats.com.br/'
        },
        {
            dia: 29, mes: 11, ano: 1982,
            artista: 'Michael Jackson',
            titulo: 'Lançamento mundial de Thriller (29–30 de novembro de 1982, Epic Records)',
            tipo: 'Álbum',
            fonte: 'MJ Beats / MJ Culture',
            url: 'https://mjculture.com.br/'
        },
        {
            dia: 30, mes: 11, ano: 1996,
            artista: 'Michael Jackson',
            titulo: 'HIStory World Tour — Perth, Austrália (60.000 pessoas)',
            tipo: 'Show',
            fonte: 'Cartas para Michael',
            url: 'https://cartasparamichael.blogspot.com/'
        },
        {
            dia: 26, mes: 11, ano: 1991,
            artista: 'Michael Jackson',
            titulo: 'Lançamento do álbum Dangerous (Epic Records)',
            tipo: 'Álbum',
            fonte: 'MJ Beats',
            url: 'https://mjbeats.com.br/'
        },
        {
            dia: 26, mes: 11, ano: 1996,
            artista: 'Michael Jackson',
            titulo: 'HIStory World Tour — Adelaide, Austrália (30.000 pessoas)',
            tipo: 'Show',
            fonte: 'MJ Culture',
            url: 'https://mjculture.com.br/'
        },
        {
            dia: 9, mes: 12, ano: 1988,
            artista: 'Michael Jackson',
            titulo: 'Bad World Tour — Tokyo Dome, Tóquio, Japão',
            tipo: 'Show',
            fonte: 'MJ Beats',
            url: 'https://mjbeats.com.br/'
        },
        {
            dia: 15, mes: 7, ano: 1990,
            artista: 'Phil Collins',
            titulo: 'Seriously, Live! — Waldbühne, Berlim (performance histórica de Colours)',
            tipo: 'Show',
            fonte: 'Phil Collins Official',
            url: 'https://en.wikipedia.org/wiki/Phil_Collins'
        }
    ];

    const FONTES_CONFIANCE = [
        { nome: 'MJ Beats', desc: 'Maior comunidade em português sobre Michael Jackson desde 2002 (Hoje na HIStória, notícias e acervos).', url: 'https://mjbeats.com.br/', logo: 'img/mjbeats-logo.png', mono: '' },
        { nome: 'MJ Culture', desc: 'Pesquisas aprofundadas, artigos culturais e cronologia detalhada do Rei do Pop.', url: 'https://mjculture.com.br/', logo: '', mono: 'MJC' },
        { nome: 'Cartas para Michael', desc: 'Curadoria, traduções, fotografias históricas e bastidores de estúdio.', url: 'https://cartasparamichael.blogspot.com/', logo: '', mono: 'CPM' },
        { nome: 'MJVibe', desc: 'Cobertura internacional, charts semanais e lançamentos oficiais.', url: 'https://www.mjvibe.com/', logo: '', mono: 'MJV' }
    ];

    /* ---------- ESTADO GLOBAL ---------- */
    const salvo = carregarStorage() || {};
    let estado = Object.assign({}, ESTADO_INICIAL, salvo);
    estado.aparencia = Object.assign({}, ESTADO_INICIAL.aparencia, salvo.aparencia || {});
    estado.config = Object.assign({}, ESTADO_INICIAL.config, salvo.config || {});
    estado.listasTrello = Object.assign({}, ESTADO_INICIAL.listasTrello, salvo.listasTrello || {});
    if (!Array.isArray(estado.abasAbertas) || !estado.abasAbertas.length) estado.abasAbertas = ESTADO_INICIAL.abasAbertas.slice();
    if (!Array.isArray(estado.noticiasTopicos)) estado.noticiasTopicos = ESTADO_INICIAL.noticiasTopicos.slice();
    if (!Array.isArray(estado.noticiasFontes)) estado.noticiasFontes = ESTADO_INICIAL.noticiasFontes.slice();
    if (!Array.isArray(estado.noticiasItens)) estado.noticiasItens = ESTADO_INICIAL.noticiasItens.slice();
    if (!Array.isArray(estado.artistasMoonwalk)) estado.artistasMoonwalk = ESTADO_INICIAL.artistasMoonwalk.slice();
    if (!estado.moodHoje || !MOODS_DIA[estado.moodHoje]) estado.moodHoje = 'foco';
    if (!estado.generoMusicalAtivo) estado.generoMusicalAtivo = 'Pop';
    if (typeof estado.gostoMusicalAtual !== 'string') estado.gostoMusicalAtual = ESTADO_INICIAL.gostoMusicalAtual;
    if (!Array.isArray(estado.eventosProfissionais)) estado.eventosProfissionais = ESTADO_INICIAL.eventosProfissionais.slice();
    if (!Array.isArray(estado.anexosRepertorio)) estado.anexosRepertorio = ESTADO_INICIAL.anexosRepertorio.slice();
    if (!estado.decadaMusicalAtiva) estado.decadaMusicalAtiva = 'Anos 80';
    estado.destaquesMusicais = ESTADO_INICIAL.destaquesMusicais.slice();
    let perguntaAtualIdx = Math.floor(Math.random() * PERGUNTAS_PADRAO.length);
    let filtroPlanoCat = 'todos';
    let filtroEmailCat = 'Todas';
    let filtroPlanilhaCat = 'Todas';
    let filtroNoticiaTopico = 'Todos';
    let buscaNoticia = '';
    let resumoNoticiasIA = '';
    let quoteIdx = 0;
    let moodAltIdx = 0;
    let filtroMoonwalkArt = 'Todos';
    let navHist = [];
    let navHistIdx = -1;
    let navegandoHist = false;
    let dragCardId = null;

    /* Metrônomo Web Audio */
    let metroTimer = null;
    let metroAudioCtx = null;
    let metroBpm = 100;
    let metroCompasso = 4;
    let metroBeatAtual = 0;
    let tapTempos = [];
    let bancoPsrAtivo = 1;

    /* ---------- ELEMENTOS DOM ---------- */
    const $ = (sel) => document.querySelector(sel);
    const telaLanding = $('#tela-landing');
    const telaLogin = $('#tela-login');
    const loaderEl = $('#jamlife-loader');
    const telaSeletor = $('#tela-seletor');
    const appShell = $('#app-shell');
    const menuLateral = $('#menu-lateral');
    const menuBackdrop = $('#menu-backdrop');
    const menuNav = $('#menu-nav');
    const appMain = $('#app-main');
    const modalDialog = $('#modal-dialog');
    const modalTitulo = $('#modal-titulo');
    const modalCorpo = $('#modal-corpo');
    const toastContainer = $('#toast-container');

    /* ---------- TOAST E MODAL ---------- */
    /* ---------- EFEITOS DOS ARTISTAS (MOONWALK + PHIL COLLINS DRUM FILL) ---------- */
    const SVG_MJ_WALKER = `<span class="mj-walker" aria-hidden="true"><img src="${GIF_WEB.mj}" data-fallback="img/mj-moonwalk.gif" alt="" class="mj-walker-gif"></span>`;

    const SVG_PHIL_MINI = `<svg viewBox="0 0 64 56" width="40" height="34"><ellipse cx="32" cy="34" rx="20" ry="21" fill="#f3c6a5" stroke="#111" stroke-width="2.2"/><path d="M13 28 C14 14, 22 12, 24 18 C28 15, 36 15, 40 18 C42 12, 50 14, 51 28 C48 22, 43 21, 41 24 C36 20, 28 20, 23 24 C21 21, 16 22, 13 28 Z" fill="#6b4f3a"/><circle cx="24" cy="32" r="2.6" fill="#111"/><circle cx="40" cy="32" r="2.6" fill="#111"/><path d="M24 41 Q32 48 40 41" stroke="#111" stroke-width="2.4" fill="#fff" stroke-linecap="round"/><path d="M8 46 L22 38 M56 46 L42 38" stroke="#ffd23d" stroke-width="3" stroke-linecap="round"/></svg>`;

    function hidratarBotoesArtistas() {
        document.querySelectorAll('.t-mj').forEach((btn) => {
            if (!btn.querySelector('.btn-bg-gif')) {
                const labelTxt = btn.innerHTML;
                btn.innerHTML = `<img src="${GIF_WEB.mj}" data-fallback="img/mj-moonwalk.gif" alt="" class="btn-bg-gif" aria-hidden="true"><span class="btn-fg-label">${labelTxt}</span>`;
            }
        });
    }

    function dispararMoonwalkFX(frase = 'Shamone! ✦ Moonwalk ativado') {
        const layer = $('#stage-fx-layer');
        if (!layer) return;
        const el = document.createElement('div');
        el.className = 'fx-moonwalker';
        el.innerHTML = `<img src="${GIF_WEB.mj}" data-fallback="img/mj-moonwalk.gif" alt="" style="width:52px;height:36px;border-radius:8px;object-fit:cover;"><span>${esc(frase)}</span>`;
        layer.appendChild(el);
        setTimeout(() => el.remove(), 2300);
    }

    function tocarDrumFillPhil() {
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!metroAudioCtx) metroAudioCtx = new AC();
            if (metroAudioCtx.state === 'suspended') metroAudioCtx.resume();
            // Sequência inspirada na virada de tons de "In the Air Tonight"
            const notas = [195, 195, 165, 165, 138, 138, 112, 112, 92, 76];
            const tempos = [0, 0.14, 0.28, 0.42, 0.56, 0.70, 0.84, 0.98, 1.12, 1.28];
            const t0 = metroAudioCtx.currentTime + 0.02;
            notas.forEach((freq, i) => {
                const osc = metroAudioCtx.createOscillator();
                const gain = metroAudioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, t0 + tempos[i]);
                osc.frequency.exponentialRampToValueAtTime(freq * 0.52, t0 + tempos[i] + 0.16);
                gain.gain.setValueAtTime(0.28, t0 + tempos[i]);
                gain.gain.exponentialRampToValueAtTime(0.001, t0 + tempos[i] + 0.18);
                osc.connect(gain);
                gain.connect(metroAudioCtx.destination);
                osc.start(t0 + tempos[i]);
                osc.stop(t0 + tempos[i] + 0.19);
            });
        } catch (e) {
            // Sem áudio
        }
        const layer = $('#stage-fx-layer');
        if (layer) {
            const el = document.createElement('div');
            el.className = 'fx-phil-pop';
            el.innerHTML = `<img src="${GIF_WEB.phil}" data-fallback="img/phil-drums.gif" alt="" style="width:58px;height:46px;border-radius:10px;object-fit:cover;"><div><div>In the Air Tonight!</div><small class="muted">Vibe Berlin 1990 · Phil Collins</small></div>`;
            layer.appendChild(el);
            setTimeout(() => el.remove(), 2500);
        }
    }

    function mostrarLoaderTransicao(ms = 650, aoTerminar = null) {
        if (!loaderEl) { if (aoTerminar) aoTerminar(); return; }
        loaderEl.classList.remove('saindo');
        setTimeout(() => {
            if (aoTerminar) aoTerminar();
            loaderEl.classList.add('saindo');
        }, ms);
    }

    function obterDestaquesDoDia() {
        const hoje = new Date();
        const diaSeed = hoje.getFullYear() * 10000 + (hoje.getMonth() + 1) * 100 + hoje.getDate();
        const lista = estado.destaquesMusicais;
        const total = lista.length;
        const inicio = diaSeed % total;
        const selecionados = [];
        for (let i = 0; i < Math.min(3, total); i++) {
            selecionados.push(lista[(inicio + i) % total]);
        }
        const dataFmt = hoje.toLocaleDateString('pt-BR');
        return { itens: selecionados, dataFmt };
    }


    // === BUSCADOR OFICIAL / TOPIC YOUTUBE ===
    const CATALOGO_YT_OFICIAL_TOPIC = [
        { k: ['billie jean', 'michael jackson'], vid: '8GGcG--rAlA', canal: 'Michael Jackson - Topic' },
        { k: ['human nature', 'michael jackson'], vid: 'Qzr0FvjOc3A', canal: 'Michael Jackson - Topic' },
        { k: ['human nature'], vid: 'Qzr0FvjOc3A', canal: 'Michael Jackson - Topic' },
        { k: ['wanna be startin', 'michael jackson'], vid: 'bZ_FznnO2Io', canal: 'Michael Jackson (Bad Tour)' },
        { k: ['bad tour', 'brisbane'], vid: 'bZ_FznnO2Io', canal: 'Michael Jackson Official' },
        { k: ['history tour', 'auckland'], vid: 'T888XpC_kIA', canal: 'Michael Jackson Official' },
        { k: ['another day in paradise'], vid: 'qkDVozHVeM8', canal: 'Phil Collins - Topic' },
        { k: ['in the air tonight', 'montreux'], vid: 'KTBMmAd7CjY', canal: 'Phil Collins Official' },
        { k: ['in the air tonight'], vid: 'k76IEpNa_7Y', canal: 'Phil Collins - Topic' },
        { k: ['colours', 'phil collins'], vid: 'Zd4iAZvCHzE', canal: 'Phil Collins Official' },
        { k: ['i wanna dance with somebody'], vid: 'G_ghBq6JQ-I', canal: 'Whitney Houston - Topic' },
        { k: ['rosanna', 'toto'], vid: 'SGtVZgCYVgk', canal: 'TOTO - Topic' },
        { k: ['africa', 'toto'], vid: 'oh1SOD7E6mY', canal: 'TOTO - Topic' },
        { k: ['superstition', 'stevie wonder'], vid: 'FZeigvMA4go', canal: 'Stevie Wonder Official' },
        { k: ['silly love songs'], vid: 'w1-LNZi4ZGE', canal: 'Paul McCartney & Wings' },
        { k: ['while my guitar gently weeps'], vid: '3MC6s9HHonU', canal: 'Rock Hall Official' },
        { k: ['bad girl', 'madonna'], vid: 'WFYHnuYamiM', canal: 'Madonna Official' }
    ];

    function resolverCatalogoOficialLocal(texto) {
        const n = normalizar(texto);
        for (const item of CATALOGO_YT_OFICIAL_TOPIC) {
            if (item.k.every((parte) => n.includes(parte))) return item;
        }
        return null;
    }

    // === BUSCADOR DE VÍDEO OFICIAL (anti-cover) ===
    // 1) iTunes descobre o artista e a faixa ORIGINAIS (e a duração do áudio de estúdio);
    // 2) várias instâncias Piped/Invidious são consultadas em paralelo e os resultados são unidos;
    // 3) cada vídeo é pontuado: canal oficial/VEVO/"- Topic" do artista, título com a faixa,
    //    duração parecida com a original; covers, releituras, karaokê, remixes, Shorts etc. são punidos.
    // Devolve { vid, titulo, canal, score, alternativas[] } ou null quando nada confiável aparece
    // (melhor abrir a busca do YouTube do que tocar um cover).
    const RE_RUIDO_COVER = /\b(cover|covers|covered|covering|releitura|versao|version|acoustic|acustico|acustica|karaoke|instrumental|remix|remixed|rmx|slowed|reverb|sped up|speed up|nightcore|8d|tribute|tributo|homenagem|parody|parodia|reaction|react|reagindo|tutorial|aula|lesson|como tocar|how to play|cifra|chords|mashup|medley|lofi|lo fi|unplugged|sing along|backing track|playback|midi|orchestral|orquestra|orchestra|fingerstyle|ukulele|metal|bossa|jazz|remake|bootleg|fan made|fanmade|ai|8 bit|8bit|music box|lullaby|reversed|bass boosted|1 hour|10 hours|shorts|piano|guitar|violao|bateria|drum|bass|violin|sax|saxofone|cello|flauta|flute|banda marcial|coral|choir|a cappella|acapella|cantando|singing|kids|infantil|vocal only|vocals only|stems|isolated)\b/;
    const RE_AO_VIVO = /\b(live|ao vivo|en vivo|concert|concerto|tour|show|performance|festival|montreux|wembley|unplugged|mtv|sessions?)\b/;
    const PALAVRAS_CANAL_GENERICAS = /\b(vevo|topic|official|oficial|music|musica|tv|channel|canal|records|recordings|band)\b/g;

    const YT_HOSTS_PIPED = [
        'https://pipedapi.kavin.rocks',
        'https://pipedapi.adminforge.de',
        'https://api.piped.private.coffee',
        'https://pipedapi.leptons.xyz',
        'https://pipedapi.r4fo.com',
        'https://pipedapi.nosebs.ru',
        'https://piped-api.lunar.icu'
    ];
    const YT_HOSTS_INVIDIOUS = [
        'https://inv.nadeko.net',
        'https://invidious.nerdvpn.de',
        'https://yewtu.be',
        'https://invidious.f5.si',
        'https://iv.melmac.space',
        'https://invidious.privacyredirect.com',
        'https://inv.tux.pizza'
    ];
    const HOST_OK_KEY = 'jamlife_yt_host_ok';
    const cacheBuscaOficial = new Map();
    let hostsInvidiousDescobertos = null;

    const normBusca = (str) => normalizar(str || '').replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const tokensDe = (str) => normBusca(str).split(' ').filter((w) => w.length >= 2);

    async function fetchJsonTimeout(url, ms = 3200) {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tmr = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
        try {
            const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
            if (!res.ok) return null;
            return await res.json();
        } catch (e) {
            return null;
        } finally {
            if (tmr) clearTimeout(tmr);
        }
    }

    // Lista viva de instâncias Invidious com API + CORS liberado (as fixas morrem com frequência)
    async function descobrirHostsInvidious() {
        if (hostsInvidiousDescobertos) return hostsInvidiousDescobertos;
        hostsInvidiousDescobertos = [];
        const lista = await fetchJsonTimeout('https://api.invidious.io/instances.json?sort_by=health', 2500);
        if (Array.isArray(lista)) {
            hostsInvidiousDescobertos = lista
                .filter((par) => Array.isArray(par) && par[1] && par[1].type === 'https' && par[1].api && par[1].cors)
                .map((par) => String(par[1].uri || '').replace(/\/$/, ''))
                .filter(Boolean)
                .slice(0, 6);
        }
        return hostsInvidiousDescobertos;
    }

    // Artista + faixa originais (rejeita karaokê, tributos e covers que o iTunes também vende)
    async function descobrirFaixaOriginal(termo, artistaHint) {
        const data = await fetchJsonTimeout(`https://itunes.apple.com/search?term=${encodeURIComponent(termo)}&entity=song&limit=15`, 2400);
        const results = Array.isArray(data?.results) ? data.results : [];
        const qTokens = tokensDe(termo);
        const nHint = normBusca(artistaHint);
        let melhor = null;
        results.forEach((r, i) => {
            if (!r || !r.artistName || !r.trackName) return;
            const ia = normBusca(r.artistName);
            const it = normBusca(r.trackName);
            const ic = normBusca(r.collectionName);
            // Palavras de cover/karaokê que NÃO estão na busca (ex.: "Piano Man" continua válido)
            const extra = [...tokensDe(ia), ...tokensDe(it), ...tokensDe(ic)].filter((w) => !qTokens.includes(w)).join(' ');
            if (/\b(karaoke|tribute|tributo|cover|covers|covered|lullaby|kids|piano|instrumental|8 bit|music box|made famous|in the style of|originally performed)\b/.test(extra)) return;
            const alvo = new Set([...tokensDe(ia), ...tokensDe(it)]);
            const hits = qTokens.filter((w) => alvo.has(w)).length;
            const cobertura = qTokens.length ? hits / qTokens.length : 0;
            const nomeFaixaNaBusca = tokensDe(it).every((w) => qTokens.includes(w));
            if (nHint && !(ia.includes(nHint) || nHint.includes(ia))) return;
            const score = cobertura * 100 + (nomeFaixaNaBusca ? 40 : 0) - i * 2;
            if (cobertura >= 0.5 && (!melhor || score > melhor.score)) {
                melhor = { score, artista: r.artistName, faixa: r.trackName, duracao: Math.round((r.trackTimeMillis || 0) / 1000) };
            }
        });
        return melhor;
    }

    async function consultarFontesYT(qBusca) {
        let hostOk = '';
        try { hostOk = localStorage.getItem(HOST_OK_KEY) || ''; } catch (e) {}
        const extras = await Promise.race([descobrirHostsInvidious(), new Promise((r) => setTimeout(() => r([]), 900))]);
        const invidious = [...new Set([...YT_HOSTS_INVIDIOUS, ...(extras || [])])];
        const fontes = [
            ...YT_HOSTS_PIPED.map((host) => ({ host, tipo: 'piped' })),
            ...invidious.map((host) => ({ host, tipo: 'inv' }))
        ].sort((a, b) => (b.host === hostOk) - (a.host === hostOk));

        const buscarEm = async ({ host, tipo }) => {
            if (tipo === 'piped') {
                const data = await fetchJsonTimeout(`${host}/search?q=${encodeURIComponent(qBusca)}&filter=videos`, 3200);
                const items = Array.isArray(data?.items) ? data.items : [];
                if (!items.length) throw new Error('vazio');
                return items.map((it) => {
                    const m = String(it.url || '').match(/v=([a-zA-Z0-9_-]{11})/);
                    return { vid: m ? m[1] : '', titulo: it.title || '', canal: it.uploaderName || '', duracao: Number(it.duration) || 0, short: Boolean(it.isShort), verificado: Boolean(it.uploaderVerified), host };
                });
            }
            const items = await fetchJsonTimeout(`${host}/api/v1/search?q=${encodeURIComponent(qBusca)}&type=video`, 3200);
            if (!Array.isArray(items) || !items.length) throw new Error('vazio');
            return items.filter((it) => !it.type || it.type === 'video').map((it) => ({
                vid: it.videoId || '', titulo: it.title || '', canal: it.author || '', duracao: Number(it.lengthSeconds) || 0,
                short: Boolean(it.isShort) || (Number(it.lengthSeconds) > 0 && Number(it.lengthSeconds) < 61), verificado: Boolean(it.authorVerified), host
            }));
        };

        // Junta as 2 primeiras fontes que responderem (ou o que houver em 4,5s) para não depender de uma instância só
        return new Promise((resolve) => {
            const vistos = new Map();
            let respostas = 0;
            let pendentes = fontes.length;
            let fim = false;
            const finalizar = () => {
                if (fim) return;
                fim = true;
                resolve([...vistos.values()]);
            };
            setTimeout(finalizar, 4500);
            fontes.forEach((f) => {
                buscarEm(f).then((lista) => {
                    if (fim) return;
                    lista.forEach((c) => { if (c.vid && !vistos.has(c.vid)) vistos.set(c.vid, c); });
                    respostas++;
                    if (respostas === 1) { try { localStorage.setItem(HOST_OK_KEY, f.host); } catch (e) {} }
                    if (respostas >= 2) finalizar();
                }).catch(() => {}).finally(() => {
                    pendentes--;
                    if (pendentes <= 0 || (respostas >= 1 && pendentes <= fontes.length - 6)) finalizar();
                });
            });
        });
    }

    async function buscarVideoOficialOuTopic(query, artista = '') {
        const artistaLimpoIn = (artista && artista !== 'YouTube' && artista !== 'Vitrola Audio-Technica') ? artista : '';
        const termoBase = `${artistaLimpoIn && !normBusca(query).includes(normBusca(artistaLimpoIn)) ? artistaLimpoIn + ' ' : ''}${query}`.trim();
        if (!termoBase) return null;
        const local = resolverCatalogoOficialLocal(termoBase);
        if (local) return { ...local, score: 999, alternativas: [] };

        const chaveCache = normBusca(termoBase);
        if (cacheBuscaOficial.has(chaveCache)) return cacheBuscaOficial.get(chaveCache);

        const nQuery = normBusca(termoBase);
        const original = await descobrirFaixaOriginal(termoBase, artistaLimpoIn).catch(() => null);
        const canonArtista = normBusca(original?.artista || artistaLimpoIn);
        const canonFaixa = normBusca(original?.faixa || query);
        const duracaoOriginal = original?.duracao || 0;
        const tokensArtista = tokensDe(canonArtista).filter((w) => !['the', 'and', 'os', 'as', 'de', 'da', 'do'].includes(w));
        const tokensFaixa = tokensDe(canonFaixa.replace(/\b(feat|ft|featuring|with)\b.*$/, ''));
        // Palavras "de ruído" que fazem parte do nome real da música/artista ou da busca não contam (ex.: "While My GUITAR Gently Weeps")
        const permitidas = new Set([...tokensArtista, ...tokensFaixa, ...tokensDe(termoBase)]);
        const semPermitidas = (txt) => normBusca(txt).split(' ').filter((w) => !permitidas.has(w)).join(' ');
        // Só conta como "o usuário pediu live/cover" se a palavra não fizer parte do nome real da música
        const pedidoExtra = nQuery.split(' ').filter((w) => !tokensArtista.includes(w) && !tokensFaixa.includes(w)).join(' ');
        const querLive = RE_AO_VIVO.test(pedidoExtra);
        const querVersao = RE_RUIDO_COVER.test(pedidoExtra);

        const pontuar = (c) => {
            const canalN = normBusca(c.canal);
            const tituloN = normBusca(c.titulo);
            const canalBase = canalN.replace(PALAVRAS_CANAL_GENERICAS, ' ').replace(/\s+/g, ' ').trim();
            const restoTitulo = semPermitidas(c.titulo);
            let pts = 0;

            // Shorts e vídeos gigantes (compilações, 1 hora, loops)
            if (c.short || (c.duracao > 0 && c.duracao < 61)) pts -= 400;
            if (!querLive && c.duracao > 900) pts -= 200;

            // Covers, releituras, karaokê, acústicos, remixes, tutoriais...
            if (!querVersao) {
                if (RE_RUIDO_COVER.test(restoTitulo)) pts -= 420;
                if (RE_RUIDO_COVER.test(semPermitidas(c.canal))) pts -= 180;
                // "Billie Jean by Fulano" (Fulano ≠ artista) é cover
                const by = tituloN.match(/\bby ([a-z0-9 ]+)$/);
                if (by && tokensArtista.length && !tokensArtista.some((w) => by[1].includes(w))) pts -= 260;
            }
            if (!querLive && RE_AO_VIVO.test(restoTitulo)) pts -= 110;

            // O artista original precisa estar no canal ou no título
            const canalEhArtista = tokensArtista.length > 0 && tokensArtista.every((w) => canalBase.includes(w));
            const canalParcial = tokensArtista.length > 0 && tokensArtista.some((w) => canalBase.split(' ').includes(w));
            const tituloTemArtista = tokensArtista.length > 0 && tokensArtista.every((w) => tituloN.includes(w));
            if (tokensArtista.length) {
                if (canalEhArtista) pts += 190;
                else if (tituloTemArtista) pts += 80;
                else if (canalParcial) pts += 40;
                else pts -= 280;
            }

            // Nome da faixa
            if (tokensFaixa.length) {
                const ratio = tokensFaixa.filter((w) => tituloN.includes(w)).length / tokensFaixa.length;
                if (ratio >= 0.99) pts += 130;
                else if (ratio >= 0.6) pts += 50;
                else pts -= 160;
            }

            // Selos de canal oficial (só valem se o canal for do próprio artista: "Outro - Topic" é cover)
            const ehTopic = /\btopic$/.test(canalN);
            const ehVevo = /vevo$/.test(canalN.replace(/\s/g, ''));
            if (ehTopic) pts += canalEhArtista || !tokensArtista.length ? 160 : -200;
            if (ehVevo) pts += canalEhArtista || tituloTemArtista || !tokensArtista.length ? 170 : -120;
            if (c.verificado && canalEhArtista) pts += 60;
            if (/\b(official music video|official video|clipe oficial|video oficial|videoclipe oficial)\b/.test(tituloN)) pts += 140;
            else if (/\b(official audio|audio oficial|official visualizer|official lyric video|lyric video oficial)\b/.test(tituloN)) pts += 110;

            // Duração parecida com a gravação de estúdio
            if (duracaoOriginal > 0 && c.duracao > 0) {
                const diff = Math.abs(c.duracao - duracaoOriginal);
                if (diff <= 20) pts += 70;
                else if (diff <= 60) pts += 25;
                else if (!querLive && c.duracao > duracaoOriginal * 1.6) pts -= 90;
            }
            if (nQuery.length >= 4 && `${canalN} ${tituloN}`.includes(nQuery)) pts += 30;
            return pts;
        };

        const base = canonArtista && canonFaixa ? `${canonArtista} ${canonFaixa}` : termoBase;
        const queries = querLive || querVersao
            ? [termoBase]
            : [`${base} official music video`, `${base} official audio`];

        const todos = new Map();
        for (const q of queries) {
            const lista = await consultarFontesYT(q);
            lista.forEach((c) => { if (!todos.has(c.vid)) todos.set(c.vid, { ...c, score: pontuar(c) }); });
            const melhorAgora = [...todos.values()].sort((a, b) => b.score - a.score)[0];
            if (melhorAgora && melhorAgora.score >= 300) break; // clipe/áudio oficial do artista: não precisa da 2ª busca
        }

        const ordenados = [...todos.values()].sort((a, b) => b.score - a.score);
        const confiaveis = ordenados.filter((c) => c.score >= 60);
        let resultado = null;
        if (confiaveis.length) {
            const [top, ...resto] = confiaveis;
            resultado = { vid: top.vid, titulo: top.titulo, canal: top.canal, score: top.score, alternativas: resto.slice(0, 5).map((c) => c.vid) };
        }
        if (resultado || ordenados.length) cacheBuscaOficial.set(chaveCache, resultado);
        return resultado;
    }
    // === /BUSCADOR OFICIAL ===

    function extrairYoutubeId(url) {
        const m = String(url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
        return m ? m[1] : '';
    }

    function ehAmbienteEmbedRestrito() {
        try {
            return !location.protocol.startsWith('http') || location.origin === 'null' || window.self !== window.top;
        } catch (e) {
            return true;
        }
    }

    function montarUrlEmbedYT(vid, inicio = 0) {
        let base = `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`;
        if (inicio > 1) base += `&start=${Math.floor(inicio)}`;
        try {
            if (location.protocol.startsWith('http') && location.origin && location.origin !== 'null') {
                return `${base}&origin=${encodeURIComponent(location.origin)}`;
            }
        } catch (e) {}
        return base;
    }

    function construirHtmlPlayerYT({ vid = '', query = '', titulo = 'Vídeo YouTube', compact = false, inicio = 0, erro = '' } = {}) {
        const ytWatchUrl = vid
            ? `https://www.youtube.com/watch?v=${vid}${inicio > 1 ? `&t=${Math.floor(inicio)}s` : ''}`
            : `https://www.youtube.com/results?search_query=${encodeURIComponent((query || titulo) + ' official')}`;
        const modo = estado.config?.youtubeModo || 'auto';
        // Aberto via file:// (ou dentro de outro iframe) o YouTube recusa o player com "Erro 153":
        // no modo automático mostramos a capa + botão em vez de um player quebrado.
        const usarCapaPrimeiro = !vid || Boolean(erro) || modo === 'externo' || (modo === 'auto' && ehAmbienteEmbedRestrito());

        if (!usarCapaPrimeiro && vid) {
            return `
                <div class="video-embed-wrap">
                    <iframe src="${montarUrlEmbedYT(vid, inicio)}" data-yt-monitor="${esc(vid)}" data-yt-titulo="${esc(titulo)}" data-yt-compact="${compact ? '1' : ''}" title="${esc(titulo)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                </div>
                <div class="yt-fallback-strip">
                    <span class="muted">Se o YouTube restringir a incorporação deste vídeo:</span>
                    <a href="${esc(ytWatchUrl)}" target="_blank" rel="noopener noreferrer" class="btn o1 btn-sm">Abrir no YouTube ↗</a>
                </div>
            `;
        }

        const thumb = vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : 'img/banner-fm.jpg';
        return `
            <div class="yt-smart-card ${compact ? 'compact' : ''}">
                <img src="${esc(thumb)}" alt="${esc(titulo)}" class="yt-smart-thumb" onerror="this.style.opacity='0.25'">
                <div class="yt-smart-overlay">
                    <span class="yt-smart-badge${erro ? ' yt-smart-badge-erro' : ''}">${erro ? esc(erro) : (vid ? 'YouTube HD · Reprodução Direta' : 'Busca no YouTube')}</span>
                    <strong class="yt-smart-title">${esc(titulo)}</strong>
                    <div class="yt-smart-actions">
                        <a href="${esc(ytWatchUrl)}" target="_blank" rel="noopener noreferrer" class="btn c4 btn-sm">${ICO.play} ${vid ? 'Abrir no YouTube ↗' : 'Buscar no YouTube ↗'}</a>
                        ${vid && !erro && !ehAmbienteEmbedRestrito() ? `<button type="button" class="btn o1 btn-sm" data-forcar-embed-yt="${esc(vid)}" data-forcar-titulo="${esc(titulo)}">Tentar Player Aqui</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    function ligarBotaoForcarEmbed(container) {
        if (!container) return;
        const btn = container.querySelector('[data-forcar-embed-yt]');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const vid = btn.dataset.forcarEmbedYt;
            const tit = btn.dataset.forcarTitulo || 'YouTube';
            const ytWatchUrl = `https://www.youtube.com/watch?v=${vid}`;
            container.innerHTML = `
                <div class="video-embed-wrap">
                    <iframe src="${montarUrlEmbedYT(vid)}" data-yt-monitor="${esc(vid)}" data-yt-titulo="${esc(tit)}" title="${esc(tit)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                </div>
                <div class="yt-fallback-strip">
                    <span class="muted">Bloqueado pela gravadora ou preview?</span>
                    <a href="${esc(ytWatchUrl)}" target="_blank" rel="noopener noreferrer" class="btn o1 btn-sm">Abrir no YouTube ↗</a>
                </div>
            `;
        });
    }

    // === MONITOR DE ERROS DO YOUTUBE ===
    // Vídeo removido/privado (100), incorporação bloqueada pela gravadora (101/150) ou configuração
    // inválida do player (153, típico de file://) deixavam uma tela preta com "Vídeo indisponível".
    // Agora o player avisa o erro pela IFrame API e é trocado por um cartão com link direto.
    const YT_MSG_ERRO = {
        2: 'Link do vídeo inválido',
        5: 'O navegador não conseguiu reproduzir este vídeo',
        100: 'Vídeo removido ou privado',
        101: 'A gravadora só permite tocar no YouTube',
        150: 'A gravadora só permite tocar no YouTube',
        152: 'Vídeo indisponível fora do YouTube',
        153: 'O YouTube recusou o player (abra pelo servidor local)'
    };
    const ehOrigemYT = (origem) => /^https:\/\/www\.youtube(-nocookie)?\.com$/.test(origem || '');
    function lerMensagemYT(e) {
        if (!ehOrigemYT(e.origin)) return null;
        let data = e.data;
        if (typeof data === 'string') {
            try { data = JSON.parse(data); } catch (err) { return null; }
        }
        return data && typeof data === 'object' ? data : null;
    }
    function handshakeYT(ifr, id = 'jamlife') {
        const enviar = () => {
            if (!ifr.isConnected || !ifr.contentWindow) return;
            try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id, channel: 'widget' }), '*'); } catch (e) {}
        };
        enviar();
        setTimeout(enviar, 600);
        setTimeout(enviar, 1800);
    }
    // 'load' não borbulha, mas é capturável no document: cobre todo iframe criado por innerHTML
    document.addEventListener('load', (e) => {
        const t = e.target;
        if (t && t.tagName === 'IFRAME' && t.dataset && t.dataset.ytMonitor) handshakeYT(t, 'mini');
    }, true);
    window.addEventListener('message', (e) => {
        const data = lerMensagemYT(e);
        if (!data || data.event !== 'onError') return;
        const ifr = Array.from(document.querySelectorAll('iframe[data-yt-monitor]')).find((f) => f.contentWindow === e.source);
        if (!ifr) return;
        const codigo = Number(data.info);
        const wrap = ifr.closest('.video-embed-wrap');
        const alvo = wrap && wrap.parentElement;
        if (!alvo) return;
        alvo.innerHTML = construirHtmlPlayerYT({
            vid: ifr.dataset.ytMonitor,
            titulo: ifr.dataset.ytTitulo || 'YouTube',
            compact: Boolean(ifr.dataset.ytCompact),
            erro: YT_MSG_ERRO[codigo] || 'Vídeo indisponível no player embutido'
        });
    });

    const cacheCapasAlbum = {};
    // === COR AMBIENTE DO ÁLBUM ===
    // Lê a cor dominante da capa (precisa de CORS: capas do iTunes funcionam; thumbs do YouTube não)
    // e tinge o sistema inteiro via --amb-rgb / --amb-rgb-2. Sem CORS, mantém o azul padrão.
    const cacheCorCapa = {};
    function hslParaRgb(h, s, l) {
        const k = (n) => (n + h / 30) % 12;
        const a = s * Math.min(l, 1 - l);
        const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
        return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
    }
    function rgbParaHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const l = (max + min) / 2;
        const d = max - min;
        if (!d) return [0, 0, l];
        const s = d / (1 - Math.abs(2 * l - 1));
        let h;
        if (max === r) h = ((g - b) / d) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        return [(h * 60 + 360) % 360, s, l];
    }
    let corAmbienteAtual = ['56, 189, 248', '37, 99, 235'];
    // Cores dominantes de um bloco de pixels RGBA (faixas de matiz ponderadas por saturação)
    function coresDominantes(px) {
        const faixas = Array.from({ length: 12 }, () => ({ peso: 0, h: 0, s: 0 }));
        for (let i = 0; i < px.length; i += 4) {
            const [h, s, l] = rgbParaHsl(px[i], px[i + 1], px[i + 2]);
            if (l < 0.08 || l > 0.94 || s < 0.18) continue;
            const peso = s * (1 - Math.abs(l - 0.5));
            const f = faixas[Math.floor(h / 30) % 12];
            f.peso += peso; f.h += h * peso; f.s += s * peso;
        }
        const ord = faixas.filter((f) => f.peso > 0).sort((a, b) => b.peso - a.peso);
        if (!ord.length) return null;
        const corDe = (f, l) => hslParaRgb(f.h / f.peso, Math.max(0.55, Math.min(0.95, f.s / f.peso)), l);
        const c1 = corDe(ord[0], 0.6);
        const c2 = ord[1] && ord[1].peso > ord[0].peso * 0.25
            ? corDe(ord[1], 0.5)
            : hslParaRgb((ord[0].h / ord[0].peso + 35) % 360, 0.7, 0.45);
        return [c1, c2];
    }
    function aplicarCorAmbiente(rgb1, rgb2) {
        corAmbienteAtual = [rgb1.join(', '), rgb2.join(', ')];
        const root = document.documentElement.style;
        root.setProperty('--amb-rgb', rgb1.join(', '));
        root.setProperty('--amb-rgb-2', rgb2.join(', '));
    }
    function aplicarCorAmbienteDaCapa(url) {
        if (!url || estado.modoDesempenho) return;
        if (cacheCorCapa[url]) { aplicarCorAmbiente(...cacheCorCapa[url]); return; }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            try {
                const tam = 24;
                const cv = document.createElement('canvas');
                cv.width = tam; cv.height = tam;
                const ctx = cv.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(img, 0, 0, tam, tam);
                const px = ctx.getImageData(0, 0, tam, tam).data;
                const cores = coresDominantes(px);
                if (!cores) return;
                const [c1, c2] = cores;
                cacheCorCapa[url] = [c1, c2];
                aplicarCorAmbiente(c1, c2);
            } catch (e) { /* imagem sem CORS: mantém a cor atual */ }
        };
        img.src = url;
    }

    async function atualizarFundoCapaAlbum(tituloVideo = '', artistaHint = '', vid = '') {
        if (estado.modoDesempenho || (estado.config && estado.config.capaAlbumFundo === false)) return;
        const tituloBruto = String(tituloVideo || '').trim();
        if (!tituloBruto) return;

        // Limpa ruídos de título de vídeo do YouTube para buscar o álbum exato
        const limpo = tituloBruto
            .replace(/\([^)]*(?:live|official|video|4k|hd|montreux|berlin|tour|stereo|remaster|brisbane|auckland|snl|sesame|rock hall)[^)]*\)/gi, ' ')
            .replace(/\[[^\]]*\]/g, ' ')
            .replace(/[—–|·]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        const termoBusca = (artistaHint && !normalizar(limpo).includes(normalizar(artistaHint)))
            ? `${artistaHint} ${limpo}`.trim()
            : limpo;

        const aplicarCapaNoFundo = (imgUrl, albumNome, artistaNome) => {
            const blurEl = $('#album-bg-blur');
            const coverEl = $('#album-bg-cover');
            const titleEl = $('#album-bg-title');
            const labelEl = $('#album-bg-label');
            if (!coverEl || !imgUrl) return;
            if (blurEl) blurEl.src = imgUrl;
            coverEl.src = imgUrl;
            if (labelEl) labelEl.textContent = artistaNome ? `ÁLBUM · ${artistaNome.toUpperCase()}` : 'CAPA DO ÁLBUM';
            if (titleEl) titleEl.textContent = albumNome || tituloBruto;
            document.body.classList.add('modo-capa-album');
            aplicarCorAmbienteDaCapa(imgUrl);
        };

        if (cacheCapasAlbum[termoBusca]) {
            const c = cacheCapasAlbum[termoBusca];
            aplicarCapaNoFundo(c.img, c.album, c.artista);
            return;
        }

        // Busca real da capa oficial do álbum pelo título do vídeo via iTunes Search API
        try {
            const resp = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(termoBusca)}&entity=song&limit=1`);
            if (resp.ok) {
                const data = await resp.json();
                const hit = data && data.results && data.results[0];
                if (hit && hit.artworkUrl100) {
                    const hdCover = hit.artworkUrl100.replace(/\d+x\d+bb/, '600x600bb');
                    const albumNome = hit.collectionName || hit.trackName || tituloBruto;
                    const artistaNome = hit.artistName || artistaHint || '';
                    cacheCapasAlbum[termoBusca] = { img: hdCover, album: albumNome, artista: artistaNome };
                    aplicarCapaNoFundo(hdCover, albumNome, artistaNome);
                    return;
                }
            }
        } catch (e) {}

        // Fallback offline/sem resultado: usa a capa HD do próprio vídeo do YouTube
        if (vid) {
            const ytThumb = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
            aplicarCapaNoFundo(ytThumb, tituloBruto, artistaHint);
        }
    }

    function limparFundoCapaAlbum() {
        document.body.classList.remove('modo-capa-album');
    }

    function abrirPlayerDestaque(item) {
        const vid = item.videoId || extrairYoutubeId(item.url);
        atualizarFundoCapaAlbum(item.titulo, item.artista || '', vid);
        abrirModal(item.titulo, `
            <div id="modal-yt-stage">${construirHtmlPlayerYT({ vid, query: item.titulo, titulo: item.titulo })}</div>
            <p style="font-size:0.88rem;margin-top:10px;">${esc(item.curiosidade)}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:8px;">
                <span class="pill pill-teal">${esc(item.qualidade || 'HD')} · ${esc(item.fonte || 'YouTube')}</span>
                <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="btn c4 btn-sm">${ICO.play} Abrir em Qualidade Máxima ↗</a>
            </div>
        `);
        ligarBotaoForcarEmbed($('#modal-yt-stage'));
    }

    function mostrarToast(msg, tipo = 'ok') {
        const el = document.createElement('div');
        el.className = `toast ${tipo === 'erro' ? 'erro' : tipo === 'aviso' ? 'aviso' : ''}`;
        el.textContent = msg;
        toastContainer.appendChild(el);
        setTimeout(() => el.remove(), 4200);
    }

    function abrirModal(titulo, html) {
        modalTitulo.textContent = titulo;
        modalCorpo.innerHTML = html;
        if (typeof modalDialog.showModal === 'function') {
            modalDialog.showModal();
        } else {
            modalDialog.setAttribute('open', 'true');
        }
    }

    function fecharModal() {
        if (typeof modalDialog.close === 'function' && modalDialog.open) {
            modalDialog.close();
        } else {
            modalDialog.removeAttribute('open');
        }
    }

    /* ---------- NOTIFICAÇÕES PWA ---------- */
    function atualizarStatusNotif() {
        const txt = $('#txt-notif-status');
        if (!txt) return;
        if (!('Notification' in window)) {
            txt.textContent = 'Alertas no app (sem Push)';
        } else if (Notification.permission === 'granted') {
            txt.textContent = 'Notificações PWA ativas';
        } else if (Notification.permission === 'denied') {
            txt.textContent = 'Notificações bloqueadas';
        } else {
            txt.textContent = 'Ativar notificações PWA';
        }
    }

    function pedirPermissaoNotificacao() {
        if (!('Notification' in window)) {
            mostrarToast('Notificações nativas funcionam no localserver/PWA; aqui usaremos alertas visuais.', 'aviso');
            return;
        }
        Notification.requestPermission().then((perm) => {
            atualizarStatusNotif();
            if (perm === 'granted') {
                dispararNotificacao('JamLife', 'Notificações de lembretes ativadas com sucesso!');
            } else {
                mostrarToast('Permissão não concedida. Os alertas continuarão aparecendo na tela.', 'aviso');
            }
        }).catch(() => {
            mostrarToast('Rode em localserver (http://localhost:8080) para ativar notificações nativas.', 'aviso');
        });
    }

    function dispararNotificacao(titulo, corpo) {
        mostrarToast(`${titulo}: ${corpo}`, 'ok');
        if ('Notification' in window && Notification.permission === 'granted') {
            try {
                new Notification(titulo, { body: corpo, icon: 'img/perfil-fm.jpg' });
            } catch (err) {
                // Fallback já exibido via toast
            }
        }
    }

    /* ---------- LOGIN ---------- */
    function renderPerguntaLogin() {
        const p = PERGUNTAS_PADRAO[perguntaAtualIdx];
        $('#login-pergunta-num').textContent = `Pergunta #${p.id} de ${PERGUNTAS_PADRAO.length}`;
        $('#login-pergunta-texto').textContent = p.texto;
        const input = $('#login-resposta');
        input.value = '';
        input.placeholder = p.id === 1 || p.id === 5 ? '...' : 'Digite sua resposta...';
        $('#login-feedback').textContent = '';
        $('#login-feedback').className = 'feedback-msg';
    }

    function validarRespostaLogin(pergunta, entrada) {
        const norm = normalizar(entrada);
        if (!norm) return false;

        if (pergunta.tipo === 'tres_anos_mj') {
            const anosEncontrados = new Set();
            const matches = norm.match(/\b(19\d{2}|20\d{2})\b/g) || [];
            matches.forEach((a) => {
                if (pergunta.anosValidos.includes(a)) anosEncontrados.add(a);
            });
            return anosEncontrados.size >= 3;
        }

        const custom = normalizar(estado.respostasCustom?.[pergunta.id] || '');
        if (custom && (norm === custom || norm.includes(custom))) return true;

        return pergunta.respostas.some((r) => {
            const rn = normalizar(r);
            return norm === rn || norm.includes(rn);
        });
    }

    function abrirModalBancoRespostas() {
        const resp1 = estado.respostasCustom?.[1] || '';
        abrirModal(`Banco de Perguntas (${PERGUNTAS_PADRAO.length})`, `
            <p class="muted">As ${PERGUNTAS_PADRAO.length} perguntas do seu banco já estão ativas. Você pode filtrar, testar qualquer uma ou definir uma resposta personalizada para a #1:</p>
            <div class="campo-grupo">
                <label for="cfg-resp-1">Resposta personalizada para a #1 ("Free speech is a fundamental human right, but not in...")</label>
                <input type="text" id="cfg-resp-1" class="campo-texto" value="${esc(resp1)}" placeholder="Ex.: South Africa">
            </div>
            <div class="campo-grupo">
                <input type="search" id="filtro-banco-perguntas" class="campo-texto" placeholder="Filtrar nas ${PERGUNTAS_PADRAO.length} perguntas (ex.: Phil, Michael, Brasil, 1985)...">
            </div>
            <div id="lista-banco-perguntas" class="lista-itens" style="max-height:320px;overflow-y:auto;padding-right:4px;">
                ${PERGUNTAS_PADRAO.map((p, idx) => `
                    <div class="item-linha item-banco-q" data-q-busca="${esc(normalizar(p.texto + ' ' + p.dica))}">
                        <div>
                            <strong>#${p.id} · ${esc(p.texto)}</strong>
                            <p class="muted" style="font-size:0.8rem;margin-top:4px;">${esc(p.dica)}</p>
                        </div>
                        <button type="button" class="btn o1 btn-sm" data-usar-pergunta="${idx}">Usar</button>
                    </div>
                `).join('')}
            </div>
            <button type="button" id="btn-salvar-banco" class="btn c3 btn-full" style="margin-top:10px;">Salvar resposta personalizada</button>
        `);
        const filtroEl = $('#filtro-banco-perguntas');
        if (filtroEl) {
            filtroEl.addEventListener('input', () => {
                const q = normalizar(filtroEl.value);
                document.querySelectorAll('.item-banco-q').forEach((row) => {
                    row.style.display = !q || (row.dataset.qBusca || '').includes(q) ? '' : 'none';
                });
            });
        }
        document.querySelectorAll('[data-usar-pergunta]').forEach((btn) => {
            btn.addEventListener('click', () => {
                perguntaAtualIdx = Number(btn.dataset.usarPergunta) || 0;
                renderPerguntaLogin();
                fecharModal();
                if ($('#login-resposta')) $('#login-resposta').focus();
            });
        });
        $('#btn-salvar-banco').addEventListener('click', () => {
            estado.respostasCustom = estado.respostasCustom || {};
            estado.respostasCustom[1] = $('#cfg-resp-1').value.trim();
            salvarStorage();
            fecharModal();
            mostrarToast('Resposta personalizada salva!');
        });
    }

    /* ---------- MENU LATERAL QUE ABRE PARA A DIREITA ---------- */
    function abrirMenu(forcar) {
        const deveAbrir = typeof forcar === 'boolean' ? forcar : !menuLateral.classList.contains('aberto');
        menuLateral.classList.toggle('aberto', deveAbrir);
        appShell.classList.toggle('menu-fixo-aberto', deveAbrir);
        const ehTelaPequena = window.innerWidth < 1080;
        menuBackdrop.classList.toggle('visivel', deveAbrir && ehTelaPequena);
        $('#btn-abrir-menu').setAttribute('aria-expanded', String(deveAbrir));
    }

    const ABAS_POR_SECAO = {
        pessoal: [
            { id: 'inicio', icone: ICO.board, nome: 'Quadro Trello & Calendário', sub: 'Quadro estilo Trello, calendário mensal e lembretes PWA' },
            { id: 'noticias', icone: ICO.news, nome: 'Notícias Inteligentes', sub: 'Escolha tópicos e alimente com suas próprias fontes' },
            { id: 'wishlist', icone: ICO.tag, nome: 'Wishlist & Preços', sub: 'Rastreio de queda de preços e comparador de menor valor' },
            { id: 'planos', icone: ICO.compass, nome: 'Planos Futuros', sub: 'Metas, viagens e categorias personalizadas' },
            { id: 'email', icone: ICO.mail, nome: 'E-mail Importante', sub: 'Vínculo localserver e triagem de mensagens prioritárias' },
            { id: 'musica', icone: ICO.music, nome: 'Recomendações Musicais', sub: 'Vínculo com histórico do YouTube nos seus dispositivos' },
            { id: 'aparencia', icone: ICO.palette, nome: 'Aparência & CSS', sub: 'Parâmetros visuais ao vivo e editor de CSS vanilla' },
            { id: 'configuracoes', icone: ICO.gear, nome: 'Configurações', sub: 'Preferências do site, efeitos 3D, YouTube, segurança e backup' }
        ],
        profissional: [
            { id: 'inicio', icone: ICO.board, nome: 'Canal FM & Trello', sub: 'Quadro editorial Trello, calendário e lembretes' },
            { id: 'noticias', icone: ICO.news, nome: 'Notícias Inteligentes', sub: 'Radar de fontes confiáveis por tópico' },
            { id: 'planilhas', icone: ICO.sheet, nome: 'Analisador & Wikipedia', sub: 'Classificador de planilhas (Bruto vs. Editado), OpenAI e Artistas' },
            { id: 'cronograma', icone: ICO.star, nome: 'Cronograma do Canal', sub: 'Efemérides históricas, MJ Beats, MJ Culture e Cartas para Michael' },
            { id: 'tecladista', icone: ICO.piano, nome: 'Vida de Tecladista', sub: 'Agenda de eventos profissionais, repertório, gigs e metrônomo' },
            { id: 'aparencia', icone: ICO.palette, nome: 'Aparência & CSS', sub: 'Parâmetros visuais ao vivo e editor de CSS vanilla' },
            { id: 'configuracoes', icone: ICO.gear, nome: 'Configurações', sub: 'Preferências do site, efeitos 3D, YouTube, segurança e backup' }
        ]
    };

    function registrarAbaAberta(secao, aba) {
        const jaExiste = estado.abasAbertas.some((t) => t.secao === secao && t.aba === aba);
        if (!jaExiste) {
            estado.abasAbertas.push({ secao, aba });
        }
    }

    function renderBrowserTabs() {
        const listEl = $('#browser-tabs-list');
        if (!listEl) return;
        listEl.innerHTML = estado.abasAbertas.map((t, idx) => {
            const meta = (ABAS_POR_SECAO[t.secao] || []).find((a) => a.id === t.aba) || { icone: '📄', nome: t.aba };
            const ativa = t.secao === estado.secao && t.aba === estado.aba;
            const prefixo = t.secao === 'profissional' ? 'Pro · ' : '';
            return `
                <div class="browser-tab ${ativa ? 'ativo' : ''}" role="tab" aria-selected="${ativa}" data-open-tab="${idx}">
                    <span>${meta.icone}</span>
                    <span style="overflow:hidden;text-overflow:ellipsis;">${esc(prefixo + meta.nome)}</span>
                    ${estado.abasAbertas.length > 1 ? `<button type="button" class="browser-tab-close" data-close-tab="${idx}" aria-label="Fechar aba">✕</button>` : ''}
                </div>
            `;
        }).join('');

        listEl.querySelectorAll('[data-open-tab]').forEach((el) => {
            el.addEventListener('click', (e) => {
                if (e.target.closest('[data-close-tab]')) return;
                const t = estado.abasAbertas[Number(el.dataset.openTab)];
                if (t) {
                    pararMetronomo();
                    entrarNaSecao(t.secao, t.aba);
                }
            });
        });

        listEl.querySelectorAll('[data-close-tab]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = Number(btn.dataset.closeTab);
                const removida = estado.abasAbertas[idx];
                estado.abasAbertas.splice(idx, 1);
                if (!estado.abasAbertas.length) estado.abasAbertas.push({ secao: estado.secao, aba: 'inicio' });
                if (removida && removida.secao === estado.secao && removida.aba === estado.aba) {
                    const prox = estado.abasAbertas[Math.max(0, idx - 1)];
                    entrarNaSecao(prox.secao, prox.aba);
                } else {
                    salvarStorage();
                    renderBrowserTabs();
                }
            });
        });

        const omni = $('#omnibox-input');
        if (omni) omni.value = `jamlife://${estado.secao}/${estado.aba}`;

        document.querySelectorAll('.dock-btn').forEach((d) => {
            const secRestrita = d.dataset.dockSec;
            const visivel = !secRestrita || secRestrita === estado.secao;
            d.classList.toggle('oculto', !visivel);
            const sec = secRestrita || estado.secao;
            d.classList.toggle('ativo', visivel && d.dataset.dockApp === estado.aba && sec === estado.secao);
        });
    }

    function entrarNaSecao(secao, aba = 'inicio') {
        estado.autenticado = true;
        estado.secao = secao;
        estado.aba = aba;
        registrarAbaAberta(secao, aba);
        salvarStorage();

        if (telaLanding) telaLanding.classList.add('oculto');
        telaLogin.classList.add('oculto');
        telaSeletor.classList.add('oculto');
        appShell.classList.remove('oculto');
        document.body.classList.add('app-ativo');
        document.body.classList.toggle('modo-profissional', secao === 'profissional');

        if (!navegandoHist) {
            const ultimo = navHist[navHistIdx];
            if (!ultimo || ultimo.secao !== secao || ultimo.aba !== aba) {
                navHist = navHist.slice(0, navHistIdx + 1);
                navHist.push({ secao, aba });
                navHistIdx = navHist.length - 1;
            }
        }
        if ($('#btn-nav-back')) $('#btn-nav-back').disabled = navHistIdx <= 0;
        if ($('#btn-nav-fwd')) $('#btn-nav-fwd').disabled = navHistIdx >= navHist.length - 1;

        renderMenu();
        renderBrowserTabs();
        renderAba();
        if (!estado.modoDesempenho && appMain) {
            appMain.classList.remove('animar-entrada');
            void appMain.offsetWidth;
            appMain.classList.add('animar-entrada');
        }
        if (window.innerWidth >= 1080) {
            abrirMenu(true);
        }
    }

    function renderMenu() {
        $('#menu-secao-label').textContent = estado.secao === 'pessoal' ? 'VIDA PESSOAL' : 'FM GROUP';
        const avImg = $('#menu-avatar-img');
        if (avImg) avImg.src = estado.secao === 'pessoal' ? 'img/perfil-tecladista.jpg' : 'img/perfil-fm.jpg';
        $('#switch-pessoal').classList.toggle('ativo', estado.secao === 'pessoal');
        $('#switch-profissional').classList.toggle('ativo', estado.secao === 'profissional');
        $('#btn-trocar-secao-topo').textContent = estado.secao === 'pessoal' ? 'FM Group' : 'Pessoal';
        hidratarBotoesArtistas();

        const grupos = estado.secao === 'pessoal'
            ? [
                {
                    titulo: 'Workspace',
                    itens: [
                        { sec: 'pessoal', id: 'inicio', icone: ICO.board, nome: 'Quadro & Painel' },
                        { sec: 'pessoal', id: 'noticias', icone: ICO.news, nome: 'Notícias Inteligentes' }
                    ]
                },
                {
                    titulo: 'Pasta · Vida Pessoal',
                    itens: [
                        { sec: 'pessoal', id: 'wishlist', icone: ICO.tag, nome: 'Wishlist & Preços', badge: estado.wishlist.filter((w) => menorOferta(w).preco <= w.precoAlvo).length ? '↓' : '' },
                        { sec: 'pessoal', id: 'planos', icone: ICO.compass, nome: 'Planos Futuros' },
                        { sec: 'pessoal', id: 'email', icone: ICO.mail, nome: 'E-mail Importante', badge: estado.emails.filter((e) => !e.lido).length || '' },
                        { sec: 'pessoal', id: 'musica', icone: ICO.music, nome: 'Música & Clássicos' }
                    ]
                }
            ]
            : [
                {
                    titulo: 'Workspace',
                    itens: [
                        { sec: 'profissional', id: 'inicio', icone: ICO.board, nome: 'Quadro & Painel' },
                        { sec: 'profissional', id: 'noticias', icone: ICO.news, nome: 'Notícias Inteligentes' }
                    ]
                },
                {
                    titulo: 'Pasta · FM Group',
                    itens: [
                        { sec: 'profissional', id: 'planilhas', icone: ICO.sheet, nome: 'Planilhas & Wikipedia' },
                        { sec: 'profissional', id: 'cronograma', icone: ICO.star, nome: 'Moonwalk & Cronograma' },
                        { sec: 'profissional', id: 'tecladista', icone: ICO.piano, nome: 'Teclado & Eventos' }
                    ]
                }
            ];

        menuNav.innerHTML = grupos.map((g) => `
            <div class="explorer-group">
                <div class="explorer-group-label">${esc(g.titulo)}</div>
                ${g.itens.map((it) => {
                    const ativo = estado.aba === it.id && (it.id === 'inicio' || it.id === 'noticias' || estado.secao === it.sec);
                    return `
                        <button type="button" class="nav-item ${ativo ? 'ativo' : ''}" data-nav-sec="${it.sec}" data-nav-aba="${it.id}">
                            <span class="h-ico">${it.icone}<span>${esc(it.nome)}</span></span>
                            ${it.badge ? `<span class="nav-badge">${it.badge}</span>` : ''}
                        </button>
                    `;
                }).join('')}
            </div>
        `).join('');

        menuNav.querySelectorAll('[data-nav-aba]').forEach((btn) => {
            btn.addEventListener('click', () => {
                pararMetronomo();
                entrarNaSecao(btn.dataset.navSec, btn.dataset.navAba);
                if (window.innerWidth < 1080) abrirMenu(false);
            });
        });
    }

    function renderAba() {
        const info = ABAS_POR_SECAO[estado.secao].find((a) => a.id === estado.aba) || ABAS_POR_SECAO[estado.secao][0];
        $('#topbar-titulo').textContent = info.nome;
        $('#topbar-subtitulo').textContent = info.sub;

        if (estado.aba === 'inicio') return renderInicioCalendarioTrello();
        if (estado.aba === 'aparencia') return renderAparenciaCSS();
        if (estado.aba === 'configuracoes') return renderConfiguracoes();
        setTimeout(hidratarBotoesArtistas, 0);
        if (estado.aba === 'noticias') return renderNoticias();
        if (estado.secao === 'pessoal') {
            if (estado.aba === 'wishlist') return renderWishlist();
            if (estado.aba === 'planos') return renderPlanos();
            if (estado.aba === 'email') return renderEmails();
            if (estado.aba === 'musica') return renderMusica();
        } else {
            if (estado.aba === 'planilhas') return renderPlanilhasEArtistas();
            if (estado.aba === 'cronograma') return renderCronograma();
            if (estado.aba === 'tecladista') return renderTecladista();
        }
    }

    /* ==========================================================================
       ABA INÍCIO: CALENDÁRIO + LEMBRETES DO MÊS + QUADRO TRELLO
       ========================================================================== */

    /* ==========================================================================
       ABA CONFIGURAÇÕES DO SITE
       ========================================================================== */
    function aplicarConfigSite() {
        const cfg = Object.assign({}, ESTADO_INICIAL.config, estado.config || {});
        estado.config = cfg;
        document.body.classList.toggle('cfg-no-gemini', !cfg.fundoGemini);
        document.body.classList.toggle('cfg-no-cantores', !cfg.galeriaCantores3D);
        document.body.classList.toggle('cfg-no-capa-album', cfg.capaAlbumFundo === false);
        document.body.classList.toggle('cfg-no-frases', !cfg.frasesMotivacionais);
        document.body.classList.toggle('cfg-no-tilt', !cfg.tilt3D);
        document.body.classList.toggle('cfg-no-particulas', !cfg.particulasAzuis);
    }

    function renderConfiguracoes() {
        const cfg = Object.assign({}, ESTADO_INICIAL.config, estado.config || {});
        const resp1 = estado.respostasCustom?.[1] || '';

        appMain.innerHTML = `
            <div class="grid-2" style="align-items:start;">
                <!-- 1. Visual, 3D & Desempenho -->
                <section class="card">
                    <div class="card-header">
                        <h2>Visual, 3D &amp; Desempenho</h2>
                        <span class="pill pill-teal">Tema Azul 3D</span>
                    </div>
                    <p class="muted" style="font-size:0.84rem;">Controle cada camada visual e de animação 3D do JamLife em tempo real.</p>
                    <div class="cfg-toggle-list">
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Modo Desempenho (Máxima Fluidez)</strong>
                                <small class="muted">Desliga todos os blurs, 3D e animações de palco.</small>
                            </div>
                            <input type="checkbox" id="cfg-modo-desempenho" ${estado.modoDesempenho ? 'checked' : ''}>
                        </label>
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Fundo Animado Estilo Gemini (Azul)</strong>
                                <small class="muted">Ondas luminosas suaves atrás de toda a interface.</small>
                            </div>
                            <input type="checkbox" id="cfg-fundo-gemini" ${cfg.fundoGemini ? 'checked' : ''}>
                        </label>
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Capa do Álbum no Fundo (lida do título do vídeo)</strong>
                                <small class="muted">Substitui os artistas no fundo pela capa real do álbum do vídeo atual.</small>
                            </div>
                            <input type="checkbox" id="cfg-capa-album" ${cfg.capaAlbumFundo !== false ? 'checked' : ''}>
                        </label>
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Galeria 3D de Cantores (quando nenhum vídeo toca)</strong>
                                <small class="muted">10 fotos em profundidade reagindo à câmera do mouse.</small>
                            </div>
                            <input type="checkbox" id="cfg-cantores-3d" ${cfg.galeriaCantores3D ? 'checked' : ''}>
                        </label>
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Frases Motivacionais Cinéticas</strong>
                                <small class="muted">Faixas tipográficas em movimento no plano de fundo.</small>
                            </div>
                            <input type="checkbox" id="cfg-frases-bg" ${cfg.frasesMotivacionais ? 'checked' : ''}>
                        </label>
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Tilt 3D e Reflexo Azul nos Cartões</strong>
                                <small class="muted">Inclinação interativa ao passar o mouse sobre os blocos.</small>
                            </div>
                            <input type="checkbox" id="cfg-tilt-3d" ${cfg.tilt3D ? 'checked' : ''}>
                        </label>
                        <label class="cfg-toggle-row">
                            <div>
                                <strong>Partículas Luminosas Azuis</strong>
                                <small class="muted">Pontos de luz subindo lentamente no fundo.</small>
                            </div>
                            <input type="checkbox" id="cfg-particulas" ${cfg.particulasAzuis ? 'checked' : ''}>
                        </label>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                        <button type="button" id="cfg-ir-aparencia" class="btn c2 btn-sm">Abrir Editor de Aparência &amp; CSS</button>
                    </div>
                </section>

                
                <!-- 2B. Áudio Ambiente & Dispositivo de Microfone -->
                <section class="card">
                    <div class="card-header">
                        <h2>Microfone &amp; Modo Ambiente</h2>
                        <span class="pill pill-teal">Web Audio API</span>
                    </div>
                    <p class="muted" style="font-size:0.84rem;">Escolha o dispositivo de microfone (ou Mixagem Estéreo / Interface de Áudio) correto para as luzes de palco reagirem ao som ambiente com precisão.</p>
                    <div class="campo-grupo">
                        <label for="cfg-mic-device">Dispositivo de entrada de áudio</label>
                        <select id="cfg-mic-device" class="campo-select">
                            <option value="">Microfone padrão do sistema</option>
                        </select>
                    </div>
                    <div class="dmx-slider-group" style="margin-bottom:8px;">
                        <label>Sensibilidade do Microfone <span id="cfg-mic-sens-val">${(cfg.micSens || 1.4).toFixed(1)}x</span></label>
                        <input type="range" id="cfg-mic-sens" min="0.5" max="3.0" step="0.1" value="${cfg.micSens || 1.4}">
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="button" id="cfg-detectar-mics" class="btn c4 btn-sm">Detectar Microfones</button>
                        <button type="button" id="cfg-testar-mic" class="btn o1 btn-sm">Testar Nível de Áudio</button>
                        <button type="button" id="cfg-abrir-dmx" class="btn c2 btn-sm">Abrir Controladora de Luzes</button>
                    </div>
                    <div class="mic-vu-wrap" title="Nível de captura do microfone selecionado">
                        <div id="cfg-mic-vu-bar" class="mic-vu-bar"></div>
                    </div>
                </section>

                <!-- 2. Player & YouTube -->
                <section class="card">
                    <div class="card-header">
                        <h2>Player de Música &amp; YouTube</h2>
                        <span class="pill pill-accent">Anti-Erro Embed</span>
                    </div>
                    <p class="muted" style="font-size:0.84rem;">Se o YouTube bloquear incorporação no preview ou por direitos autorais de gravadora, o modo Inteligente evita a tela de erro e oferece abertura direta em 1 clique + áudio local.</p>
                    <div class="campo-grupo">
                        <label for="cfg-yt-modo">Modo de reprodução do YouTube</label>
                        <select id="cfg-yt-modo" class="campo-select">
                            <option value="auto" ${cfg.youtubeModo === 'auto' ? 'selected' : ''}>Automático Inteligente (Recomendado — sem erro no preview)</option>
                            <option value="embed" ${cfg.youtubeModo === 'embed' ? 'selected' : ''}>Sempre tentar Player Embutido (youtube-nocookie)</option>
                            <option value="externo" ${cfg.youtubeModo === 'externo' ? 'selected' : ''}>Sempre Capa HD + Abrir direto no YouTube</option>
                        </select>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                        <button type="button" id="cfg-testar-player" class="btn o1 btn-sm">${ICO.music} Abrir Mini Player</button>
                        <button type="button" id="cfg-testar-phil" class="btn t-phil btn-sm">Testar Phil Collins</button>
                    </div>
                </section>

                <!-- 3. Segurança & Login -->
                <section class="card">
                    <div class="card-header">
                        <h2>Segurança &amp; Acesso</h2>
                        <span class="pill pill-teal">${PERGUNTAS_PADRAO.length} Perguntas</span>
                    </div>
                    <div class="campo-grupo">
                        <label for="cfg-pagina-resp1">Resposta personalizada da Pergunta #1</label>
                        <div style="display:flex;gap:8px;">
                            <input type="text" id="cfg-pagina-resp1" class="campo-texto" value="${esc(resp1)}" placeholder="Ex.: South Africa">
                            <button type="button" id="cfg-salvar-resp1" class="btn c3 btn-sm">Salvar</button>
                        </div>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                        <button type="button" id="cfg-ver-banco" class="btn o1 btn-sm">Ver Banco de ${PERGUNTAS_PADRAO.length} Perguntas</button>
                        <button type="button" id="cfg-bloquear-agora" class="btn o2 btn-sm">Bloquear Sessão Agora</button>
                    </div>
                </section>

                <!-- 4. PWA, Notificações & Backup -->
                <section class="card">
                    <div class="card-header">
                        <h2>PWA, Notificações &amp; Backup</h2>
                        <span class="pill pill-accent">LocalStorage</span>
                    </div>
                    <p class="muted" style="font-size:0.84rem;">Exporte todos os seus cartões, agenda, wishlist, artistas e configurações para um arquivo JSON seguro.</p>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
                        <button type="button" id="cfg-exportar-json" class="btn c1 btn-sm">Exportar Backup (.json)</button>
                        <label class="btn o1 btn-sm" style="cursor:pointer;">
                            Importar Backup (.json)
                            <input type="file" id="cfg-importar-json" accept="application/json,.json" style="display:none;">
                        </label>
                        <button type="button" id="cfg-notif-btn" class="btn o1 btn-sm">Ativar / Testar Notificações</button>
                        <button type="button" id="cfg-reset-tudo" class="btn btn-sm" style="background:rgba(239,68,68,0.16);color:#fca5a5;border:1px solid rgba(239,68,68,0.35);">Restaurar Padrões</button>
                    </div>
                </section>
            </div>
        `;

        const bindToggle = (id, key) => {
            const el = $(id);
            if (!el) return;
            el.addEventListener('change', () => {
                estado.config[key] = el.checked;
                salvarStorage();
                aplicarConfigSite();
                mostrarToast('Preferência visual atualizada.');
            });
        };
        bindToggle('#cfg-fundo-gemini', 'fundoGemini');
        bindToggle('#cfg-capa-album', 'capaAlbumFundo');
        bindToggle('#cfg-cantores-3d', 'galeriaCantores3D');
        bindToggle('#cfg-frases-bg', 'frasesMotivacionais');
        bindToggle('#cfg-tilt-3d', 'tilt3D');
        bindToggle('#cfg-particulas', 'particulasAzuis');

        if ($('#cfg-modo-desempenho')) {
            $('#cfg-modo-desempenho').addEventListener('change', (e) => {
                estado.modoDesempenho = e.target.checked;
                salvarStorage();
                document.body.classList.toggle('modo-desempenho', Boolean(estado.modoDesempenho));
                if ($('#btn-desempenho-topo')) {
                    $('#btn-desempenho-topo').classList.toggle('ativo-perf', Boolean(estado.modoDesempenho));
                    $('#btn-desempenho-topo').textContent = estado.modoDesempenho ? 'Desempenho: ON' : 'Desempenho';
                }
                mostrarToast(estado.modoDesempenho ? 'Modo Desempenho ativado.' : 'Animações 3D reativadas!');
            });
        }

        
        // Seletor real de dispositivos de microfone + VU Meter na aba Configurações
        const preencherListaMics = async (pedirPermissao = false) => {
            const sel = $('#cfg-mic-device');
            if (!sel || !navigator.mediaDevices) return;
            try {
                if (pedirPermissao) {
                    const tmp = await navigator.mediaDevices.getUserMedia({ audio: true });
                    tmp.getTracks().forEach((t) => t.stop());
                }
                const devices = await navigator.mediaDevices.enumerateDevices();
                const inputs = devices.filter((d) => d.kind === 'audioinput');
                const atual = estado.config.micDeviceId || '';
                sel.innerHTML = `<option value="">Microfone padrão do sistema</option>` + inputs.map((d, idx) =>
                    `<option value="${esc(d.deviceId)}" ${d.deviceId === atual ? 'selected' : ''}>${esc(d.label || ('Microfone #' + (idx + 1)))}</option>`
                ).join('');
                if (pedirPermissao) mostrarToast(`${inputs.length} dispositivo(s) de microfone detectado(s)!`);
            } catch (e) {
                if (pedirPermissao) mostrarToast('Permita o acesso ao microfone no navegador para listar os dispositivos.', 'aviso');
            }
        };
        preencherListaMics(false);

        if ($('#cfg-detectar-mics')) {
            $('#cfg-detectar-mics').addEventListener('click', () => preencherListaMics(true));
        }
        if ($('#cfg-mic-device')) {
            $('#cfg-mic-device').addEventListener('change', (e) => {
                estado.config.micDeviceId = e.target.value;
                salvarStorage();
                mostrarToast('Dispositivo de microfone salvo para o Modo Ambiente!');
            });
        }
        if ($('#cfg-mic-sens')) {
            $('#cfg-mic-sens').addEventListener('input', (e) => {
                estado.config.micSens = Number(e.target.value);
                if ($('#cfg-mic-sens-val')) $('#cfg-mic-sens-val').textContent = `${estado.config.micSens.toFixed(1)}x`;
                salvarStorage();
            });
        }
        if ($('#cfg-abrir-dmx')) {
            $('#cfg-abrir-dmx').addEventListener('click', () => {
                if (typeof window.abrirControladoraDMX === 'function') window.abrirControladoraDMX(true);
            });
        }
        let vuTestStream = null;
        let vuTestRaf = null;
        if ($('#cfg-testar-mic')) {
            $('#cfg-testar-mic').addEventListener('click', async () => {
                const btn = $('#cfg-testar-mic');
                const bar = $('#cfg-mic-vu-bar');
                if (vuTestStream) {
                    vuTestStream.getTracks().forEach((t) => t.stop());
                    vuTestStream = null;
                    if (vuTestRaf) cancelAnimationFrame(vuTestRaf);
                    if (bar) bar.style.width = '0%';
                    btn.textContent = 'Testar Nível de Áudio';
                    return;
                }
                try {
                    const devId = estado.config.micDeviceId;
                    const constraints = devId ? { audio: { deviceId: { exact: devId } } } : { audio: true };
                    vuTestStream = await navigator.mediaDevices.getUserMedia(constraints);
                    const AC = window.AudioContext || window.webkitAudioContext;
                    const ctx = new AC();
                    const src = ctx.createMediaStreamSource(vuTestStream);
                    const an = ctx.createAnalyser();
                    an.fftSize = 128;
                    src.connect(an);
                    const buf = new Uint8Array(an.frequencyBinCount);
                    btn.textContent = 'Parar Teste';
                    const tick = () => {
                        if (!vuTestStream) return;
                        an.getByteFrequencyData(buf);
                        let sum = 0;
                        for (let i = 0; i < buf.length; i++) sum += buf[i];
                        const pct = Math.min(100, Math.round((sum / (buf.length * 255)) * 100 * (estado.config.micSens || 1.4) * 1.8));
                        if (bar) bar.style.width = `${pct}%`;
                        vuTestRaf = requestAnimationFrame(tick);
                    };
                    tick();
                } catch (e) {
                    mostrarToast('Não foi possível abrir esse microfone. Tente clicar em Detectar Microfones.', 'erro');
                }
            });
        }

        if ($('#cfg-yt-modo')) {
            $('#cfg-yt-modo').addEventListener('change', (e) => {
                estado.config.youtubeModo = e.target.value;
                salvarStorage();
                mostrarToast('Modo do YouTube salvo!');
            });
        }

        if ($('#cfg-ir-aparencia')) {
            $('#cfg-ir-aparencia').addEventListener('click', () => entrarNaSecao(estado.secao, 'aparencia'));
        }
        if ($('#cfg-testar-player')) {
            $('#cfg-testar-player').addEventListener('click', () => {
                if (typeof window.abrirPlayerClube === 'function') {
                    window.abrirPlayerClube({ vid: 'KTBMmAd7CjY', titulo: 'In the Air Tonight (Montreux ’04)', artista: 'Phil Collins' });
                }
            });
        }
        if ($('#cfg-testar-phil')) {
            $('#cfg-testar-phil').addEventListener('click', () => {
                if ($('#btn-phil-topbar')) $('#btn-phil-topbar').click();
            });
        }
        if ($('#cfg-salvar-resp1')) {
            $('#cfg-salvar-resp1').addEventListener('click', () => {
                estado.respostasCustom = estado.respostasCustom || {};
                estado.respostasCustom[1] = $('#cfg-pagina-resp1').value.trim();
                salvarStorage();
                mostrarToast('Resposta personalizada da Pergunta #1 salva!');
            });
        }
        if ($('#cfg-ver-banco')) {
            $('#cfg-ver-banco').addEventListener('click', abrirModalBancoRespostas);
        }
        if ($('#cfg-bloquear-agora')) {
            $('#cfg-bloquear-agora').addEventListener('click', () => {
                if ($('#btn-sair')) $('#btn-sair').click();
            });
        }
        if ($('#cfg-notif-btn')) {
            $('#cfg-notif-btn').addEventListener('click', () => {
                if ($('#btn-testar-notif')) $('#btn-testar-notif').click();
            });
        }
        if ($('#cfg-exportar-json')) {
            $('#cfg-exportar-json').addEventListener('click', () => {
                const blob = new Blob([JSON.stringify(estado, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `jamlife-backup-${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
                mostrarToast('Backup JSON exportado!');
            });
        }
        if ($('#cfg-importar-json')) {
            $('#cfg-importar-json').addEventListener('change', (ev) => {
                const file = ev.target.files && ev.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const dados = JSON.parse(String(reader.result || '{}'));
                        Object.assign(estado, dados);
                        salvarStorage();
                        aplicarAparencia();
        aplicarConfigSite();
                        aplicarConfigSite();
                        renderConfiguracoes();
                        mostrarToast('Backup importado com sucesso!');
                    } catch (err) {
                        mostrarToast('Arquivo JSON inválido.', 'erro');
                    }
                };
                reader.readAsText(file);
            });
        }
        if ($('#cfg-reset-tudo')) {
            $('#cfg-reset-tudo').addEventListener('click', () => {
                abrirModal('Restaurar Padrões do JamLife', `
                    <p class="muted">Tem certeza que deseja restaurar todas as configurações e dados locais do JamLife para o padrão inicial?</p>
                    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px;">
                        <button type="button" id="btn-cancel-reset" class="btn o1 btn-sm">Cancelar</button>
                        <button type="button" id="btn-confirm-reset" class="btn btn-sm" style="background:#dc2626;color:#fff;">Sim, restaurar tudo</button>
                    </div>
                `);
                if ($('#btn-cancel-reset')) $('#btn-cancel-reset').addEventListener('click', fecharModal);
                if ($('#btn-confirm-reset')) {
                    $('#btn-confirm-reset').addEventListener('click', () => {
                        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
                        location.reload();
                    });
                }
            });
        }
    }

    /* ==========================================================================
       MOTOR DE APARÊNCIA & CSS LIVE EDITOR
       ========================================================================== */
    const TEMAS_PRESET = {
        trello: { nome: 'Trello Moderno', ink: '#040714', panel: '#182030', trelloList: '#0d121d', accent: '#38bdf8', teal: '#2ee6c5', text: '#f1f5f9', radius: 14, colW: 296, btnEstilo: 'c2' },
        minimal: { nome: 'JamLife Minimal', ink: '#111016', panel: '#191821', trelloList: '#14131a', accent: '#ff7a3d', teal: '#2ee6c5', text: '#f2f0ea', radius: 10, colW: 284, btnEstilo: 'c1' },
        history: { nome: 'HIStory Gold', ink: '#12110e', panel: '#1c1a15', trelloList: '#0e0d0a', accent: '#ffd23d', teal: '#f59e0b', text: '#faf7ef', radius: 8, colW: 296, btnEstilo: 't-mj' },
        synth: { nome: 'Synthwave Palco', ink: '#140b24', panel: '#1e1136', trelloList: '#10071f', accent: '#ff2e97', teal: '#01cdfe', text: '#f6f0ff', radius: 14, colW: 292, btnEstilo: 't-synth' },
        matrix: { nome: 'Matrix Dev', ink: '#060c07', panel: '#0d170f', trelloList: '#040805', accent: '#00ff41', teal: '#2ee6c5', text: '#d7ffe0', radius: 2, colW: 288, btnEstilo: 't-matrix' }
    };

    const SNIPPETS_CSS = [
        {
            nome: 'Fundo Gradiente Trello',
            css: 'body {\n    background: linear-gradient(135deg, #0c2440 0%, #1d2125 55%, #2b1433 100%);\n}\n'
        },
        {
            nome: 'Glassmorphism nos Cards',
            css: '.card, .kanban-col {\n    background: rgba(24, 28, 34, 0.72);\n    backdrop-filter: blur(12px);\n}\n'
        },
        {
            nome: 'Hover Neon nos Cartões',
            css: '.kanban-card:hover {\n    border-color: var(--teal);\n    box-shadow: 0 0 16px rgba(46, 230, 197, 0.25);\n    transform: translateY(-2px);\n}\n'
        },
        {
            nome: 'Bordas Retas Brutalistas',
            css: '.card, .kanban-col, .kanban-card {\n    border-radius: 2px;\n    box-shadow: 4px 4px 0 rgba(255, 255, 255, 0.12);\n}\n'
        }
    ];

    const ERAS_MUSICAIS = {
        palco: {
            nome: 'Palco Teclado',
            bg: 'radial-gradient(circle at 14% 12%, rgba(168, 85, 247, 0.26), transparent 44%), radial-gradient(circle at 86% 84%, rgba(56, 189, 248, 0.22), transparent 45%), linear-gradient(145deg, #0b1020 0%, #16122c 55%, #0f172a 100%)',
            accent: '#38bdf8'
        },
        thriller: {
            nome: 'Thriller 82',
            bg: 'radial-gradient(circle at 18% 15%, rgba(225, 29, 72, 0.26), transparent 45%), radial-gradient(circle at 82% 80%, rgba(250, 204, 21, 0.18), transparent 45%), linear-gradient(145deg, #140b10 0%, #241019 52%, #121018 100%)',
            accent: '#fb7185'
        },
        bad: {
            nome: 'Bad Tour 87',
            bg: 'radial-gradient(circle at 15% 15%, rgba(59, 130, 246, 0.28), transparent 44%), radial-gradient(circle at 85% 82%, rgba(226, 232, 240, 0.14), transparent 42%), linear-gradient(145deg, #090d18 0%, #111c36 55%, #0c101b 100%)',
            accent: '#60a5fa'
        },
        history: {
            nome: 'HIStory 96',
            bg: 'radial-gradient(circle at 16% 12%, rgba(245, 158, 11, 0.24), transparent 44%), radial-gradient(circle at 84% 85%, rgba(56, 189, 248, 0.16), transparent 42%), linear-gradient(145deg, #12100b 0%, #1e1910 52%, #0e1320 100%)',
            accent: '#ffd23d'
        },
        berlin: {
            nome: 'Berlin 90 (Phil)',
            bg: 'radial-gradient(circle at 16% 14%, rgba(46, 230, 197, 0.22), transparent 44%), radial-gradient(circle at 84% 84%, rgba(168, 85, 247, 0.22), transparent 44%), linear-gradient(145deg, #09161a 0%, #131c2e 52%, #191229 100%)',
            accent: '#2ee6c5'
        }
    };

    const QUOTES_ARTISTAS = [
        { artista: 'Michael Jackson · Bad Tour 87', texto: '28/11/1987: Brisbane Entertainment Centre — 39 anos do show na Austrália.' },
        { artista: 'Phil Collins · Colours (Berlin 1990)', texto: '"People living without rights, without their dignity" — clássico ao vivo na Waldbühne.' },
        { artista: 'Michael Jackson · Thriller (1982)', texto: 'Quincy Jones + Toto + Greg Phillinganes nos teclados: referência eterna de produção.' },
        { artista: 'Teclado · Setup de Palco', texto: 'Agenda de eventos profissionais, repertório e metrônomo prontos para o palco.' },
        { artista: 'Lost Media BR · Arquivo FM', texto: 'The Jacksons na TV Tupi & Whitney Houston em São Paulo — curadoria que poucos conhecem.' }
    ];

    function aplicarEra(eraKey) {
        const era = ERAS_MUSICAIS[eraKey] || ERAS_MUSICAIS.palco;
        estado.eraAtiva = eraKey;
        estado.aparencia.accent = era.accent;
        const r = document.documentElement.style;
        r.setProperty('--board-bg', era.bg);
        r.setProperty('--accent', era.accent);
        salvarStorage();
    }

    function aplicarAparencia() {
        const ap = estado.aparencia;
        const r = document.documentElement.style;
        r.setProperty('--ink', ap.ink);
        if (ap.ink && ap.ink !== '#040714') {
            r.setProperty('--board-bg', `linear-gradient(145deg, ${ap.ink} 0%, ${ap.panel} 100%)`);
        } else {
            const era = ERAS_MUSICAIS[estado.eraAtiva] || ERAS_MUSICAIS.palco;
            r.setProperty('--board-bg', era.bg);
        }
        r.setProperty('--panel', ap.panel);
        r.setProperty('--trello-card', ap.panel);
        r.setProperty('--trello-list', ap.trelloList);
        r.setProperty('--accent', ap.accent);
        r.setProperty('--teal', ap.teal);
        r.setProperty('--text', ap.text);
        r.setProperty('--radius-md', `${ap.radius}px`);
        r.setProperty('--radius-sm', `${Math.max(2, Math.round(ap.radius * 0.65))}px`);
        r.setProperty('--col-w', `${ap.colW}px`);
        r.setProperty('--gap-board', `${ap.gapBoard}px`);
        r.setProperty('--font-scale', String((ap.fontScale || 100) / 100));
        r.setProperty('--font-main', ap.fontMain);

        const styleEl = $('#jamlife-custom-css');
        if (styleEl) styleEl.textContent = ap.customCss || '';
    }

    function classeBtnPrincipal() {
        return estado.aparencia.btnEstilo || 'c2';
    }

    /* ==========================================================================
       ABA NOTÍCIAS INTELIGENTES (TÓPICOS + FONTES PERSONALIZADAS + RSS + IA)
       ========================================================================== */
    async function buscarFeedsFontes() {
        let adicionados = 0;
        const fontesAlvo = filtroNoticiaTopico === 'Todos'
            ? estado.noticiasFontes
            : estado.noticiasFontes.filter((f) => f.topico === filtroNoticiaTopico);

        for (const fonte of fontesAlvo) {
            if (!fonte.rss) continue;
            try {
                const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(fonte.rss)}`;
                const res = await fetch(api);
                if (!res.ok) continue;
                const data = await res.json();
                if (data.status === 'ok' && Array.isArray(data.items)) {
                    data.items.slice(0, 4).forEach((item) => {
                        const jaTem = estado.noticiasItens.some((n) => n.url === item.link || n.titulo === item.title);
                        if (!jaTem && item.title) {
                            const limpo = String(item.description || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180);
                            estado.noticiasItens.unshift({
                                id: uid('ni'),
                                topico: fonte.topico,
                                fonte: fonte.nome,
                                titulo: item.title,
                                resumo: limpo || 'Clique para ler a matéria completa na fonte original.',
                                url: item.link || fonte.url,
                                data: (item.pubDate || '').slice(0, 10) || 'Recente',
                                salvo: false
                            });
                            adicionados++;
                        }
                    });
                }
            } catch (e) {
                // Silencioso para fontes sem RSS público / CORS
            }
        }
        salvarStorage();
        renderNoticias();
        if (adicionados > 0) {
            mostrarToast(`${adicionados} nova(s) notícia(s) carregada(s) das suas fontes!`);
        } else {
            mostrarToast('Fontes verificadas. Seus feeds salvos estão atualizados!', 'aviso');
        }
    }

    async function gerarResumoInteligenteNoticias(lista) {
        if (!lista.length) return;
        const key = (estado.openaiKey || '').trim();
        if (key) {
            try {
                const resp = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
                    body: JSON.stringify({
                        model: 'gpt-4o-mini',
                        temperature: 0.3,
                        messages: [
                            { role: 'system', content: 'Faça um briefing executivo curto em português (3 frases) conectando as manchetes do tópico selecionado e sugerindo 1 ideia de vídeo ou ação prática.' },
                            { role: 'user', content: lista.slice(0, 8).map((n) => `- [${n.fonte}] ${n.titulo}: ${n.resumo}`).join('\n') }
                        ]
                    })
                });
                if (resp.ok) {
                    const data = await resp.json();
                    resumoNoticiasIA = data.choices?.[0]?.message?.content || '';
                    renderNoticias();
                    return;
                }
            } catch (e) {
                // fallback local abaixo
            }
        }
        const fontesUsadas = [...new Set(lista.map((n) => n.fonte))].join(', ');
        resumoNoticiasIA = `Briefing inteligente (${filtroNoticiaTopico}): ${lista.length} matéria(s) reunida(s) a partir de ${fontesUsadas}. Destaque principal: "${lista[0].titulo}". Dica: envie qualquer manchete direto para o seu Quadro Trello com 1 clique.`;
        renderNoticias();
    }

    function renderNoticias() {
        const filtradas = estado.noticiasItens.filter((n) => {
            const okTopico = filtroNoticiaTopico === 'Todos' || (filtroNoticiaTopico === 'Salvos' ? n.salvo : n.topico === filtroNoticiaTopico);
            const okBusca = !buscaNoticia || normalizar(n.titulo + ' ' + n.resumo + ' ' + n.fonte).includes(normalizar(buscaNoticia));
            return okTopico && okBusca;
        });

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2>Notícias Inteligentes (Seus Tópicos &amp; Fontes)</h2>
                    <div class="chips-filtro">
                        <button type="button" id="btn-sync-feeds" class="btn c4 btn-sm">↻ Atualizar Feeds</button>
                        <button type="button" id="btn-resumo-ia" class="btn t-cyber btn-sm">Resumo IA</button>
                        <button type="button" id="btn-add-fonte" class="btn ${classeBtnPrincipal()} btn-sm">+ Adicionar Fonte</button>
                    </div>
                </header>

                <div class="chips-filtro" style="margin-bottom:14px;">
                    <button type="button" class="chip-btn ${filtroNoticiaTopico === 'Todos' ? 'ativo' : ''}" data-nt-topico="Todos">Todos (${estado.noticiasItens.length})</button>
                    <button type="button" class="chip-btn ${filtroNoticiaTopico === 'Salvos' ? 'ativo' : ''}" data-nt-topico="Salvos">★ Salvos</button>
                    ${estado.noticiasTopicos.map((t) => `
                        <button type="button" class="chip-btn ${filtroNoticiaTopico === t ? 'ativo' : ''}" data-nt-topico="${esc(t)}">${esc(t)}</button>
                    `).join('')}
                    <button type="button" id="btn-add-topico" class="btn o2 btn-sm">+ Tópico</button>
                </div>

                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
                    <input type="search" id="input-busca-news" class="campo-texto" style="max-width:360px;" value="${esc(buscaNoticia)}" placeholder="Filtrar manchetes por palavra-chave...">
                    <button type="button" id="btn-add-noticia-manual" class="btn o1 btn-sm">+ Salvar link / notícia</button>
                </div>

                ${resumoNoticiasIA ? `<div class="news-resumo-ia" style="margin-bottom:16px;"><strong>Resumo Inteligente:</strong> ${esc(resumoNoticiasIA)}</div>` : ''}

                <div class="grid-2">
                    ${filtradas.length ? filtradas.map((n) => `
                        <article class="news-card">
                            <div class="news-meta">
                                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                                    <span class="pill pill-accent">${esc(n.topico)}</span>
                                    <span class="pill">${esc(n.fonte)}</span>
                                </div>
                                <span>${esc(n.data)}</span>
                            </div>
                            <h3 style="font-size:0.98rem;line-height:1.35;">${esc(n.titulo)}</h3>
                            <p class="muted" style="font-size:0.84rem;flex:1;">${esc(n.resumo)}</p>
                            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:1px solid var(--line);">
                                <a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;font-weight:600;">Ler na fonte ↗</a>
                                <div style="display:flex;gap:6px;">
                                    <button type="button" class="btn-ghost" data-nt-save="${n.id}">${n.salvo ? '★ Salvo' : '☆ Salvar'}</button>
                                    <button type="button" class="btn o1 btn-sm" data-nt-trello="${n.id}">+ Trello</button>
                                </div>
                            </div>
                        </article>
                    `).join('') : '<p class="muted">Nenhuma notícia neste tópico ainda. Adicione uma fonte RSS ou salve um link acima.</p>'}
                </div>
            </section>

            <section class="card">
                <header class="card-header">
                    <h3>Fontes que alimentam seu Radar (${estado.noticiasFontes.length})</h3>
                </header>
                <div class="grid-2">
                    ${estado.noticiasFontes.map((f) => `
                        <div class="item-linha">
                            <div>
                                <strong>${esc(f.nome)}</strong> <span class="pill pill-accent">${esc(f.topico)}</span>
                                <div class="muted" style="font-size:0.78rem;margin-top:3px;">
                                    <a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.url)} ↗</a>
                                </div>
                            </div>
                            <button type="button" class="btn-ghost" data-del-fonte="${f.id}">✕</button>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;

        appMain.querySelectorAll('[data-nt-topico]').forEach((b) => {
            b.addEventListener('click', () => { filtroNoticiaTopico = b.dataset.ntTopico; resumoNoticiasIA = ''; renderNoticias(); });
        });

        $('#input-busca-news').addEventListener('input', (e) => {
            buscaNoticia = e.target.value;
            renderNoticias();
            const inp = $('#input-busca-news');
            if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
        });

        $('#btn-sync-feeds').addEventListener('click', buscarFeedsFontes);
        $('#btn-resumo-ia').addEventListener('click', () => gerarResumoInteligenteNoticias(filtradas));

        $('#btn-add-topico').addEventListener('click', () => {
            abrirModal('Novo Tópico de Notícias', `
                <form id="form-topico" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="nt-novo-top">Nome do tópico</label>
                        <input type="text" id="nt-novo-top" class="campo-texto" required placeholder="Ex.: IA & Programação, Cinema, Sintetizadores">
                    </div>
                    <button type="submit" class="btn c3 btn-full">Criar Tópico</button>
                </form>
            `);
            $('#form-topico').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const nome = $('#nt-novo-top').value.trim();
                if (nome && !estado.noticiasTopicos.includes(nome)) {
                    estado.noticiasTopicos.push(nome);
                    filtroNoticiaTopico = nome;
                    salvarStorage();
                }
                fecharModal();
                renderNoticias();
            });
        });

        $('#btn-add-fonte').addEventListener('click', () => {
            abrirModal('Adicionar Fonte de Notícias', `
                <form id="form-fonte" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="nf-nome">Nome do site / portal</label>
                        <input type="text" id="nf-nome" class="campo-texto" required placeholder="Ex.: G1 Tecnologia, MJ Beats, Teclado & Cia">
                    </div>
                    <div class="campo-grupo">
                        <label for="nf-url">URL do site</label>
                        <input type="url" id="nf-url" class="campo-texto" required placeholder="https://...">
                    </div>
                    <div class="campo-grupo">
                        <label for="nf-rss">URL do Feed RSS / Atom (opcional — ex: site.com/feed/)</label>
                        <input type="url" id="nf-rss" class="campo-texto" placeholder="https://.../feed/">
                    </div>
                    <div class="campo-grupo">
                        <label for="nf-topico">Tópico</label>
                        <select id="nf-topico" class="campo-select">
                            ${estado.noticiasTopicos.map((t) => `<option value="${esc(t)}" ${t === filtroNoticiaTopico ? 'selected' : ''}>${esc(t)}</option>`).join('')}
                        </select>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Salvar Fonte</button>
                </form>
            `);
            $('#form-fonte').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const url = $('#nf-url').value.trim();
                const rss = $('#nf-rss').value.trim() || (url.replace(/\/$/, '') + '/feed/');
                estado.noticiasFontes.unshift({
                    id: uid('nf'),
                    nome: $('#nf-nome').value.trim(),
                    url,
                    rss,
                    topico: $('#nf-topico').value
                });
                salvarStorage();
                fecharModal();
                renderNoticias();
                mostrarToast('Fonte adicionada! Clique em "Atualizar Feeds" para puxar novidades.');
            });
        });

        $('#btn-add-noticia-manual').addEventListener('click', () => {
            abrirModal('Salvar Matéria / Link no Radar', `
                <form id="form-news-man" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="nm-tit">Título</label>
                        <input type="text" id="nm-tit" class="campo-texto" required>
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="nm-fonte">Fonte</label>
                            <input type="text" id="nm-fonte" class="campo-texto" required placeholder="Ex.: MJ Beats">
                        </div>
                        <div class="campo-grupo">
                            <label for="nm-top">Tópico</label>
                            <select id="nm-top" class="campo-select">
                                ${estado.noticiasTopicos.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="nm-url">URL</label>
                        <input type="url" id="nm-url" class="campo-texto" required placeholder="https://...">
                    </div>
                    <div class="campo-grupo">
                        <label for="nm-res">Resumo / anotação</label>
                        <textarea id="nm-res" class="campo-textarea"></textarea>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Salvar no Feed</button>
                </form>
            `);
            $('#form-news-man').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.noticiasItens.unshift({
                    id: uid('ni'),
                    titulo: $('#nm-tit').value.trim(),
                    fonte: $('#nm-fonte').value.trim(),
                    topico: $('#nm-top').value,
                    url: $('#nm-url').value.trim(),
                    resumo: $('#nm-res').value.trim() || 'Link salvo manualmente.',
                    data: 'Hoje',
                    salvo: true
                });
                salvarStorage();
                fecharModal();
                renderNoticias();
            });
        });

        appMain.querySelectorAll('[data-nt-save]').forEach((b) => {
            b.addEventListener('click', () => {
                const n = estado.noticiasItens.find((x) => x.id === b.dataset.ntSave);
                if (n) { n.salvo = !n.salvo; salvarStorage(); renderNoticias(); }
            });
        });

        appMain.querySelectorAll('[data-nt-trello]').forEach((b) => {
            b.addEventListener('click', () => {
                const n = estado.noticiasItens.find((x) => x.id === b.dataset.ntTrello);
                if (!n) return;
                estado.kanban.unshift({
                    id: uid('k'),
                    secao: estado.secao,
                    coluna: 'fazer',
                    titulo: `Notícia: ${n.titulo}`,
                    tag: n.topico,
                    prioridade: 'media',
                    prazo: estado.diaSelecionado
                });
                salvarStorage();
                mostrarToast('Notícia enviada para o seu Quadro Trello!');
            });
        });

        appMain.querySelectorAll('[data-del-fonte]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.noticiasFontes = estado.noticiasFontes.filter((x) => x.id !== b.dataset.delFonte);
                salvarStorage();
                renderNoticias();
            });
        });
    }

    function renderAparenciaCSS() {
        const ap = estado.aparencia;
        const estilosBtn = [
            { id: 'c2', nome: 'Brutalista (.c2)' },
            { id: 'c3', nome: '3D Active (.c3)' },
            { id: 'c4', nome: 'Neon Teal (.c4)' },
            { id: 't-mj', nome: 'Michael Jackson Moonwalk (.t-mj)' },
            { id: 't-phil', nome: 'Phil Collins Pop-up (.t-phil)' },
            { id: 't-whitney', nome: 'Whitney Spotlight (.t-whitney)' },
            { id: 't-synth', nome: 'Synthwave (.t-synth)' },
            { id: 't-cyber', nome: 'Cyberpunk (.t-cyber)' },
            { id: 't-matrix', nome: 'Matrix (.t-matrix)' },
            { id: 'g4', nome: 'Borda Gradiente (.g4)' },
            { id: 't-saber', nome: 'Sabre (.t-saber)' },
            { id: 't-pixel', nome: '8-bit (.t-pixel)' }
        ];

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2>Temas Prontos &amp; Botões Personalizados</h2>
                    <button type="button" id="btn-reset-ap" class="btn o2 btn-sm">Resetar padrão</button>
                </header>
                <div class="chips-filtro" style="margin-bottom:16px;">
                    ${Object.entries(TEMAS_PRESET).map(([k, t]) => `
                        <button type="button" class="btn ${t.btnEstilo} btn-sm" data-preset="${k}">${esc(t.nome)}</button>
                    `).join('')}
                </div>
                <p class="muted" style="font-size:0.82rem;">Prévia dos seus botões customizados em ação — clique em qualquer tema acima ou ajuste os parâmetros abaixo em tempo real.</p>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Parâmetros de Aparência (Ao Vivo)</h2>
                    <span class="pill pill-teal">Salvo automaticamente</span>
                </header>
                <div class="param-grid">
                    <div class="campo-grupo">
                        <label for="ap-ink">Fundo do Quadro (--ink)</label>
                        <div class="color-picker-row">
                            <input type="color" id="ap-ink" value="${esc(ap.ink)}">
                            <code class="muted">${esc(ap.ink)}</code>
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-panel">Cards / Superfície (--panel)</label>
                        <div class="color-picker-row">
                            <input type="color" id="ap-panel" value="${esc(ap.panel)}">
                            <code class="muted">${esc(ap.panel)}</code>
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-list">Coluna Trello (--trello-list)</label>
                        <div class="color-picker-row">
                            <input type="color" id="ap-list" value="${esc(ap.trelloList)}">
                            <code class="muted">${esc(ap.trelloList)}</code>
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-accent">Cor de Destaque (--accent)</label>
                        <div class="color-picker-row">
                            <input type="color" id="ap-accent" value="${esc(ap.accent)}">
                            <code class="muted">${esc(ap.accent)}</code>
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-teal">Cor Secundária (--teal)</label>
                        <div class="color-picker-row">
                            <input type="color" id="ap-teal" value="${esc(ap.teal)}">
                            <code class="muted">${esc(ap.teal)}</code>
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-text">Texto Principal (--text)</label>
                        <div class="color-picker-row">
                            <input type="color" id="ap-text" value="${esc(ap.text)}">
                            <code class="muted">${esc(ap.text)}</code>
                        </div>
                    </div>

                    <div class="campo-grupo">
                        <label for="ap-radius">Raio das bordas: <strong id="val-radius">${ap.radius}px</strong></label>
                        <input type="range" id="ap-radius" min="0" max="22" value="${ap.radius}">
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-colw">Largura coluna Trello: <strong id="val-colw">${ap.colW}px</strong></label>
                        <input type="range" id="ap-colw" min="240" max="360" value="${ap.colW}">
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-gap">Espaçamento colunas: <strong id="val-gap">${ap.gapBoard}px</strong></label>
                        <input type="range" id="ap-gap" min="6" max="26" value="${ap.gapBoard}">
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-scale">Escala da fonte: <strong id="val-scale">${ap.fontScale}%</strong></label>
                        <input type="range" id="ap-scale" min="85" max="115" value="${ap.fontScale}">
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-font">Fonte principal</label>
                        <select id="ap-font" class="campo-select">
                            <option value="'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" ${ap.fontMain.includes('Plus Jakarta') ? 'selected' : ''}>Plus Jakarta Sans (Trello)</option>
                            <option value="'Space Grotesk', system-ui, sans-serif" ${ap.fontMain.includes('Space Grotesk') ? 'selected' : ''}>Space Grotesk</option>
                            <option value="'Inter', system-ui, sans-serif" ${ap.fontMain.includes('Inter') ? 'selected' : ''}>Inter</option>
                            <option value="'Turret Road', sans-serif" ${ap.fontMain.includes('Turret Road') ? 'selected' : ''}>Turret Road</option>
                            <option value="'Courier New', monospace" ${ap.fontMain.includes('Courier') ? 'selected' : ''}>Monospace (Terminal)</option>
                        </select>
                    </div>
                    <div class="campo-grupo">
                        <label for="ap-btn">Estilo dos botões de ação</label>
                        <select id="ap-btn" class="campo-select">
                            ${estilosBtn.map((b) => `<option value="${b.id}" ${ap.btnEstilo === b.id ? 'selected' : ''}>${esc(b.nome)}</option>`).join('')}
                        </select>
                    </div>
                </div>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Codar CSS Direto no JamLife</h2>
                    <div class="chips-filtro">
                        <button type="button" id="btn-copiar-css" class="btn o1 btn-sm">Copiar CSS</button>
                        <button type="button" id="btn-baixar-css" class="btn g4 btn-sm">Exportar .css</button>
                    </div>
                </header>
                <div class="chips-filtro" style="margin-bottom:10px;">
                    <span class="meta-label">Snippets rápidos:</span>
                    ${SNIPPETS_CSS.map((s, i) => `<button type="button" class="chip-btn" data-snippet="${i}">+ ${esc(s.nome)}</button>`).join('')}
                </div>
                <textarea id="editor-css-live" class="css-editor-area" spellcheck="false" aria-label="Editor de CSS customizado">${esc(ap.customCss)}</textarea>
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px;">
                    <small class="muted">Dica: use <code>:root</code>, <code>.kanban-col</code>, <code>.kanban-card</code>, <code>.topbar</code>, <code>.card</code> ou crie animações <code>@keyframes</code>.</small>
                    <button type="button" id="btn-aplicar-css" class="btn t-matrix btn-sm">&gt; aplicar css</button>
                </div>
            </section>
        `;

        // Presets
        appMain.querySelectorAll('[data-preset]').forEach((b) => {
            b.addEventListener('click', () => {
                const p = TEMAS_PRESET[b.dataset.preset];
                Object.assign(estado.aparencia, {
                    ink: p.ink, panel: p.panel, trelloList: p.trelloList,
                    accent: p.accent, teal: p.teal, text: p.text,
                    radius: p.radius, colW: p.colW, btnEstilo: p.btnEstilo
                });
        aplicarAparencia();
                salvarStorage();
                renderAparenciaCSS();
                mostrarToast(`Tema "${p.nome}" aplicado!`);
            });
        });

        // Pickers e sliders em tempo real
        const bind = (id, prop, isNum = false, labelId = null, suffix = '') => {
            const el = $(id);
            if (!el) return;
            el.addEventListener('input', () => {
                estado.aparencia[prop] = isNum ? Number(el.value) : el.value;
                if (labelId) $(labelId).textContent = `${el.value}${suffix}`;
                aplicarAparencia();
                salvarStorage();
            });
        };
        bind('#ap-ink', 'ink');
        bind('#ap-panel', 'panel');
        bind('#ap-list', 'trelloList');
        bind('#ap-accent', 'accent');
        bind('#ap-teal', 'teal');
        bind('#ap-text', 'text');
        bind('#ap-radius', 'radius', true, '#val-radius', 'px');
        bind('#ap-colw', 'colW', true, '#val-colw', 'px');
        bind('#ap-gap', 'gapBoard', true, '#val-gap', 'px');
        bind('#ap-scale', 'fontScale', true, '#val-scale', '%');
        bind('#ap-font', 'fontMain');
        bind('#ap-btn', 'btnEstilo');

        // Editor CSS ao vivo
        const editor = $('#editor-css-live');
        editor.addEventListener('input', () => {
            estado.aparencia.customCss = editor.value;
            aplicarAparencia();
            salvarStorage();
        });
        $('#btn-aplicar-css').addEventListener('click', () => {
            estado.aparencia.customCss = editor.value;
            aplicarAparencia();
            salvarStorage();
            mostrarToast('CSS aplicado ao vivo!');
        });

        appMain.querySelectorAll('[data-snippet]').forEach((b) => {
            b.addEventListener('click', () => {
                const sn = SNIPPETS_CSS[Number(b.dataset.snippet)];
                editor.value = (editor.value.trim() ? editor.value + '\n\n' : '') + sn.css;
                estado.aparencia.customCss = editor.value;
                aplicarAparencia();
                salvarStorage();
                mostrarToast(`Snippet "${sn.nome}" inserido!`);
            });
        });

        $('#btn-copiar-css').addEventListener('click', () => {
            const txt = editor.value;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(txt).then(() => mostrarToast('CSS copiado!')).catch(() => {
                    editor.select(); document.execCommand('copy'); mostrarToast('CSS copiado!');
                });
            } else {
                editor.select(); document.execCommand('copy'); mostrarToast('CSS copiado!');
            }
        });

        $('#btn-baixar-css').addEventListener('click', () => {
            const apNow = estado.aparencia;
            const fullCss = `:root {\n  --ink: ${apNow.ink};\n  --panel: ${apNow.panel};\n  --trello-list: ${apNow.trelloList};\n  --accent: ${apNow.accent};\n  --teal: ${apNow.teal};\n  --text: ${apNow.text};\n  --radius-md: ${apNow.radius}px;\n  --col-w: ${apNow.colW}px;\n}\n\n${apNow.customCss}`;
            const blob = new Blob([fullCss], { type: 'text/css' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'jamlife-tema.css';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        });

        $('#btn-reset-ap').addEventListener('click', () => {
            estado.aparencia = Object.assign({}, ESTADO_INICIAL.aparencia);
            aplicarAparencia();
            salvarStorage();
            renderAparenciaCSS();
            mostrarToast('Aparência restaurada para o padrão Trello Dark.');
        });
    }

    function renderInicioCalendarioTrello() {
        const ehPro = estado.secao === 'profissional';
        const nomesMes = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
        const ano = estado.anoCal;
        const mes = estado.mesCal;
        const primeiroDia = new Date(ano, mes, 1).getDay();
        const totalDias = new Date(ano, mes + 1, 0).getDate();
        const prefixoMes = `${ano}-${String(mes + 1).padStart(2, '0')}`;

        const lembretesSecao = estado.lembretes.filter((l) => l.secao === estado.secao);
        const lembretesMes = lembretesSecao
            .filter((l) => l.data.startsWith(prefixoMes))
            .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));

        const diasComEvento = new Set(lembretesMes.map((l) => l.data));

        let celulas = '';
        for (let i = 0; i < primeiroDia; i++) {
            celulas += '<div class="cal-dia vazio" aria-hidden="true"></div>';
        }
        for (let d = 1; d <= totalDias; d++) {
            const iso = `${prefixoMes}-${String(d).padStart(2, '0')}`;
            const ehHoje = iso === '2026-11-28';
            const sel = iso === estado.diaSelecionado;
            const temEv = diasComEvento.has(iso);
            celulas += `
                <button type="button" class="cal-dia ${ehHoje ? 'hoje' : ''} ${sel ? 'selecionado' : ''}" data-cal-dia="${iso}">
                    <span>${d}</span>
                    ${temEv ? '<span class="cal-ponto" aria-hidden="true"></span>' : ''}
                </button>
            `;
        }

        const cardsSecao = estado.kanban.filter((k) => k.secao === estado.secao);
        const colunas = estado.listasTrello[estado.secao] || ESTADO_INICIAL.listasTrello[estado.secao];
        const btnCls = classeBtnPrincipal();
        const vista = ['quadro', 'calendario', 'destaques'].includes(estado.vistaTrello) ? estado.vistaTrello : 'quadro';
        const corEtiqueta = (prio) => prio === 'alta' ? '#fb7185' : prio === 'media' ? '#ffd23d' : '#2ee6c5';

        const blocoQuadro = `
            <section aria-label="Quadro estilo Trello">
                <div class="kanban-board">
                    ${colunas.map((col, colIdx) => {
                        const itens = cardsSecao.filter((c) => c.coluna === col.id);
                        return `
                            <div class="kanban-col" data-kanban-col="${esc(col.id)}">
                                <div class="kanban-col-header">
                                    <h3 style="display:flex;align-items:center;gap:7px;">
                                        <span style="width:8px;height:8px;border-radius:50%;background:${esc(col.cor || '#38bdf8')};display:inline-block;"></span>
                                        ${esc(col.nome)}
                                    </h3>
                                    <span class="pill">${itens.length}</span>
                                </div>
                                ${itens.map((c) => `
                                    <article class="kanban-card" draggable="true" data-card-id="${c.id}">
                                        <span class="card-label-bar" style="background:${corEtiqueta(c.prioridade)};" title="Prioridade: ${esc(c.prioridade)}"></span>
                                        <div class="kanban-card-titulo">${esc(c.titulo)}</div>
                                        <div class="kanban-card-meta">
                                            <span class="pill">${esc(c.tag)}</span>
                                            <span>${esc(c.prazo || 'Sem data')}</span>
                                        </div>
                                        <div class="kanban-card-controles">
                                            ${colIdx > 0 ? `<button type="button" class="btn-ghost" data-mover="${c.id}" data-dir="-1">←</button>` : ''}
                                            ${colIdx < colunas.length - 1 ? `<button type="button" class="btn-ghost" data-mover="${c.id}" data-dir="1">→</button>` : ''}
                                            <button type="button" class="btn-ghost" data-del-card="${c.id}" style="margin-left:auto;">✕</button>
                                        </div>
                                    </article>
                                `).join('')}
                                <button type="button" class="trello-add-btn" data-add-em-col="${esc(col.id)}">+ Adicionar um cartão</button>
                            </div>
                        `;
                    }).join('')}
                    <div class="trello-add-list-col">
                        <button type="button" id="btn-nova-lista-fim" class="btn o2 btn-sm">+ Adicionar outra lista</button>
                    </div>
                </div>
            </section>
        `;

        const blocoCalendario = `
            <section class="grid-cal-layout" aria-label="Calendário e lembretes do mês">
                <article class="card">
                    <header class="card-header">
                        <h2 class="h-ico">${ICO.cal} Calendário (${ehPro ? 'FM Group' : 'Vida Pessoal'})</h2>
                        <div class="cal-controles">
                            <button type="button" id="cal-prev" class="btn-icone" aria-label="Mês anterior">‹</button>
                            <span class="cal-mes-titulo">${nomesMes[mes]} ${ano}</span>
                            <button type="button" id="cal-next" class="btn-icone" aria-label="Próximo mês">›</button>
                        </div>
                    </header>
                    <div class="cal-semana" aria-hidden="true">
                        <span>Dom</span><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span>
                    </div>
                    <div class="cal-grid">${celulas}</div>
                </article>

                <article class="card">
                    <header class="card-header">
                        <h2 class="h-ico">${ICO.bell} Lembretes de ${nomesMes[mes]}</h2>
                        <button type="button" id="btn-novo-lembrete" class="btn ${btnCls} btn-sm">+ Lembrete</button>
                    </header>
                    <p class="muted" style="font-size:0.8rem;margin-bottom:10px;">Dia selecionado: <strong>${esc(estado.diaSelecionado)}</strong></p>
                    <div class="lista-itens">
                        ${lembretesMes.length ? lembretesMes.map((l) => `
                            <div class="item-linha ${l.feito ? 'concluido' : ''}">
                                <div>
                                    <strong>${esc(l.titulo)}</strong>
                                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:0.76rem;" class="muted">
                                        <span>${esc(l.data)} · ${esc(l.hora)}</span>
                                        <span class="pill ${l.prioridade === 'alta' ? 'pill-danger' : l.prioridade === 'media' ? 'pill-yellow' : 'pill-teal'}">${esc(l.prioridade)}</span>
                                    </div>
                                </div>
                                <div class="item-acoes">
                                    <button type="button" class="btn-ghost" data-lem-alert="${l.id}" title="Disparar notificação agora">${ICO.bell}</button>
                                    <button type="button" class="btn-ghost" data-lem-toggle="${l.id}" title="Concluir">${l.feito ? '↩' : '✓'}</button>
                                    <button type="button" class="btn-ghost" data-lem-del="${l.id}" title="Excluir">✕</button>
                                </div>
                            </div>
                        `).join('') : '<p class="muted">Nenhum lembrete neste mês.</p>'}
                    </div>
                </article>
            </section>
        `;

        const { moodObj, frase: fraseHoje, musica: musicaHoje } = obterSugestaoMoodDoDia(estado.moodHoje, moodAltIdx);
        const ytLink = `https://www.youtube.com/results?search_query=${encodeURIComponent(musicaHoje.artista + ' ' + musicaHoje.titulo)}`;
        const { itens: destaquesHoje, dataFmt } = obterDestaquesDoDia();

        const blocoDestaques = `
            <!-- Hub de Atalhos com visuais coerentes com cada botão -->
            <section class="disney-hub-row" aria-label="Atalhos rápidos">
                <button type="button" class="disney-tile tile-clean-trello" data-vista-direta="quadro">
                    <div class="tile-content">
                        ${ICO.board}
                        <strong>TRELLO</strong>
                        <small>Quadros &amp; Listas</small>
                    </div>
                </button>
                <button type="button" class="disney-tile" data-hub-sec="profissional" data-hub-aba="planilhas">
                    <img src="img/fm-stage.gif" alt="" class="tile-gif">
                    <div class="tile-content">
                        <strong>CANAL FM</strong>
                        <small>Planilhas &amp; Wiki</small>
                    </div>
                </button>
                <button type="button" class="disney-tile" data-hub-sec="profissional" data-hub-aba="cronograma">
                    <img src="${GIF_WEB.mj}" data-fallback="img/mj-moonwalk.gif" alt="" class="tile-gif">
                    <div class="tile-content">
                        <strong>MOONWALK</strong>
                        <small>Efemérides &amp; Artistas</small>
                    </div>
                </button>
                <button type="button" class="disney-tile" data-hub-sec="profissional" data-hub-aba="tecladista">
                    <img src="img/perfil-tecladista.jpg" alt="" class="tile-gif">
                    <div class="tile-content">
                        <strong>TECLADO</strong>
                        <small>Eventos &amp; Repertório</small>
                    </div>
                </button>
                <button type="button" class="disney-tile tile-clean-news" data-hub-sec="${estado.secao}" data-hub-aba="noticias">
                    <div class="tile-content">
                        ${ICO.news}
                        <strong>NOTÍCIAS</strong>
                        <small>Radar de Fontes</small>
                    </div>
                </button>
            </section>

            <section class="mood-panel" aria-label="Mood, frase e música do dia">
                <div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                        <span class="meta-label h-ico">${ICO.spark} Qual o seu mood de hoje?</span>
                        <button type="button" id="btn-shuffle-mood" class="btn-link">Outra sugestão</button>
                    </div>
                    <div class="mood-pills" role="group" aria-label="Escolher mood de hoje">
                        ${Object.entries(MOODS_DIA).map(([k, m]) => `
                            <button type="button" class="mood-btn ${estado.moodHoje === k ? 'ativo' : ''}" data-mood="${k}">${esc(m.nome)}</button>
                        `).join('')}
                    </div>
                    <div class="frase-dia-box">
                        <span class="meta-label" style="display:block;margin-bottom:4px;">Frase do dia</span>
                        <p class="frase-dia-texto">${esc(fraseHoje.en || fraseHoje)}</p>${fraseHoje.pt ? `<span class="frase-traducao">${esc(fraseHoje.pt)}</span>` : ""}
                    </div>
                </div>
                <article class="musica-dia-card">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <span class="meta-label h-ico">${ICO.music} Música do dia (${esc(moodObj.nome)})</span>
                        <div class="eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
                    </div>
                    <div>
                        <h3 style="font-size:1.04rem;margin-bottom:3px;">${esc(musicaHoje.titulo)}</h3>
                        <strong style="font-size:0.84rem;color:var(--accent);">${esc(musicaHoje.artista)}</strong>
                        <p class="muted" style="font-size:0.78rem;margin-top:4px;">${esc(musicaHoje.detalhe)}</p>
                    </div>
                    <div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="btn c4 btn-sm" data-play-club-vid="${esc(musicaHoje.vid || '')}" data-play-club-tit="${esc(musicaHoje.titulo)}" data-play-club-art="${esc(musicaHoje.artista)}">${ICO.play} Tocar no JamLife</button><a href="${ytLink}" target="_blank" rel="noopener noreferrer" class="btn o1 btn-sm">YouTube ↗</a></div>
                    </div>
                </article>
            </section>

            <section class="card" aria-label="Destaques e curiosidades musicais do dia">
                <header class="card-header">
                    <h2 class="h-ico">${ICO.music} Destaques &amp; Curiosidades do Dia</h2>
                    <span class="pill pill-teal">Atualizado hoje · ${dataFmt}</span>
                </header>
                <div class="destaques-grid">
                    ${destaquesHoje.map((d) => {
                        const vid = d.videoId || extrairYoutubeId(d.url);
                        const thumb = vid ? `https://i.ytimg.com/vi/${vid}/maxresdefault.jpg` : 'img/banner-fm.jpg';
                        const thumbFb = vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : 'img/banner-fm.jpg';
                        return `
                            <article class="destaque-card">
                                <button type="button" class="destaque-thumb-btn" data-play-destaque="${d.id}" aria-label="Assistir ${esc(d.titulo)}">
                                    <img src="${thumb}" data-fallback="${thumbFb}" alt="${esc(d.titulo)}" class="destaque-thumb">
                                    <span class="destaque-badge">${esc(d.qualidade || 'HD')}</span>
                                    <span class="destaque-play" aria-hidden="true">${ICO.play}</span>
                                </button>
                                <div class="destaque-body">
                                    <strong>${esc(d.titulo)}</strong>
                                    <p class="muted">${esc(d.curiosidade)}</p>
                                    <div class="destaque-footer">
                                        <button type="button" class="btn c4 btn-sm" data-play-destaque="${d.id}">${ICO.play} Assistir HD</button>
                                        <a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer" class="btn-link" style="margin-left:auto;">${esc(d.fonte || 'YouTube')} ↗</a>
                                    </div>
                                </div>
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>

            <nav class="linktree-bar" aria-label="Links rápidos">
                <a class="lt-pill" href="https://mjbeats.com.br/" target="_blank" rel="noopener noreferrer"><img src="img/mjbeats-logo.png" alt="">MJ Beats ↗</a>
                <a class="lt-pill" href="https://mjculture.com.br/" target="_blank" rel="noopener noreferrer"><span class="lt-mono">MC</span>MJ Culture ↗</a>
                <a class="lt-pill" href="https://cartasparamichael.blogspot.com/" target="_blank" rel="noopener noreferrer"><span class="lt-mono">CM</span>Cartas para Michael ↗</a>
                <a class="lt-pill" href="https://www.mjvibe.com/" target="_blank" rel="noopener noreferrer">MJVibe ↗</a>
                <a class="lt-pill" href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
            </nav>
        `;

        appMain.innerHTML = `
            <!-- Cabeçalho limpo do Workspace com Sub-abas organizadas -->
            <section class="workspace-header-bar" aria-label="Navegação do espaço inicial">
                <div class="trello-bar-esq">
                    <strong class="brand-title" style="font-size:0.96rem;">${ehPro ? 'VIDA PROFISSIONAL / FM GROUP' : 'VIDA PESSOAL'}</strong>
                    <div class="workspace-subtabs" role="tablist">
                        <button type="button" class="subtab-btn ${vista === 'quadro' ? 'ativo' : ''}" data-vista="quadro">${ICO.board} Quadro Trello</button>
                        <button type="button" class="subtab-btn ${vista === 'calendario' ? 'ativo' : ''}" data-vista="calendario">${ICO.cal} Calendário &amp; Lembretes</button>
                        <button type="button" class="subtab-btn ${vista === 'destaques' ? 'ativo' : ''}" data-vista="destaques">${ICO.spark} Destaques &amp; Mood</button>
                    </div>
                </div>
                <div class="chips-filtro">
                    ${vista === 'quadro' ? `<button type="button" id="btn-novo-card" class="btn ${btnCls} btn-sm">+ Novo Cartão</button><button type="button" id="btn-nova-lista" class="btn g4 btn-sm">+ Nova Lista</button>` : ''}
                </div>
            </section>

            ${vista === 'quadro' ? (blocoQuadro + blocoDestaques) : vista === 'calendario' ? blocoCalendario : blocoDestaques}
        `;

        // Eventos da aba Início
        appMain.querySelectorAll('[data-hub-aba]').forEach((b) => {
            b.addEventListener('click', () => {
                if (b.dataset.hubAba === 'cronograma') dispararMoonwalkFX('Canal FM · Efemérides ✦');
                if (b.dataset.hubAba === 'tecladista') tocarDrumFillPhil();
                entrarNaSecao(b.dataset.hubSec, b.dataset.hubAba);
            });
        });

        appMain.querySelectorAll('[data-mood]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.moodHoje = b.dataset.mood;
                moodAltIdx = 0;
                salvarStorage();
                renderInicioCalendarioTrello();
                mostrarToast(`Mood "${MOODS_DIA[estado.moodHoje].nome}" selecionado!`);
            });
        });
        if ($('#btn-shuffle-mood')) {
            $('#btn-shuffle-mood').addEventListener('click', () => {
                moodAltIdx++;
                renderInicioCalendarioTrello();
            });
        }

        appMain.querySelectorAll('[data-play-destaque]').forEach((b) => {
            b.addEventListener('click', () => {
                const item = estado.destaquesMusicais.find((x) => x.id === b.dataset.playDestaque);
                if (item) abrirPlayerDestaque(item);
            });
        });
        if ($('#btn-trocar-quote')) {
            $('#btn-trocar-quote').addEventListener('click', () => {
                quoteIdx = (quoteIdx + 1) % QUOTES_ARTISTAS.length;
                renderInicioCalendarioTrello();
            });
        }
        appMain.querySelectorAll('[data-era]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.aparencia.ink = '#040714';
                aplicarEra(b.dataset.era);
                renderInicioCalendarioTrello();
                mostrarToast(`Vibe "${ERAS_MUSICAIS[b.dataset.era].nome}" ativada!`);
            });
        });
        appMain.querySelectorAll('[data-atalho-aba]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.aba = b.dataset.atalhoAba;
                salvarStorage();
                renderMenu();
                renderAba();
            });
        });

        appMain.querySelectorAll('[data-vista]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.vistaTrello = b.dataset.vista;
                salvarStorage();
                renderInicioCalendarioTrello();
            });
        });

        const abrirNovaLista = () => {
            abrirModal('Nova Lista no Quadro Trello', `
                <form id="form-lista-trello" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="lt-nome">Nome da lista</label>
                        <input type="text" id="lt-nome" class="campo-texto" required placeholder="Ex.: Em Revisão, Ideias, Urgente">
                    </div>
                    <div class="campo-grupo">
                        <label for="lt-cor">Cor do indicador</label>
                        <input type="color" id="lt-cor" value="#579dff" style="width:52px;height:36px;border:none;background:transparent;">
                    </div>
                    <button type="submit" class="btn c3 btn-full">Criar Lista</button>
                </form>
            `);
            $('#form-lista-trello').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.listasTrello[estado.secao].push({
                    id: uid('col'),
                    nome: $('#lt-nome').value.trim(),
                    cor: $('#lt-cor').value
                });
                salvarStorage();
                fecharModal();
                renderInicioCalendarioTrello();
            });
        };
        if ($('#btn-nova-lista')) $('#btn-nova-lista').addEventListener('click', abrirNovaLista);
        if ($('#btn-nova-lista-fim')) $('#btn-nova-lista-fim').addEventListener('click', abrirNovaLista);

        if ($('#cal-prev')) {
            $('#cal-prev').addEventListener('click', () => {
                if (estado.mesCal === 0) { estado.mesCal = 11; estado.anoCal--; } else { estado.mesCal--; }
                salvarStorage();
                renderInicioCalendarioTrello();
            });
        }
        if ($('#cal-next')) {
            $('#cal-next').addEventListener('click', () => {
                if (estado.mesCal === 11) { estado.mesCal = 0; estado.anoCal++; } else { estado.mesCal++; }
                salvarStorage();
                renderInicioCalendarioTrello();
            });
        }

        appMain.querySelectorAll('[data-cal-dia]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.diaSelecionado = b.dataset.calDia;
                salvarStorage();
                renderInicioCalendarioTrello();
            });
        });

        if ($('#btn-novo-lembrete')) $('#btn-novo-lembrete').addEventListener('click', () => {
            abrirModal('Novo Lembrete', `
                <form id="form-lembrete" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="lem-titulo">Descrição do lembrete</label>
                        <input type="text" id="lem-titulo" class="campo-texto" required placeholder="Ex.: Gravar review ou pagar conta">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="lem-data">Data</label>
                            <input type="date" id="lem-data" class="campo-texto" value="${esc(estado.diaSelecionado)}" required>
                        </div>
                        <div class="campo-grupo">
                            <label for="lem-hora">Horário</label>
                            <input type="time" id="lem-hora" class="campo-texto" value="18:00" required>
                        </div>
                        <div class="campo-grupo">
                            <label for="lem-prio">Prioridade</label>
                            <select id="lem-prio" class="campo-select">
                                <option value="alta">Alta</option>
                                <option value="media" selected>Média</option>
                                <option value="baixa">Baixa</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Salvar Lembrete</button>
                </form>
            `);
            $('#form-lembrete').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.lembretes.push({
                    id: uid('lem'),
                    secao: estado.secao,
                    titulo: $('#lem-titulo').value.trim(),
                    data: $('#lem-data').value,
                    hora: $('#lem-hora').value,
                    prioridade: $('#lem-prio').value,
                    feito: false
                });
                salvarStorage();
                fecharModal();
                mostrarToast('Lembrete adicionado ao calendário!');
                renderInicioCalendarioTrello();
            });
        });

        appMain.querySelectorAll('[data-lem-alert]').forEach((b) => {
            b.addEventListener('click', () => {
                const l = estado.lembretes.find((x) => x.id === b.dataset.lemAlert);
                if (l) dispararNotificacao('Lembrete JamLife', `${l.titulo} (${l.data} ${l.hora})`);
            });
        });
        appMain.querySelectorAll('[data-lem-toggle]').forEach((b) => {
            b.addEventListener('click', () => {
                const l = estado.lembretes.find((x) => x.id === b.dataset.lemToggle);
                if (l) { l.feito = !l.feito; salvarStorage(); renderInicioCalendarioTrello(); }
            });
        });
        appMain.querySelectorAll('[data-lem-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.lembretes = estado.lembretes.filter((x) => x.id !== b.dataset.lemDel);
                salvarStorage();
                renderInicioCalendarioTrello();
            });
        });

        const abrirNovoCard = (colInicial = colunas[0].id) => {
            abrirModal('Novo Cartão no Quadro Trello', `
                <form id="form-card" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="card-titulo">Título do cartão</label>
                        <input type="text" id="card-titulo" class="campo-texto" required placeholder="O que precisa ser feito?">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="card-col">Lista</label>
                            <select id="card-col" class="campo-select">
                                ${colunas.map((c) => `<option value="${esc(c.id)}" ${c.id === colInicial ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="campo-grupo">
                            <label for="card-prio">Cor da etiqueta</label>
                            <select id="card-prio" class="campo-select">
                                <option value="alta">Vermelha (Urgente)</option>
                                <option value="media" selected>Amarela (Atenção)</option>
                                <option value="baixa">Verde (Normal)</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="card-tag">Etiqueta</label>
                            <input type="text" id="card-tag" class="campo-texto" value="${ehPro ? 'Canal FM' : 'Pessoal'}">
                        </div>
                        <div class="campo-grupo">
                            <label for="card-prazo">Prazo</label>
                            <input type="date" id="card-prazo" class="campo-texto" value="${esc(estado.diaSelecionado)}">
                        </div>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Criar Cartão</button>
                </form>
            `);
            $('#form-card').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.kanban.push({
                    id: uid('k'),
                    secao: estado.secao,
                    coluna: $('#card-col').value,
                    titulo: $('#card-titulo').value.trim(),
                    tag: $('#card-tag').value.trim() || 'Geral',
                    prioridade: $('#card-prio').value,
                    prazo: $('#card-prazo').value
                });
                salvarStorage();
                fecharModal();
                renderInicioCalendarioTrello();
            });
        };
        if ($('#btn-novo-card')) $('#btn-novo-card').addEventListener('click', () => abrirNovoCard(colunas[0].id));
        appMain.querySelectorAll('[data-vista-direta]').forEach((b) => {
            b.addEventListener('click', () => { estado.vistaTrello = b.dataset.vistaDireta; salvarStorage(); renderInicioCalendarioTrello(); });
        });
        appMain.querySelectorAll('[data-add-em-col]').forEach((b) => {
            b.addEventListener('click', () => abrirNovoCard(b.dataset.addEmCol));
        });

        const ordemCols = colunas.map((c) => c.id);
        appMain.querySelectorAll('[data-mover]').forEach((b) => {
            b.addEventListener('click', () => {
                const c = estado.kanban.find((x) => x.id === b.dataset.mover);
                if (!c) return;
                const idx = ordemCols.indexOf(c.coluna) + Number(b.dataset.dir);
                if (idx >= 0 && idx < ordemCols.length) {
                    c.coluna = ordemCols[idx];
                    salvarStorage();
                    renderInicioCalendarioTrello();
                }
            });
        });
        appMain.querySelectorAll('[data-del-card]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.kanban = estado.kanban.filter((x) => x.id !== b.dataset.delCard);
                salvarStorage();
                renderInicioCalendarioTrello();
            });
        });

        // Drag and Drop nativo nas colunas do Trello
        appMain.querySelectorAll('.kanban-card').forEach((cardEl) => {
            cardEl.addEventListener('dragstart', () => { dragCardId = cardEl.dataset.cardId; });
        });
        appMain.querySelectorAll('.kanban-col').forEach((colEl) => {
            colEl.addEventListener('dragover', (e) => { e.preventDefault(); colEl.classList.add('drag-over'); });
            colEl.addEventListener('dragleave', () => colEl.classList.remove('drag-over'));
            colEl.addEventListener('drop', (e) => {
                e.preventDefault();
                colEl.classList.remove('drag-over');
                const c = estado.kanban.find((x) => x.id === dragCardId);
                if (c) {
                    c.coluna = colEl.dataset.kanbanCol;
                    salvarStorage();
                    renderInicioCalendarioTrello();
                }
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PESSOAL — WISHLIST COM RASTREIO DE QUEDA DE PREÇO
       ========================================================================== */
    function menorOferta(item) {
        if (!item.ofertas || !item.ofertas.length) return { loja: '—', preco: 0, url: '' };
        return item.ofertas.reduce((min, cur) => (cur.preco < min.preco ? cur : min), item.ofertas[0]);
    }

    function renderWishlist() {
        const totalMinimo = estado.wishlist.reduce((acc, w) => acc + menorOferta(w).preco, 0);
        const alertasAtivos = estado.wishlist.filter((w) => menorOferta(w).preco <= w.precoAlvo).length;

        appMain.innerHTML = `
            <section class="grid-3">
                <article class="card">
                    <span class="muted">Itens monitorados</span>
                    <h2 style="font-size:1.7rem;margin-top:4px;">${estado.wishlist.length}</h2>
                </article>
                <article class="card">
                    <span class="muted">Soma pelo menor preço</span>
                    <h2 style="font-size:1.7rem;margin-top:4px;color:var(--teal);">${formatarMoeda(totalMinimo)}</h2>
                </article>
                <article class="card">
                    <span class="muted">Abaixo da meta de preço</span>
                    <h2 style="font-size:1.7rem;margin-top:4px;color:var(--yellow);">${alertasAtivos} alerta(s)</h2>
                </article>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Wishlist &amp; Comparador de Lojas</h2>
                    <div class="chips-filtro">
                        <button type="button" id="btn-simular-queda" class="btn h2 btn-sm">Checar quedas de preço</button>
                        <button type="button" id="btn-add-wish" class="btn c2 btn-sm">+ Adicionar Produto</button>
                    </div>
                </header>

                <div class="grid-2">
                    ${estado.wishlist.map((w) => {
                        const melhor = menorOferta(w);
                        const atingiu = melhor.preco <= w.precoAlvo;
                        const quedaPct = w.precoAnterior > melhor.preco
                            ? Math.round(((w.precoAnterior - melhor.preco) / w.precoAnterior) * 100)
                            : 0;
                        const ofertasOrd = [...w.ofertas].sort((a, b) => a.preco - b.preco);

                        return `
                            <article class="wishlist-card ${atingiu ? 'meta-atingida' : ''}">
                                <div class="card-header" style="margin-bottom:0;">
                                    <div>
                                        <span class="pill pill">${esc(w.categoria)}</span>
                                        ${atingiu ? '<span class="pill pill-teal">Meta atingida!</span>' : ''}
                                        ${quedaPct > 0 ? `<span class="pill pill-yellow">-${quedaPct}%</span>` : ''}
                                        <h3 style="margin-top:6px;">${esc(w.nome)}</h3>
                                    </div>
                                    <button type="button" class="btn-ghost btn-sm" data-wish-del="${w.id}">✕</button>
                                </div>

                                <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                                    <div>
                                        <small class="muted">Menor preço agora (${esc(melhor.loja)})</small>
                                        <div class="preco-destaque">${formatarMoeda(melhor.preco)}</div>
                                    </div>
                                    <div style="text-align:right;">
                                        <small class="muted">Sua meta: <strong>${formatarMoeda(w.precoAlvo)}</strong></small><br>
                                        <small class="muted">Antes: <s>${formatarMoeda(w.precoAnterior)}</s></small>
                                    </div>
                                </div>

                                <table class="lojas-tabela">
                                    <thead>
                                        <tr><th>Loja</th><th>Preço</th><th>Ação</th></tr>
                                    </thead>
                                    <tbody>
                                        ${ofertasOrd.map((of, idx) => `
                                            <tr class="${idx === 0 ? 'menor-preco' : ''}">
                                                <td>${esc(of.loja)} ${idx === 0 ? '★' : ''}</td>
                                                <td>${formatarMoeda(of.preco)}</td>
                                                <td><a href="${esc(of.url)}" target="_blank" rel="noopener noreferrer">Ver oferta ↗</a></td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>

                                <button type="button" class="btn o2 btn-sm" data-wish-oferta="${w.id}">+ Registrar preço em outra loja</button>
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>
        `;

        $('#btn-add-wish').addEventListener('click', () => {
            abrirModal('Novo Produto na Wishlist', `
                <form id="form-wish" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="w-nome">Produto</label>
                        <input type="text" id="w-nome" class="campo-texto" required placeholder="Ex.: Interface de áudio Scarlett 2i2">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="w-cat">Categoria</label>
                            <input type="text" id="w-cat" class="campo-texto" value="Equipamento">
                        </div>
                        <div class="campo-grupo">
                            <label for="w-meta">Preço-alvo (R$)</label>
                            <input type="number" id="w-meta" class="campo-texto" step="0.01" required placeholder="500">
                        </div>
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="w-loja">Loja inicial</label>
                            <input type="text" id="w-loja" class="campo-texto" required placeholder="Amazon Brasil">
                        </div>
                        <div class="campo-grupo">
                            <label for="w-preco">Preço atual (R$)</label>
                            <input type="number" id="w-preco" class="campo-texto" step="0.01" required placeholder="599">
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="w-url">Link do produto (opcional)</label>
                        <input type="url" id="w-url" class="campo-texto" placeholder="https://...">
                    </div>
                    <button type="submit" class="btn c3 btn-full">Salvar na Wishlist</button>
                </form>
            `);
            $('#form-wish').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const preco = Number($('#w-preco').value);
                const nome = $('#w-nome').value.trim();
                const url = $('#w-url').value.trim() || `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(nome)}`;
                estado.wishlist.unshift({
                    id: uid('w'),
                    nome,
                    categoria: $('#w-cat').value.trim() || 'Geral',
                    precoAlvo: Number($('#w-meta').value),
                    precoAnterior: preco,
                    ofertas: [{ loja: $('#w-loja').value.trim(), preco, url }]
                });
                salvarStorage();
                fecharModal();
                renderMenu();
                renderWishlist();
            });
        });

        $('#btn-simular-queda').addEventListener('click', () => {
            let quedas = 0;
            estado.wishlist.forEach((w) => {
                if (w.ofertas.length) {
                    const alvo = w.ofertas[Math.floor(Math.random() * w.ofertas.length)];
                    const novo = Math.max(10, Math.round(alvo.preco * 0.94));
                    if (novo < alvo.preco) {
                        w.precoAnterior = Math.max(w.precoAnterior, alvo.preco);
                        alvo.preco = novo;
                        quedas++;
                    }
                }
            });
            salvarStorage();
            renderMenu();
            renderWishlist();
            dispararNotificacao('Rastreador de Preços', `${quedas} oferta(s) atualizada(s) com queda de preço!`);
        });

        appMain.querySelectorAll('[data-wish-oferta]').forEach((b) => {
            b.addEventListener('click', () => {
                const w = estado.wishlist.find((x) => x.id === b.dataset.wishOferta);
                if (!w) return;
                abrirModal(`Nova cotação · ${w.nome}`, `
                    <form id="form-oferta" class="lista-itens">
                        <div class="form-grid">
                            <div class="campo-grupo">
                                <label for="of-loja">Nome da loja</label>
                                <input type="text" id="of-loja" class="campo-texto" required placeholder="Ex.: Mercado Livre">
                            </div>
                            <div class="campo-grupo">
                                <label for="of-preco">Preço encontrado (R$)</label>
                                <input type="number" id="of-preco" class="campo-texto" step="0.01" required>
                            </div>
                        </div>
                        <div class="campo-grupo">
                            <label for="of-url">Link da loja</label>
                            <input type="url" id="of-url" class="campo-texto" placeholder="https://...">
                        </div>
                        <button type="submit" class="btn c4 btn-full">Comparar e Salvar</button>
                    </form>
                `);
                $('#form-oferta').addEventListener('submit', (ev) => {
                    ev.preventDefault();
                    const preco = Number($('#of-preco').value);
                    const loja = $('#of-loja').value.trim();
                    const url = $('#of-url').value.trim() || `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(w.nome + ' ' + loja)}`;
                    w.ofertas.push({ loja, preco, url });
                    salvarStorage();
                    fecharModal();
                    if (preco <= w.precoAlvo) {
                        dispararNotificacao('Meta de Preço Atingida!', `${w.nome} por ${formatarMoeda(preco)} na ${loja}`);
                    }
                    renderMenu();
                    renderWishlist();
                });
            });
        });

        appMain.querySelectorAll('[data-wish-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.wishlist = estado.wishlist.filter((x) => x.id !== b.dataset.wishDel);
                salvarStorage();
                renderMenu();
                renderWishlist();
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PESSOAL — PLANOS FUTUROS COM CATEGORIAS CUSTOMIZÁVEIS
       ========================================================================== */
    function renderPlanos() {
        const filtrados = filtroPlanoCat === 'todos'
            ? estado.planos
            : estado.planos.filter((p) => p.categoriaId === filtroPlanoCat);

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2>Planos Futuros &amp; Categorias</h2>
                    <div class="chips-filtro">
                        <button type="button" id="btn-nova-cat" class="btn o2 btn-sm">+ Nova Categoria</button>
                        <button type="button" id="btn-novo-plano" class="btn c2 btn-sm">+ Novo Plano</button>
                    </div>
                </header>

                <div class="chips-filtro" style="margin-bottom:18px;">
                    <button type="button" class="chip-btn ${filtroPlanoCat === 'todos' ? 'ativo' : ''}" data-cat-filtro="todos">Todas (${estado.planos.length})</button>
                    ${estado.categoriasPlanos.map((c) => `
                        <button type="button" class="chip-btn ${filtroPlanoCat === c.id ? 'ativo' : ''}" data-cat-filtro="${c.id}">
                            <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${esc(c.cor)};margin-right:4px;"></span>
                            ${esc(c.nome)}
                        </button>
                    `).join('')}
                </div>

                <div class="grid-2">
                    ${filtrados.map((p) => {
                        const cat = estado.categoriasPlanos.find((c) => c.id === p.categoriaId) || { nome: 'Geral', cor: '#ff7a3d' };
                        const total = p.etapas.length || 1;
                        const feitas = p.etapas.filter((e) => e.feito).length;
                        const pct = Math.round((feitas / total) * 100);
                        return `
                            <article class="card" style="background:var(--ink-soft);">
                                <div class="card-header">
                                    <div>
                                        <span class="pill" style="background:${esc(cat.cor)}22;color:${esc(cat.cor)};">${esc(cat.nome)}</span>
                                        <h3 style="margin-top:6px;">${esc(p.titulo)}</h3>
                                    </div>
                                    <button type="button" class="btn-ghost btn-sm" data-plano-del="${p.id}">✕</button>
                                </div>
                                <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:6px;" class="muted">
                                    <span>Meta: ${esc(p.prazo || 'Sem prazo')}</span>
                                    <strong>${pct}% concluído</strong>
                                </div>
                                <div class="barra-progresso" style="margin-bottom:14px;">
                                    <div class="barra-progresso-fill" style="width:${pct}%;"></div>
                                </div>
                                <div class="lista-itens">
                                    ${p.etapas.map((et, idx) => `
                                        <label class="item-linha ${et.feito ? 'concluido' : ''}" style="cursor:pointer;padding:8px 10px;">
                                            <span style="display:flex;align-items:center;gap:8px;">
                                                <input type="checkbox" ${et.feito ? 'checked' : ''} data-plano-check="${p.id}" data-etapa-idx="${idx}">
                                                <span>${esc(et.texto)}</span>
                                            </span>
                                        </label>
                                    `).join('')}
                                </div>
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>
        `;

        appMain.querySelectorAll('[data-cat-filtro]').forEach((b) => {
            b.addEventListener('click', () => { filtroPlanoCat = b.dataset.catFiltro; renderPlanos(); });
        });

        appMain.querySelectorAll('[data-plano-check]').forEach((chk) => {
            chk.addEventListener('change', () => {
                const p = estado.planos.find((x) => x.id === chk.dataset.planoCheck);
                if (p) {
                    p.etapas[Number(chk.dataset.etapaIdx)].feito = chk.checked;
                    salvarStorage();
                    renderPlanos();
                }
            });
        });

        appMain.querySelectorAll('[data-plano-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.planos = estado.planos.filter((x) => x.id !== b.dataset.planoDel);
                salvarStorage();
                renderPlanos();
            });
        });

        $('#btn-nova-cat').addEventListener('click', () => {
            abrirModal('Criar Categoria de Planos', `
                <form id="form-cat" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="cat-nome">Nome da categoria</label>
                        <input type="text" id="cat-nome" class="campo-texto" required placeholder="Ex.: Finanças, Saúde, Projeto Solo">
                    </div>
                    <div class="campo-grupo">
                        <label for="cat-cor">Cor de destaque</label>
                        <input type="color" id="cat-cor" value="#ffd23d" style="width:64px;height:38px;border:none;background:transparent;">
                    </div>
                    <button type="submit" class="btn c3 btn-full">Criar Categoria</button>
                </form>
            `);
            $('#form-cat').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.categoriasPlanos.push({
                    id: uid('cat'),
                    nome: $('#cat-nome').value.trim(),
                    cor: $('#cat-cor').value
                });
                salvarStorage();
                fecharModal();
                renderPlanos();
            });
        });

        $('#btn-novo-plano').addEventListener('click', () => {
            abrirModal('Novo Plano Futuro', `
                <form id="form-plano" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="pl-titulo">Título do plano</label>
                        <input type="text" id="pl-titulo" class="campo-texto" required placeholder="Ex.: Comprar sintetizador secundário">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="pl-cat">Categoria</label>
                            <select id="pl-cat" class="campo-select">
                                ${estado.categoriasPlanos.map((c) => `<option value="${c.id}">${esc(c.nome)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="campo-grupo">
                            <label for="pl-prazo">Prazo estimado</label>
                            <input type="date" id="pl-prazo" class="campo-texto" value="2027-06-01">
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="pl-etapas">Etapas (uma por linha)</label>
                        <textarea id="pl-etapas" class="campo-textarea" placeholder="Pesquisar modelos&#10;Juntar valor&#10;Testar em loja"></textarea>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Salvar Plano</button>
                </form>
            `);
            $('#form-plano').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const linhas = $('#pl-etapas').value.split('\n').map((s) => s.trim()).filter(Boolean);
                estado.planos.unshift({
                    id: uid('p'),
                    categoriaId: $('#pl-cat').value,
                    titulo: $('#pl-titulo').value.trim(),
                    prazo: $('#pl-prazo').value,
                    etapas: (linhas.length ? linhas : ['Definir primeiro passo']).map((t) => ({ texto: t, feito: false }))
                });
                salvarStorage();
                fecharModal();
                renderPlanos();
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PESSOAL — E-MAIL (VÍNCULO LOCALSERVER + TRIAGEM)
       ========================================================================== */
    function renderEmails() {
        const cats = ['Todas', 'Urgente', 'Canal', 'Música'];
        const lista = estado.emails.filter((e) => {
            if (filtroEmailCat === 'Todas') return true;
            if (filtroEmailCat === 'Urgente') return e.urgente || e.categoria === 'Urgente';
            return e.categoria === filtroEmailCat;
        });

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2>Conexão com E-mail (Localserver / Importação)</h2>
                    <span class="pill ${estado.emailConfig.sincronizado ? 'pill-teal' : 'pill-yellow'}">
                        ${estado.emailConfig.sincronizado ? 'Configurado: ' + esc(estado.emailConfig.endereco) : 'Modo local / demonstração'}
                    </span>
                </header>
                <form id="form-email-cfg" class="form-grid" style="align-items:end;">
                    <div class="campo-grupo">
                        <label for="cfg-email-end">Seu e-mail principal</label>
                        <input type="email" id="cfg-email-end" class="campo-texto" value="${esc(estado.emailConfig.endereco)}" placeholder="voce@gmail.com">
                    </div>
                    <div class="campo-grupo">
                        <label for="cfg-email-prov">Modo de vínculo</label>
                        <select id="cfg-email-prov" class="campo-select">
                            <option ${estado.emailConfig.provedor.includes('Gmail') ? 'selected' : ''}>Gmail (IMAP Localserver)</option>
                            <option ${estado.emailConfig.provedor.includes('Outlook') ? 'selected' : ''}>Outlook / Exchange (Localserver)</option>
                            <option ${estado.emailConfig.provedor.includes('Importação') ? 'selected' : ''}>Importação manual (.eml / .json)</option>
                        </select>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="submit" class="btn c4 btn-sm">Salvar vínculo</button>
                        <label class="btn o1 btn-sm" style="cursor:pointer;">
                            Importar .json/.eml
                            <input type="file" id="input-email-file" accept=".json,.eml,.txt" hidden>
                        </label>
                    </div>
                </form>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Mensagens Importantes</h2>
                    <div class="chips-filtro">
                        ${cats.map((c) => `<button type="button" class="chip-btn ${filtroEmailCat === c ? 'ativo' : ''}" data-em-cat="${c}">${c}</button>`).join('')}
                    </div>
                </header>
                <div class="lista-itens">
                    ${lista.map((em) => `
                        <article class="item-linha" style="${!em.lido ? 'border-left:3px solid var(--accent);' : ''}">
                            <div>
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <strong>${esc(em.assunto)}</strong>
                                    ${em.urgente ? '<span class="pill pill-danger">Importante</span>' : ''}
                                    <span class="pill pill-teal">${esc(em.categoria)}</span>
                                </div>
                                <small class="muted">De: ${esc(em.remetente)} · ${esc(em.data)}</small>
                                <p style="font-size:0.88rem;margin-top:6px;">${esc(em.resumo)}</p>
                            </div>
                            <div class="item-acoes" style="flex-direction:column;align-items:flex-end;">
                                <button type="button" class="btn o1 btn-sm" data-em-trello="${em.id}">+ Trello</button>
                                <button type="button" class="btn-ghost btn-sm" data-em-lido="${em.id}">${em.lido ? 'Marcar não lido' : 'Marcar lido'}</button>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </section>
        `;

        $('#form-email-cfg').addEventListener('submit', (ev) => {
            ev.preventDefault();
            estado.emailConfig.endereco = $('#cfg-email-end').value.trim();
            estado.emailConfig.provedor = $('#cfg-email-prov').value;
            estado.emailConfig.sincronizado = Boolean(estado.emailConfig.endereco);
            salvarStorage();
            mostrarToast('Configuração de e-mail salva!');
            renderEmails();
        });

        $('#input-email-file').addEventListener('change', (ev) => {
            const file = ev.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const txt = String(reader.result || '');
                if (file.name.endsWith('.json')) {
                    try {
                        const arr = JSON.parse(txt);
                        if (Array.isArray(arr)) {
                            arr.forEach((m) => estado.emails.unshift({
                                id: uid('em'),
                                remetente: m.remetente || m.from || 'Importado',
                                assunto: m.assunto || m.subject || 'Sem assunto',
                                data: m.data || m.date || 'Agora',
                                categoria: m.categoria || 'Urgente',
                                urgente: true,
                                lido: false,
                                resumo: m.resumo || m.body || ''
                            }));
                        }
                    } catch (e) {
                        mostrarToast('JSON inválido.', 'erro');
                    }
                } else {
                    const subj = (txt.match(/^Subject:\s*(.+)$/im) || [])[1] || file.name;
                    const from = (txt.match(/^From:\s*(.+)$/im) || [])[1] || 'Arquivo .eml';
                    estado.emails.unshift({
                        id: uid('em'),
                        remetente: from,
                        assunto: subj,
                        data: 'Importado agora',
                        categoria: 'Urgente',
                        urgente: true,
                        lido: false,
                        resumo: txt.slice(0, 180).replace(/\s+/g, ' ')
                    });
                }
                salvarStorage();
                renderMenu();
                renderEmails();
                mostrarToast('Mensagem importada para sua caixa!');
            };
            reader.readAsText(file);
        });

        appMain.querySelectorAll('[data-em-cat]').forEach((b) => {
            b.addEventListener('click', () => { filtroEmailCat = b.dataset.emCat; renderEmails(); });
        });
        appMain.querySelectorAll('[data-em-lido]').forEach((b) => {
            b.addEventListener('click', () => {
                const em = estado.emails.find((x) => x.id === b.dataset.emLido);
                if (em) { em.lido = !em.lido; salvarStorage(); renderMenu(); renderEmails(); }
            });
        });
        appMain.querySelectorAll('[data-em-trello]').forEach((b) => {
            b.addEventListener('click', () => {
                const em = estado.emails.find((x) => x.id === b.dataset.emTrello);
                if (!em) return;
                estado.kanban.unshift({
                    id: uid('k'),
                    secao: em.categoria === 'Canal' || em.categoria === 'Música' ? 'profissional' : 'pessoal',
                    coluna: 'fazer',
                    titulo: `E-mail: ${em.assunto}`,
                    tag: em.categoria,
                    prioridade: 'alta',
                    prazo: estado.diaSelecionado
                });
                salvarStorage();
                mostrarToast('E-mail transformado em cartão no Trello!');
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PESSOAL — RECOMENDAÇÕES MUSICAIS (HISTÓRICO YOUTUBE)
       ========================================================================== */
    /* ---------- CATÁLOGO DE CLÁSSICOS POR DÉCADA E ÁLBUNS MAIS ACLAMADOS ---------- */
    const CATALOGO_GENEROS = {
        'Pop': {
            decadas: {
                'Anos 70': [
                    { musica: 'Don’t Stop ’Til You Get Enough', artista: 'Michael Jackson (1979)' },
                    { musica: 'Dancing Queen', artista: 'ABBA (1976)' },
                    { musica: 'Silly Love Songs', artista: 'Paul McCartney & Wings (1976)' }
                ],
                'Anos 80': [
                    { musica: 'Billie Jean', artista: 'Michael Jackson (1982)' },
                    { musica: 'Like a Prayer', artista: 'Madonna (1989)' },
                    { musica: 'In the Air Tonight', artista: 'Phil Collins (1981)' }
                ],
                'Anos 90': [
                    { musica: 'Black or White', artista: 'Michael Jackson (1991)' },
                    { musica: 'I Will Always Love You', artista: 'Whitney Houston (1992)' },
                    { musica: 'Vogue', artista: 'Madonna (1990)' }
                ],
                'Anos 2000+': [
                    { musica: 'Get Lucky', artista: 'Daft Punk feat. Pharrell (2013)' },
                    { musica: 'Blinding Lights', artista: 'The Weeknd (2019)' },
                    { musica: 'Uptown Funk', artista: 'Mark Ronson & Bruno Mars (2014)' }
                ]
            },
            albuns: [
                { titulo: 'Thriller', artista: 'Michael Jackson', ano: 1982, nota: 'Álbum mais vendido da história; produção impecável de Quincy Jones.' },
                { titulo: 'Purple Rain', artista: 'Prince & The Revolution', ano: 1984, nota: 'Fusão definitiva de pop, funk, rock e sintetizadores.' },
                { titulo: 'No Jacket Required', artista: 'Phil Collins', ano: 1985, nota: 'Marco do pop dos anos 80, vencedor do Grammy de Álbum do Ano.' },
                { titulo: 'Ray of Light', artista: 'Madonna', ano: 1998, nota: 'Aclamado pela reinvenção eletrônica e produção atmosférica.' }
            ]
        },
        'Rock': {
            decadas: {
                'Anos 70': [
                    { musica: 'Bohemian Rhapsody', artista: 'Queen (1975)' },
                    { musica: 'Hotel California', artista: 'Eagles (1976)' },
                    { musica: 'Wish You Were Here', artista: 'Pink Floyd (1975)' }
                ],
                'Anos 80': [
                    { musica: 'Africa', artista: 'Toto (1982)' },
                    { musica: 'Beat It', artista: 'Michael Jackson & Eddie Van Halen (1982)' },
                    { musica: 'Every Breath You Take', artista: 'The Police (1983)' }
                ],
                'Anos 90': [
                    { musica: 'Smells Like Teen Spirit', artista: 'Nirvana (1991)' },
                    { musica: 'Paranoid Android', artista: 'Radiohead (1997)' },
                    { musica: 'November Rain', artista: 'Guns N’ Roses (1991)' }
                ],
                'Anos 2000+': [
                    { musica: 'Mr. Brightside', artista: 'The Killers (2003)' },
                    { musica: 'Seven Nation Army', artista: 'The White Stripes (2003)' },
                    { musica: 'The Less I Know the Better', artista: 'Tame Impala (2015)' }
                ]
            },
            albuns: [
                { titulo: 'The Dark Side of the Moon', artista: 'Pink Floyd', ano: 1973, nota: 'Referência absoluta em concepção sonora e teclados analógicos.' },
                { titulo: 'Rumours', artista: 'Fleetwood Mac', ano: 1977, nota: 'Clássico atemporal de composição e arranjos vocais.' },
                { titulo: 'Toto IV', artista: 'Toto', ano: 1982, nota: 'Obra-prima de músicos de estúdio (vencedor do Grammy de Álbum do Ano).' },
                { titulo: 'OK Computer', artista: 'Radiohead', ano: 1997, nota: 'Um dos discos mais influentes do rock moderno.' }
            ]
        },
        'R&B / Soul': {
            decadas: {
                'Anos 70': [
                    { musica: 'Superstition', artista: 'Stevie Wonder (1972)' },
                    { musica: 'What’s Going On', artista: 'Marvin Gaye (1971)' },
                    { musica: 'Let’s Stay Together', artista: 'Al Green (1971)' }
                ],
                'Anos 80': [
                    { musica: 'Human Nature', artista: 'Michael Jackson (1982)' },
                    { musica: 'Never Too Much', artista: 'Luther Vandross (1981)' },
                    { musica: 'Saving All My Love for You', artista: 'Whitney Houston (1985)' }
                ],
                'Anos 90': [
                    { musica: 'Remember the Time', artista: 'Michael Jackson (1992)' },
                    { musica: 'No Diggity', artista: 'Blackstreet (1996)' },
                    { musica: 'Doo Wop (That Thing)', artista: 'Lauryn Hill (1998)' }
                ],
                'Anos 2000+': [
                    { musica: 'Fallin’', artista: 'Alicia Keys (2001)' },
                    { musica: 'Crazy in Love', artista: 'Beyoncé (2003)' },
                    { musica: 'Leave the Door Open', artista: 'Silk Sonic (2021)' }
                ]
            },
            albuns: [
                { titulo: 'Songs in the Key of Life', artista: 'Stevie Wonder', ano: 1976, nota: 'Obra monumental de soul, funk e arranjos de teclado.' },
                { titulo: 'What’s Going On', artista: 'Marvin Gaye', ano: 1971, nota: 'Marco artístico e social da Motown e da música negra.' },
                { titulo: 'Off the Wall', artista: 'Michael Jackson', ano: 1979, nota: 'Ponte perfeita entre R&B, soul, disco e pop moderno.' },
                { titulo: 'The Miseducation of Lauryn Hill', artista: 'Lauryn Hill', ano: 1998, nota: 'Clássico unânime de neo-soul e hip-hop dos anos 90.' }
            ]
        },
        'Funk / Disco': {
            decadas: {
                'Anos 70': [
                    { musica: 'September', artista: 'Earth, Wind & Fire (1978)' },
                    { musica: 'Le Freak', artista: 'Chic (1978)' },
                    { musica: 'Play That Funky Music', artista: 'Wild Cherry (1976)' }
                ],
                'Anos 80': [
                    { musica: 'Give Me the Night', artista: 'George Benson (1980)' },
                    { musica: 'Wanna Be Startin’ Somethin’', artista: 'Michael Jackson (1982)' },
                    { musica: 'Kiss', artista: 'Prince (1986)' }
                ],
                'Anos 90': [
                    { musica: 'Virtual Insanity', artista: 'Jamiroquai (1996)' },
                    { musica: 'Canned Heat', artista: 'Jamiroquai (1999)' },
                    { musica: 'Around the World', artista: 'Daft Punk (1997)' }
                ],
                'Anos 2000+': [
                    { musica: 'Treasure', artista: 'Bruno Mars (2012)' },
                    { musica: 'Dean Town', artista: 'Vulfpeck (2016)' },
                    { musica: 'Levitating', artista: 'Dua Lipa (2020)' }
                ]
            },
            albuns: [
                { titulo: 'I Am', artista: 'Earth, Wind & Fire', ano: 1979, nota: 'Groove, metais e vocais no auge da era disco-funk.' },
                { titulo: 'Give Me the Night', artista: 'George Benson', ano: 1980, nota: 'Produzido por Quincy Jones com groove irresistível.' },
                { titulo: 'Travelling Without Moving', artista: 'Jamiroquai', ano: 1996, nota: 'Álbum de funk mais vendido da história.' },
                { titulo: 'Random Access Memories', artista: 'Daft Punk', ano: 2013, nota: 'Tributo analógico magistral ao disco, funk e estúdios dos anos 70/80.' }
            ]
        },
        'MPB / Brasil': {
            decadas: {
                'Anos 70': [
                    { musica: 'Construção', artista: 'Chico Buarque (1971)' },
                    { musica: 'Azul da Cor do Mar', artista: 'Tim Maia (1970)' },
                    { musica: 'Clube da Esquina nº 2', artista: 'Milton Nascimento & Lô Borges (1972)' }
                ],
                'Anos 80': [
                    { musica: 'Oceano', artista: 'Djavan (1989)' },
                    { musica: 'Descobridor dos Sete Mares', artista: 'Tim Maia (1983)' },
                    { musica: 'Exagerado', artista: 'Cazuza (1985)' }
                ],
                'Anos 90': [
                    { musica: 'Sina (Ao Vivo)', artista: 'Djavan (1999)' },
                    { musica: 'Aonde Quer Que Eu Vá', artista: 'Os Paralamas do Sucesso (2000)' },
                    { musica: 'Sozinho', artista: 'Caetano Veloso (1998)' }
                ],
                'Anos 2000+': [
                    { musica: 'Velha Infância', artista: 'Tribalistas (2002)' },
                    { musica: 'Açaí / Fato Consumado', artista: 'Djavan (Clássicos Ao Vivo)' },
                    { musica: 'Várias Queixas', artista: 'Gilsons (2019)' }
                ]
            },
            albuns: [
                { titulo: 'Clube da Esquina', artista: 'Milton Nascimento & Lô Borges', ano: 1972, nota: 'Um dos discos mais aclamados da história da música mundial.' },
                { titulo: 'Acabou Chorare', artista: 'Novos Baianos', ano: 1972, nota: 'Mistura revolucionária de samba, rock e raízes baianas.' },
                { titulo: 'Tim Maia Racional, Vol. 1', artista: 'Tim Maia', ano: 1975, nota: 'Obra cult de soul e funk brasileiro.' },
                { titulo: 'Luz', artista: 'Djavan', ano: 1982, nota: 'Gravado em Los Angeles com participação de Stevie Wonder.' }
            ]
        },
        'Jazz / Fusion': {
            decadas: {
                'Anos 70': [
                    { musica: 'Chameleon', artista: 'Herbie Hancock (1973)' },
                    { musica: 'Birdland', artista: 'Weather Report (1977)' },
                    { musica: 'Spain', artista: 'Chick Corea & Return to Forever (1972)' }
                ],
                'Anos 80': [
                    { musica: 'Rockit', artista: 'Herbie Hancock (1983)' },
                    { musica: 'Minuano (Six Eight)', artista: 'Pat Metheny Group (1987)' },
                    { musica: 'Tutu', artista: 'Miles Davis (1986)' }
                ],
                'Anos 90': [
                    { musica: 'Got a Match? (Live)', artista: 'Chick Corea Elektric Band' },
                    { musica: 'Cantaloupe Island (Us3)', artista: 'Us3 / Herbie Hancock (1993)' },
                    { musica: 'Red Baron (Live)', artista: 'Billy Cobham' }
                ],
                'Anos 2000+': [
                    { musica: 'Lingus', artista: 'Snarky Puppy (2014)' },
                    { musica: 'Strasbourg / St. Denis', artista: 'Roy Hargrove (2008)' },
                    { musica: 'Them Changes', artista: 'Thundercat (2015)' }
                ]
            },
            albuns: [
                { titulo: 'Kind of Blue', artista: 'Miles Davis', ano: 1959, nota: 'O álbum de jazz mais influente e aclamado de todos os tempos.' },
                { titulo: 'Head Hunters', artista: 'Herbie Hancock', ano: 1973, nota: 'Clássico absoluto de jazz-funk com sintetizadores e clavinet.' },
                { titulo: 'Heavy Weather', artista: 'Weather Report', ano: 1977, nota: 'Jaco Pastorius e Joe Zawinul no auge do fusion.' },
                { titulo: 'We Like It Here', artista: 'Snarky Puppy', ano: 2014, nota: 'Fenômeno moderno gravado ao vivo em estúdio (solo de teclado em Lingus).' }
            ]
        }
    };

    function gerarRecomendacoesMusicais() {
        const artistasOuvidos = estado.historicoYoutube.map((h) => normalizar(h.artista + ' ' + h.titulo)).join(' ');
        const catalogo = [
            { artista: 'Quincy Jones', faixa: 'Ai No Corrida', motivo: 'Produção de estúdio direta da era Off the Wall e Thriller.', afinidade: artistasOuvidos.includes('michael') ? 98 : 86 },
            { artista: 'George Benson', faixa: 'Give Me the Night', motivo: 'Clássico produzido por Quincy Jones com groove cristalino.', afinidade: artistasOuvidos.includes('michael') ? 96 : 85 },
            { artista: 'Stevie Wonder', faixa: 'Sir Duke', motivo: 'Arranjos de teclado, metais e harmonia que dialogam com MJ e Soul.', afinidade: 94 },
            { artista: 'Stevie Wonder', faixa: 'As', motivo: 'Progressão harmônica rica e energia crescente de estúdio.', afinidade: 92 },
            { artista: 'Genesis', faixa: 'Mama (Live at Wembley)', motivo: 'Ligação direta com seu gosto por Phil Collins ao vivo.', afinidade: artistasOuvidos.includes('phil collins') ? 97 : 84 },
            { artista: 'Philip Bailey & Phil Collins', faixa: 'Easy Lover', motivo: 'Energia pop-rock dos anos 80 com produção afiada.', afinidade: artistasOuvidos.includes('phil collins') ? 95 : 85 },
            { artista: 'Prince', faixa: 'I Wanna Be Your Lover', motivo: 'Sintetizadores marcantes e funk-pop refinado.', afinidade: 91 },
            { artista: 'Toto', faixa: 'Georgy Porgy', motivo: 'Músicos que gravaram em Thriller (Steve Porcaro, Jeff Porcaro, Steve Lukather).', afinidade: artistasOuvidos.includes('toto') || artistasOuvidos.includes('michael') ? 96 : 84 },
            { artista: 'Luther Vandross', faixa: 'Never Too Much', motivo: 'Vocal R&B/Soul clássico na mesma linhagem de Whitney Houston.', afinidade: artistasOuvidos.includes('whitney') ? 93 : 83 },
            { artista: 'Earth, Wind & Fire', faixa: 'September', motivo: 'Groove, metais e precisão rítmica de palco.', afinidade: 90 },
            { artista: 'Sade', faixa: 'Smooth Operator', motivo: 'Atmosfera intimista e elegante de estúdio.', afinidade: 89 },
            { artista: 'Donald Fagen', faixa: 'I.G.Y.', motivo: 'Referência absoluta de arranjo, teclados e engenharia de som.', afinidade: 91 },
            { artista: 'Daft Punk', faixa: 'Get Lucky', motivo: 'Ponte moderna para o funk-disco clássico dos anos 70/80.', afinidade: 88 },
            { artista: 'Tears for Fears', faixa: 'Everybody Wants to Rule the World', motivo: 'Textura de sintetizadores icônica dos anos 80.', afinidade: 90 },
            { artista: 'Snarky Puppy', faixa: 'Lingus', motivo: 'Performance instrumental moderna com solo lendário de teclado.', afinidade: 89 },
            { artista: 'Lionel Richie', faixa: 'All Night Long', motivo: 'Produção solar e arranjo percussivo dos anos 80.', afinidade: 87 }
        ];
        const dia = indiceDiaContinuo();
        const ordem = embaralharComSemente(catalogo.length, dia * 1103515245 + 12345);
        return ordem.slice(0, 6).map((idx) => catalogo[idx]).sort((a, b) => b.afinidade - a.afinidade);
    }


    function registrarAprendizadoMusical(artista = '', titulo = '', genero = '') {
        estado.aprendizadoMusical = estado.aprendizadoMusical || { artistas: {}, generos: {}, palavras: {}, totalAnalisado: 0 };
        const ap = estado.aprendizadoMusical;
        const artLimpo = String(artista || '').trim();
        if (artLimpo && artLimpo !== 'YouTube' && artLimpo !== 'Canal YouTube') {
            ap.artistas[artLimpo] = (ap.artistas[artLimpo] || 0) + 1;
        }
        const genLimpo = String(genero || '').trim();
        if (genLimpo && genLimpo !== 'Google Takeout') {
            ap.generos[genLimpo] = (ap.generos[genLimpo] || 0) + 1;
        }
        const txt = normalizar(artista + ' ' + titulo);
        const mapaGeneros = [
            ['Pop / R&B', ['michael jackson', 'jackson 5', 'thriller', 'billie jean', 'bad tour', 'whitney', 'prince', 'madonna', 'stevie wonder']],
            ['Rock / Soft Rock', ['phil collins', 'genesis', 'queen', 'freddie mercury', 'david bowie', 'paul mccartney', 'toto', 'air tonight']],
            ['Funk / Soul / Disco', ['earth wind', 'september', 'kool', 'groove', 'soul', 'funk', 'disco']],
            ['Synthwave / Eletrônica', ['daft punk', 'synth', 'electro', '80s remix', 'new order', 'depeche']]
        ];
        mapaGeneros.forEach(([gNome, kws]) => {
            if (kws.some((k) => txt.includes(k))) {
                ap.generos[gNome] = (ap.generos[gNome] || 0) + 1;
            }
        });
        ap.totalAnalisado = (ap.totalAnalisado || 0) + 1;
    }

    async function analisarPastaTakeout(fileList) {
        const files = Array.from(fileList || []);
        if (!files.length) return;
        let extraidos = [];

        for (const file of files) {
            const nome = (file.name || '').toLowerCase();
            if (!nome.endsWith('.html') && !nome.endsWith('.htm') && !nome.endsWith('.csv') && !nome.endsWith('.json') && !nome.endsWith('.txt')) {
                continue;
            }
            const texto = await file.text();

            if (nome.endsWith('.json')) {
                try {
                    const arr = JSON.parse(texto);
                    if (Array.isArray(arr)) {
                        arr.forEach((item) => {
                            if (item && item.title) {
                                extraidos.push({
                                    titulo: String(item.title).replace(/^Assistiu a\s+|^Watched\s+/i, '').trim(),
                                    artista: item.subtitles?.[0]?.name || 'YouTube',
                                    genero: 'Takeout JSON',
                                    vid: extrairYoutubeId(item.titleUrl || '')
                                });
                            }
                        });
                    }
                } catch (e) {}
            } else if (nome.endsWith('.html') || nome.endsWith('.htm')) {
                try {
                    const doc = new DOMParser().parseFromString(texto, 'text/html');
                    const links = doc.querySelectorAll('a[href*="youtube.com/watch"], a[href*="youtu.be/"], .content-cell a');
                    links.forEach((a) => {
                        const href = a.getAttribute('href') || '';
                        const vid = extrairYoutubeId(href);
                        const tit = (a.textContent || '').trim();
                        if (!tit || tit.startsWith('http')) return;
                        // Tenta achar o canal logo após no mesmo bloco
                        const cell = a.closest('.content-cell') || a.parentElement;
                        let canal = 'YouTube';
                        if (cell) {
                            const outrosLinks = Array.from(cell.querySelectorAll('a')).filter((x) => x !== a);
                            if (outrosLinks[0]) canal = outrosLinks[0].textContent.trim() || 'YouTube';
                        }
                        extraidos.push({ titulo: tit, artista: canal, genero: 'Takeout HTML', vid });
                    });
                } catch (e) {}
            } else if (nome.endsWith('.csv') || nome.endsWith('.txt')) {
                const linhas = texto.split(/\r?\n/).slice(1, 200);
                linhas.forEach((linha) => {
                    const partes = linha.split(',').map((s) => s.replace(/^"|"$/g, '').trim());
                    const vidCell = partes.find((p) => /^[a-zA-Z0-9_-]{11}$/.test(p)) || '';
                    const textoCell = partes.find((p) => p.length > 3 && !/^[a-zA-Z0-9_-]{11}$/.test(p) && !/^\d{4}-/.test(p)) || '';
                    if (textoCell) {
                        extraidos.push({ titulo: textoCell, artista: partes[2] || 'Playlist / Canal', genero: 'Takeout CSV', vid: vidCell });
                    }
                });
            }
        }

        if (!extraidos.length) {
            mostrarToast('Nenhum histórico ou playlist reconhecível encontrado na pasta.', 'aviso');
            return;
        }

        // Remove duplicados e aprende com tudo
        const vistos = new Set();
        const unicos = [];
        extraidos.forEach((it) => {
            const k = normalizar(it.titulo);
            if (!vistos.has(k)) {
                vistos.add(k);
                unicos.push(it);
                registrarAprendizadoMusical(it.artista, it.titulo, it.genero);
            }
        });

        estado.historicoYoutube = [...unicos.slice(0, 60), ...estado.historicoYoutube].slice(0, 90);
        // Ajusta gênero musical ativo para o mais aprendido se houver
        const topGen = Object.entries(estado.aprendizadoMusical?.generos || {}).sort((a, b) => b[1] - a[1])[0];
        if (topGen) {
            if (topGen[0].includes('Rock')) estado.generoMusicalAtivo = 'Rock / Soft Rock';
            else if (topGen[0].includes('Pop')) estado.generoMusicalAtivo = 'Pop / R&B';
            else if (topGen[0].includes('Funk')) estado.generoMusicalAtivo = 'Funk / Soul';
        }
        salvarStorage();
        renderMusica();
        mostrarToast(`Pasta analisada! ${unicos.length} faixas aprendidas a partir dos seus arquivos.`);
    }

    function renderMusica() {
        const recs = gerarRecomendacoesMusicais();
        const genAtual = CATALOGO_GENEROS[estado.generoMusicalAtivo] ? estado.generoMusicalAtivo : 'Pop';
        const dadosGen = CATALOGO_GENEROS[genAtual];
        const termosGosto = normalizar(estado.gostoMusicalAtual).split(/[\s,;]+/).filter((w) => w.length >= 3);
        const combinaGosto = (txt) => {
            const n = normalizar(txt);
            return termosGosto.some((t) => n.includes(t));
        };

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2 class="h-ico">${ICO.music} Qual o gênero musical deste mês?</h2>
                    <span class="pill pill-teal">${esc(genAtual)} · ${esc(estado.decadaMusicalAtiva || 'Anos 80')}</span>
                </header>

                <div class="chips-filtro" style="margin-bottom:10px;" role="group" aria-label="Gênero musical do mês">
                    ${Object.keys(CATALOGO_GENEROS).map((g) => `
                        <button type="button" class="mood-btn ${genAtual === g ? 'ativo' : ''}" data-gen-sel="${esc(g)}">${esc(g)}</button>
                    `).join('')}
                </div>

                <div class="chips-filtro" style="margin-bottom:14px;" role="group" aria-label="Escolher década">
                    <span class="meta-label">Década:</span>
                    ${Object.keys(dadosGen.decadas).map((dec) => `
                        <button type="button" class="chip-btn ${(estado.decadaMusicalAtiva || 'Anos 80') === dec ? 'ativo' : ''}" data-dec-sel="${esc(dec)}">${esc(dec)}</button>
                    `).join('')}
                </div>

                <form id="form-gosto-atual" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
                    <input type="text" id="input-gosto-atual" class="campo-texto" style="flex:1;min-width:220px;" value="${esc(estado.gostoMusicalAtual)}" placeholder="Refinar gosto do mês (ex.: teclados, baixo, ao vivo)...">
                    <button type="submit" class="btn o1 btn-sm">Salvar preferência</button>
                </form>

                <!-- Playlist sugerida cruzando Gênero + Década + Histórico do YouTube -->
                <div class="card" style="background:rgba(4,7,20,0.52);margin-bottom:14px;">
                    <header class="card-header" style="margin-bottom:10px;">
                        <h3 style="font-size:0.92rem;">Playlist do Mês (${esc(genAtual)} · ${esc(estado.decadaMusicalAtiva || 'Anos 80')})</h3>
                        <span class="pill pill-accent">Calibrada pelo seu histórico YouTube</span>
                    </header>
                    <div class="lista-itens">
                        ${(dadosGen.decadas[estado.decadaMusicalAtiva || 'Anos 80'] || []).map((f, idx) => {
                            const noHistorico = estado.historicoYoutube.some((h) => normalizar(h.artista + ' ' + h.titulo).includes(normalizar(f.artista.split('(')[0])));
                            return `
                                <div class="item-linha">
                                    <div>
                                        <strong>${idx + 1}. ${esc(f.musica)}</strong>
                                        ${noHistorico ? '<span class="pill pill-teal" style="margin-left:6px;">No seu histórico</span>' : ''}
                                        <div class="muted" style="font-size:0.78rem;">${esc(f.artista)}</div>
                                    </div>
                                    <div class="item-acoes">
                                        <button type="button" class="btn c4 btn-sm" data-play-search="${esc(f.artista + ' ' + f.musica)}" data-play-tit="${esc(f.musica)}" data-play-art="${esc(f.artista)}">${ICO.play} Tocar</button>
                                        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(f.artista + ' ' + f.musica)}" target="_blank" rel="noopener noreferrer" class="btn-link">YouTube ↗</a>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <h3 style="font-size:0.9rem;margin-bottom:8px;">Álbuns mais aclamados de ${esc(genAtual)}</h3>
                <div class="grid-2">
                    ${dadosGen.albuns.map((al) => {
                        const match = combinaGosto(al.titulo + ' ' + al.artista + ' ' + al.nota);
                        return `
                            <article class="album-card ${match ? 'match-gosto' : ''}">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                                    <strong>${esc(al.titulo)} <span class="muted">(${al.ano})</span></strong>
                                    ${match ? '<span class="pill pill-teal">Match do mês</span>' : ''}
                                </div>
                                <small style="color:var(--accent);font-weight:600;">${esc(al.artista)}</small>
                                <p class="muted" style="font-size:0.78rem;flex:1;">${esc(al.nota)}</p>
                                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(al.artista + ' ' + al.titulo + ' full album')}" target="_blank" rel="noopener noreferrer" class="btn o1 btn-sm" style="align-self:flex-start;">Ouvir álbum ↗</a>
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Vínculo com Histórico do YouTube (Multi-dispositivo)</h2>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <label class="btn c4 btn-sm" style="cursor:pointer;">
                            Upa Pasta Completa (Takeout HTML/CSV)
                            <input type="file" id="input-yt-folder" webkitdirectory directory multiple hidden>
                        </label>
                        <label class="btn o1 btn-sm" style="cursor:pointer;">
                            Selecionar Arquivos (.html/.csv/.json)
                            <input type="file" id="input-yt-history" accept=".html,.htm,.csv,.txt,.json" multiple hidden>
                        </label>
                    </div>
                </header>
                <p class="muted" style="font-size:0.88rem;margin-bottom:10px;">
                    Envie a <strong>pasta inteira do Google Takeout</strong> (mesmo que tenha vindo só em <code>.html</code> e <code>.csv</code>, sem nenhum <code>.json</code>). O JamLife lê todos os arquivos e aprende continuamente com cada música que você escolhe tocar.
                </p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
                    <span class="pill pill-teal">Aprendido: ${estado.aprendizadoMusical?.totalAnalisado || 0} interações</span>
                    ${Object.entries(estado.aprendizadoMusical?.artistas || {}).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([art, q]) => `<span class="pill pill-accent">${esc(art)} (${q}x)</span>`).join('')}
                </div>
                <form id="form-yt-manual" class="form-grid" style="align-items:end;">
                    <div class="campo-grupo">
                        <label for="yt-artista">Artista que você está ouvindo</label>
                        <input type="text" id="yt-artista" class="campo-texto" required placeholder="Ex.: Michael Jackson, Phil Collins, Daft Punk">
                    </div>
                    <div class="campo-grupo">
                        <label for="yt-faixa">Música ou show</label>
                        <input type="text" id="yt-faixa" class="campo-texto" required placeholder="Ex.: Bad Tour 1988">
                    </div>
                    <button type="submit" class="btn c4 btn-sm">Adicionar ao histórico</button>
                </form>
            </section>

            <section class="grid-2">
                <article class="card">
                    <header class="card-header">
                        <h3>Ouvidos Recentemente (${estado.historicoYoutube.length})</h3>
                    </header>
                    <div class="lista-itens">
                        ${estado.historicoYoutube.slice(0, 10).map((h, i) => `
                            <div class="item-linha">
                                <div>
                                    <strong>${esc(h.titulo)}</strong>
                                    <div class="muted" style="font-size:0.8rem;">${esc(h.artista)} · ${esc(h.genero || 'YouTube')}</div>
                                </div>
                                <button type="button" class="btn-ghost btn-sm" data-yt-del="${i}">✕</button>
                            </div>
                        `).join('')}
                    </div>
                </article>

                <article class="card">
                    <header class="card-header">
                        <h3>Recomendações Para Você</h3>
                    </header>
                    <div class="lista-itens">
                        ${recs.map((r) => `
                            <article class="item-linha">
                                <div>
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                        <strong>${esc(r.artista)} — ${esc(r.faixa)}</strong>
                                        <span class="pill pill-teal">${r.afinidade}% match</span>
                                    </div>
                                    <p class="muted" style="font-size:0.82rem;margin-top:4px;">${esc(r.motivo)}</p>
                                </div>
                                <a class="btn o1 btn-sm" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(r.artista + ' ' + r.faixa)}">Ouvir ↗</a>
                            </article>
                        `).join('')}
                    </div>
                </article>
            </section>
        `;

        $('#form-gosto-atual').addEventListener('submit', (ev) => {
            ev.preventDefault();
            estado.gostoMusicalAtual = $('#input-gosto-atual').value.trim();
            salvarStorage();
            renderMusica();
            mostrarToast('Gosto musical atual atualizado!');
        });

        appMain.querySelectorAll('[data-dec-sel]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.decadaMusicalAtiva = b.dataset.decSel;
                salvarStorage();
                renderMusica();
            });
        });
        appMain.querySelectorAll('[data-play-search]').forEach((b) => {
            b.addEventListener('click', () => {
                abrirPlayerClube({ query: b.dataset.playSearch, titulo: b.dataset.playTit, artista: b.dataset.playArt });
            });
        });

        appMain.querySelectorAll('[data-gen-sel]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.generoMusicalAtivo = b.dataset.genSel;
                salvarStorage();
                renderMusica();
            });
        });

        $('#form-yt-manual').addEventListener('submit', (ev) => {
            ev.preventDefault();
            estado.historicoYoutube.unshift({
                artista: $('#yt-artista').value.trim(),
                titulo: $('#yt-faixa').value.trim(),
                genero: 'Adicionado manualmente'
            });
            salvarStorage();
            renderMusica();
            mostrarToast('Histórico atualizado e recomendações recalculadas!');
        });

        if ($('#input-yt-folder')) {
            $('#input-yt-folder').addEventListener('change', (ev) => analisarPastaTakeout(ev.target.files));
        }
        if ($('#input-yt-history')) {
            $('#input-yt-history').addEventListener('change', (ev) => analisarPastaTakeout(ev.target.files));
        }

        appMain.querySelectorAll('[data-yt-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.historicoYoutube.splice(Number(b.dataset.ytDel), 1);
                salvarStorage();
                renderMusica();
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PROFISSIONAL — ANALISADOR DE PLANILHAS (OPENAI + HEURÍSTICO) + WIKIPEDIA
       ========================================================================== */
    function classificarLinhaLocal(linha) {
        const txt = normalizar(linha);
        // 1. Distinção rigorosa: Bruto (Raw) vs Editado (Final/Broadcast)
        const sinaisBruto = ['raw', 'bruto', 'unedited', 'camera tape', 'cam tape', 'master tape', 'raw feed', 'workprint', 'sem edicao', 'sem cortes', 'rushes', 'b-roll raw'];
        const sinaisEditado = ['edit', 'edited', 'final', 'broadcast', 'remaster', 'upscale', 'montage', 'official', 'aired', 'versao editada', 'dvd', 'special', 'tvrip', 'cut'];
        let estadoArquivo = 'Indefinido (Verificar)';
        if (sinaisBruto.some((s) => txt.includes(s)) && !txt.includes('final edit')) {
            estadoArquivo = 'Arquivo Bruto (Raw)';
        } else if (sinaisEditado.some((s) => txt.includes(s))) {
            estadoArquivo = 'Versão Editada / Final';
        }

        // 2. Categoria de conteúdo sem mesclar tipos sem relação
        let categoria = 'Acervo Geral';
        if (txt.includes('b-roll') || txt.includes('broll') || txt.includes('crowd') || txt.includes('arrival') || txt.includes('chegada')) {
            categoria = 'B-Roll';
        } else if (txt.includes('rehearsal') || txt.includes('ensaio') || txt.includes('soundcheck') || txt.includes('passagem de som')) {
            categoria = 'Rehearsal';
        } else if (txt.includes('interview') || txt.includes('entrevista') || txt.includes('press conference') || txt.includes('coletiva')) {
            categoria = 'Interview';
        } else if (txt.includes('concert') || txt.includes('tour') || txt.includes('live') || txt.includes('show') || txt.includes('stadium') || txt.includes('dome')) {
            categoria = 'Live / Concert';
        } else if (txt.includes('backstage') || txt.includes('bastidores') || txt.includes('home video') || txt.includes('hotel')) {
            categoria = 'Backstage / Home Video';
        } else if (txt.includes('multitrack') || txt.includes('studio') || txt.includes('demo') || txt.includes('stem') || txt.includes('session')) {
            categoria = 'Studio / Multitrack';
        } else if (txt.includes('promo') || txt.includes('teaser') || txt.includes('commercial') || txt.includes('trailer')) {
            categoria = 'Promo / Teaser';
        }

        const anoMatch = linha.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
        return {
            original: linha.trim(),
            categoria,
            estadoArquivo,
            ano: anoMatch ? anoMatch[1] : '—',
            observacao: estadoArquivo.includes('Bruto')
                ? 'Preservar separado de montagens finais.'
                : estadoArquivo.includes('Editada')
                    ? 'Versão já editada/exibida; não misturar com rushes.'
                    : 'Conferir cabeçalho/duração para confirmar se é bruto ou editado.'
        };
    }

    async function analisarPlanilhaComOpenAI(linhas) {
        const key = estado.openaiKey.trim();
        if (!key) return null;
        try {
            const resp = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${key}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    temperature: 0.1,
                    messages: [
                        {
                            role: 'system',
                            content: 'Você é um arquivista musical rigoroso. Classifique cada linha em JSON array com campos: original, categoria (B-Roll, Rehearsal, Interview, Live / Concert, Backstage / Home Video, Studio / Multitrack, Promo / Teaser), estadoArquivo (Arquivo Bruto (Raw), Versão Editada / Final, ou Indefinido), ano, observacao. NUNCA mescle assuntos diferentes nem confunda arquivo bruto com versão editada. Responda apenas JSON válido.'
                        },
                        { role: 'user', content: linhas.join('\n') }
                    ]
                })
            });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const data = await resp.json();
            const txt = data.choices?.[0]?.message?.content || '';
            const match = txt.match(/\[[\s\S]*\]/);
            if (!match) return null;
            return JSON.parse(match[0]);
        } catch (err) {
            mostrarToast('OpenAI indisponível ou chave inválida; aplicado motor local rigoroso.', 'aviso');
            return null;
        }
    }

    async function buscarArtistaWikipedia(termo) {
        const nome = termo.trim();
        if (!nome) return;
        const endpoints = [
            `https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(nome)}`,
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(nome)}`
        ];
        for (const url of endpoints) {
            try {
                const res = await fetch(url);
                if (!res.ok) continue;
                const d = await res.json();
                if (!d.extract) continue;
                const nascMatch = d.extract.match(/\(([^)]*\d{4}[^)]*)\)/);
                estado.artistas.unshift({
                    id: uid('art'),
                    nome: d.title || nome,
                    nomeCompleto: d.title || nome,
                    nascimento: nascMatch ? nascMatch[1] : 'Ver na Wikipedia',
                    falecimento: '—',
                    idade: 'Conforme data de nascimento',
                    ocupacao: d.description || 'Artista / Música',
                    albunsChave: 'Consultar discografia completa no link',
                    foto: d.thumbnail?.source || 'img/fm-logo.png',
                    biografia: d.extract,
                    wikiUrl: d.content_urls?.desktop?.page || url
                });
                if (!estado.artistasMoonwalk.some((a) => normalizar(a.nome) === normalizar(d.title || nome))) {
                    estado.artistasMoonwalk.push({
                        id: uid('am'),
                        nome: d.title || nome,
                        estilo: d.description || 'Artista no Ecossistema',
                        fonte: d.content_urls?.desktop?.page || url,
                        gif: d.thumbnail?.source || '',
                        fallback: 'img/fm-stage.gif',
                        marco: 'Sincronizado via Wikipedia'
                    });
                }
                if (!estado.noticiasTopicos.includes(d.title || nome)) {
                    estado.noticiasTopicos.push(d.title || nome);
                }
                salvarStorage();
                renderPlanilhasEArtistas();
                mostrarToast(`"${d.title}" adicionado a todo o ecossistema JamLife!`);
                return;
            } catch (e) {
                // tenta próximo idioma
            }
        }
        mostrarToast('Não foi possível consultar a Wikipedia agora. Tente o nome completo ou adicione manualmente.', 'erro');
    }

    function renderPlanilhasEArtistas() {
        const cats = ['Todas', 'B-Roll', 'Rehearsal', 'Interview', 'Live / Concert', 'Backstage / Home Video', 'Studio / Multitrack', 'Promo / Teaser'];
        const resultados = filtroPlanilhaCat === 'Todas'
            ? estado.planilhaResultados
            : estado.planilhaResultados.filter((r) => r.categoria === filtroPlanilhaCat);

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2>Analisador de Planilhas do Canal FM (Bruto vs. Editado)</h2>
                    <div class="chips-filtro">
                        <button type="button" id="btn-planilha-exemplo" class="btn o1 btn-sm">Carregar exemplo de acervo</button>
                        <label class="btn c4 btn-sm" style="cursor:pointer;">
                            Enviar .CSV / .TSV
                            <input type="file" id="input-csv-file" accept=".csv,.tsv,.txt" hidden>
                        </label>
                    </div>
                </header>

                <div class="form-grid" style="margin-bottom:14px;">
                    <div class="campo-grupo">
                        <label for="openai-key">OpenAI API Key pessoal (opcional — salva só no navegador)</label>
                        <input type="password" id="openai-key" class="campo-texto" value="${esc(estado.openaiKey)}" placeholder="sk-...">
                    </div>
                    <div class="campo-grupo" style="justify-content:flex-end;">
                        <button type="button" id="btn-salvar-openai" class="btn o1 btn-sm">Salvar chave API</button>
                    </div>
                </div>

                <div class="campo-grupo" style="margin-bottom:12px;">
                    <label for="texto-planilha">Cole linhas da sua planilha (um item por linha) e clique em Analisar:</label>
                    <textarea id="texto-planilha" class="campo-textarea" placeholder="Ex.: MJ_1996_Auckland_Rehearsal_Raw_CamTape.mov&#10;MJ_1992_Bucharest_HBO_Broadcast_Final_Edit.mp4"></textarea>
                </div>

                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
                    <button type="button" id="btn-analisar-planilha" class="btn t-cyber">Analisar e Categorizar</button>
                    ${estado.planilhaResultados.length ? '<button type="button" id="btn-limpar-planilha" class="btn btn-ghost btn-sm">Limpar análise</button>' : ''}
                </div>

                ${estado.planilhaResultados.length ? `
                    <div class="chips-filtro" style="margin-bottom:12px;">
                        ${cats.map((c) => `<button type="button" class="chip-btn ${filtroPlanilhaCat === c ? 'ativo' : ''}" data-pl-cat="${c}">${c}</button>`).join('')}
                    </div>
                    <div class="tabela-scroll">
                        <table class="tabela-dados">
                            <thead>
                                <tr>
                                    <th>Arquivo / Item da Planilha</th>
                                    <th>Categoria</th>
                                    <th>Bruto vs. Editado</th>
                                    <th>Ano</th>
                                    <th>Nota de Curadoria</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${resultados.map((r) => `
                                    <tr>
                                        <td><strong>${esc(r.original)}</strong></td>
                                        <td><span class="pill pill-teal">${esc(r.categoria)}</span></td>
                                        <td><span class="pill ${r.estadoArquivo.includes('Bruto') ? 'pill-yellow' : r.estadoArquivo.includes('Editada') ? 'pill-teal' : 'pill-muted'}">${esc(r.estadoArquivo)}</span></td>
                                        <td>${esc(r.ano)}</td>
                                        <td class="muted">${esc(r.observacao)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : '<p class="muted">Nenhuma planilha analisada ainda. Envie um CSV/TSV ou clique em "Carregar exemplo de acervo".</p>'}
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Enciclopédia de Artistas (Wikipedia)</h2>
                    <form id="form-wiki" style="display:flex;gap:8px;flex-wrap:wrap;">
                        <input type="text" id="wiki-busca" class="campo-texto" style="width:240px;" placeholder="Ex.: Whitney Houston, Prince, Toto">
                        <button type="submit" class="btn c4 btn-sm">+ Buscar na Wikipedia</button>
                    </form>
                </header>

                <div class="grid-2">
                    ${estado.artistas.map((a) => `
                        <article class="artista-card">
                            <div class="artista-topo">
                                <img src="${esc(a.foto)}" alt="${esc(a.nome)}" class="artista-foto">
                                <div style="flex:1;">
                                    <h3>${esc(a.nome)}</h3>
                                    <small class="muted">${esc(a.ocupacao)}</small>
                                </div>
                                <button type="button" class="btn-ghost btn-sm" data-art-del="${a.id}">✕</button>
                            </div>
                            <div class="artista-meta-grid">
                                <div><small class="muted">Nascimento</small><br><strong>${esc(a.nascimento)}</strong></div>
                                <div><small class="muted">Idade / Período</small><br><strong>${esc(a.idade)}</strong></div>
                                ${a.falecimento && a.falecimento !== '—' ? `<div><small class="muted">Falecimento</small><br><strong>${esc(a.falecimento)}</strong></div>` : ''}
                            </div>
                            <p style="font-size:0.86rem;">${esc(a.biografia)}</p>
                            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:0.8rem;">
                                <span class="muted"><strong>Discografia:</strong> ${esc(a.albunsChave)}</span>
                                <a href="${esc(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">Abrir Wikipedia ↗</a>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </section>
        `;

        $('#btn-salvar-openai').addEventListener('click', () => {
            estado.openaiKey = $('#openai-key').value.trim();
            salvarStorage();
            mostrarToast(estado.openaiKey ? 'Chave OpenAI salva localmente!' : 'Chave removida (modo local ativo).');
        });

        $('#btn-planilha-exemplo').addEventListener('click', () => {
            $('#texto-planilha').value = [
                'MJ_1987_Brisbane_BadTour_Raw_CameraTape_Unedited.mov',
                'MJ_1996_Auckland_HIStoryTour_Rehearsal_Soundcheck_Raw.avi',
                'MJ_1992_Bucharest_DangerousTour_HBO_Broadcast_Final_Edit.mp4',
                'MJ_1995_B-Roll_Fans_Arrival_Airport_Raw_Feed.mov',
                'MJ_1993_Oprah_Interview_Official_Aired_Remaster.mp4',
                'PhilCollins_1990_Berlin_SeriouslyLive_Colours_DVD_Edit.mkv',
                'MJ_1982_Thriller_Studio_Multitrack_Demo_Session_Raw.wav'
            ].join('\n');
            mostrarToast('Exemplo carregado! Clique em "Analisar e Categorizar".');
        });

        $('#input-csv-file').addEventListener('change', (ev) => {
            const f = ev.target.files?.[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => {
                $('#texto-planilha').value = String(r.result || '');
                mostrarToast(`Arquivo "${f.name}" carregado! Clique em Analisar.`);
            };
            r.readAsText(f);
        });

        $('#btn-analisar-planilha').addEventListener('click', async () => {
            const linhas = $('#texto-planilha').value
                .split('\n')
                .map((l) => l.trim())
                .filter((l) => l && !/^arquivo|^title|^nome/i.test(l));
            if (!linhas.length) {
                mostrarToast('Cole ao menos uma linha ou carregue o exemplo.', 'aviso');
                return;
            }
            const btn = $('#btn-analisar-planilha');
            btn.disabled = true;
            btn.textContent = 'Analisando contexto...';

            let res = await analisarPlanilhaComOpenAI(linhas);
            if (!res) {
                res = linhas.map(classificarLinhaLocal);
            }
            estado.planilhaResultados = res;
            filtroPlanilhaCat = 'Todas';
            salvarStorage();
            renderPlanilhasEArtistas();
            mostrarToast(`${res.length} itens analisados sem misturar Bruto com Editado!`);
        });

        const btnLimpar = $('#btn-limpar-planilha');
        if (btnLimpar) {
            btnLimpar.addEventListener('click', () => {
                estado.planilhaResultados = [];
                salvarStorage();
                renderPlanilhasEArtistas();
            });
        }

        appMain.querySelectorAll('[data-pl-cat]').forEach((b) => {
            b.addEventListener('click', () => { filtroPlanilhaCat = b.dataset.plCat; renderPlanilhasEArtistas(); });
        });

        $('#form-wiki').addEventListener('submit', (ev) => {
            ev.preventDefault();
            buscarArtistaWikipedia($('#wiki-busca').value);
        });

        appMain.querySelectorAll('[data-art-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.artistas = estado.artistas.filter((x) => x.id !== b.dataset.artDel);
                salvarStorage();
                renderPlanilhasEArtistas();
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PROFISSIONAL — CRONOGRAMA DO CANAL & EFEMÉRIDES
       ========================================================================== */
    function renderCronograma() {
        const anoAtual = 2026;
        const artistasNomes = ['Todos', ...estado.artistasMoonwalk.map((a) => a.nome)];
        const efFiltradas = filtroMoonwalkArt === 'Todos'
            ? EFEMERIDES
            : EFEMERIDES.filter((e) => normalizar(e.artista).includes(normalizar(filtroMoonwalkArt)));

        appMain.innerHTML = `
            <section class="card">
                <header class="card-header">
                    <h2 class="h-ico">${ICO.star} Meus Artistas na Aba Moonwalk (${estado.artistasMoonwalk.length})</h2>
                    <button type="button" id="btn-add-art-moonwalk" class="btn t-mj btn-sm">+ Adicionar Artista</button>
                </header>
                <div class="chips-filtro" style="margin-bottom:14px;">
                    ${artistasNomes.map((n) => `<button type="button" class="chip-btn ${filtroMoonwalkArt === n ? 'ativo' : ''}" data-mw-art="${esc(n)}">${esc(n)}</button>`).join('')}
                </div>
                <div class="grid-3">
                    ${estado.artistasMoonwalk.map((a) => `
                        <article class="artista-radar-card">
                            <img src="${esc(a.gif || a.fallback || 'img/fm-stage.gif')}" data-fallback="${esc(a.fallback || 'img/fm-stage.gif')}" alt="${esc(a.nome)}" class="artista-radar-gif">
                            <div style="flex:1;min-width:0;">
                                <strong style="display:block;font-size:0.9rem;">${esc(a.nome)}</strong>
                                <small class="muted" style="display:block;font-size:0.75rem;">${esc(a.estilo)}</small>
                                ${a.marco ? `<small style="display:block;font-size:0.72rem;color:var(--accent);margin-top:2px;">${esc(a.marco)}</small>` : ''}
                            </div>
                            <button type="button" class="btn-ghost" data-del-mw-art="${a.id}" title="Remover artista">✕</button>
                        </article>
                    `).join('')}
                </div>
            </section>
            <section class="card">
                <header class="card-header">
                    <h2>Fontes Confiáveis para Pauta</h2>
                    <span class="pill pill-teal">Curadoria verificada</span>
                </header>
                <div class="grid-2">
                    ${FONTES_CONFIANCE.map((f) => `
                        <a class="fonte-card" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">
                            ${f.logo ? `<img src="${esc(f.logo)}" alt="${esc(f.nome)}" class="fonte-logo">` : `<span class="portal-mono">${esc(f.mono)}</span>`}
                            <div>
                                <strong>${esc(f.nome)} ↗</strong>
                                <p class="muted" style="font-size:0.8rem;">${esc(f.desc)}</p>
                            </div>
                        </a>
                    `).join('')}
                </div>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Hoje na HIStória &amp; Próximos Aniversários (Sugestões de Vídeo)</h2>
                    <span class="pill pill-yellow">Referência: 28/11/2026</span>
                </header>
                <div class="lista-itens">
                    ${efFiltradas.map((ef, idx) => {
                        const anos = anoAtual - ef.ano;
                        const ehHoje = ef.dia === 28 && ef.mes === 11;
                        return `
                            <article class="item-linha" style="${ehHoje ? 'border-color:var(--yellow);background:rgba(255,210,61,0.06);' : ''}">
                                <div>
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                        ${ehHoje ? '<span class="pill pill-yellow">HOJE!</span>' : ''}
                                        <span class="pill pill-teal">${String(ef.dia).padStart(2, '0')}/${String(ef.mes).padStart(2, '0')}/${ef.ano} (${anos} anos)</span>
                                        <span class="pill pill">${esc(ef.artista)}</span>
                                        <span class="pill pill-muted">${esc(ef.tipo)}</span>
                                    </div>
                                    <strong style="display:block;margin-top:6px;">${esc(ef.titulo)}</strong>
                                    <small class="muted">Fonte sugerida: <a href="${esc(ef.url)}" target="_blank" rel="noopener noreferrer">${esc(ef.fonte)} ↗</a></small>
                                </div>
                                <button type="button" class="btn t-mj btn-sm" data-ef-add="${idx}">+ Enviar ao Cronograma</button>
                            </article>
                        `;
                    }).join('')}
                </div>
            </section>

            <section class="card">
                <header class="card-header">
                    <h2>Cronograma de Postagens do Canal FM</h2>
                    <button type="button" id="btn-nova-pauta" class="btn c2 btn-sm">+ Nova Pauta</button>
                </header>
                <div class="tabela-scroll">
                    <table class="tabela-dados">
                        <thead>
                            <tr><th>Data</th><th>Pauta / Vídeo</th><th>Artista</th><th>Fonte</th><th>Status</th><th>Ações</th></tr>
                        </thead>
                        <tbody>
                            ${estado.cronogramaCanal.map((c) => `
                                <tr>
                                    <td><strong>${esc(c.data)}</strong></td>
                                    <td>${esc(c.titulo)}</td>
                                    <td><span class="pill pill">${esc(c.artista)}</span></td>
                                    <td class="muted">${esc(c.fonte)}</td>
                                    <td><span class="pill ${c.status === 'Agendado' ? 'pill-teal' : c.status === 'Em produção' ? 'pill-yellow' : 'pill-muted'}">${esc(c.status)}</span></td>
                                    <td>
                                        <button type="button" class="btn-ghost btn-sm" data-cr-trello="${c.id}">+ Trello</button>
                                        <button type="button" class="btn-ghost btn-sm" data-cr-del="${c.id}">✕</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
        `;

        appMain.querySelectorAll('[data-mw-art]').forEach((b) => {
            b.addEventListener('click', () => {
                filtroMoonwalkArt = b.dataset.mwArt;
                renderCronograma();
            });
        });

        appMain.querySelectorAll('[data-del-mw-art]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.artistasMoonwalk = estado.artistasMoonwalk.filter((x) => x.id !== b.dataset.delMwArt);
                salvarStorage();
                renderCronograma();
            });
        });

        $('#btn-add-art-moonwalk').addEventListener('click', () => {
            abrirModal('Adicionar Artista na Aba Moonwalk', `
                <form id="form-mw-art" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="mwa-nome">Nome do artista ou banda</label>
                        <input type="text" id="mwa-nome" class="campo-texto" required placeholder="Ex.: Stevie Wonder, Prince, Toto, Daft Punk">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="mwa-estilo">Estilo / Era</label>
                            <input type="text" id="mwa-estilo" class="campo-texto" placeholder="Ex.: Soul / Funk 80s">
                        </div>
                        <div class="campo-grupo">
                            <label for="mwa-marco">Marco / Aniversário importante</label>
                            <input type="text" id="mwa-marco" class="campo-texto" placeholder="Ex.: 28/09/1976 — Songs in the Key of Life">
                        </div>
                    </div>
                    <div class="campo-grupo">
                        <label for="mwa-fonte">Site de fãs / fonte confiável (opcional)</label>
                        <input type="url" id="mwa-fonte" class="campo-texto" placeholder="https://...">
                    </div>
                    <div class="campo-grupo">
                        <label for="mwa-gif">URL de GIF da internet (Giphy / Tenor, opcional)</label>
                        <input type="url" id="mwa-gif" class="campo-texto" placeholder="https://media.giphy.com/...gif">
                    </div>
                    <button type="submit" class="btn c3 btn-full">Salvar na Aba Moonwalk</button>
                </form>
            `);
            $('#form-mw-art').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const nome = $('#mwa-nome').value.trim();
                const fonte = $('#mwa-fonte').value.trim();
                const marco = $('#mwa-marco').value.trim();
                estado.artistasMoonwalk.push({
                    id: uid('am'),
                    nome,
                    estilo: $('#mwa-estilo').value.trim() || 'Artista Favorito',
                    fonte: fonte || `https://en.wikipedia.org/wiki/${encodeURIComponent(nome)}`,
                    gif: $('#mwa-gif').value.trim(),
                    fallback: 'img/fm-stage.gif',
                    marco
                });
                if (marco) {
                    estado.cronogramaCanal.unshift({
                        id: uid('cr'),
                        data: estado.diaSelecionado,
                        titulo: `Especial ${nome}: ${marco}`,
                        fonte: fonte || 'Radar Moonwalk',
                        status: 'Pauta',
                        artista: nome
                    });
                }
                if (!estado.artistas.some((a) => normalizar(a.nome) === normalizar(nome))) {
                    estado.artistas.unshift({
                        id: uid('art'),
                        nome,
                        nomeCompleto: nome,
                        nascimento: 'Ver detalhes na Wikipedia',
                        falecimento: '—',
                        idade: '—',
                        ocupacao: $('#mwa-estilo').value.trim() || 'Artista Musical',
                        albunsChave: marco || 'Consultar discografia',
                        foto: $('#mwa-gif').value.trim() || 'img/fm-stage.gif',
                        biografia: `Artista integrado ao ecossistema JamLife (Moonwalk, Notícias e Recomendações).`,
                        wikiUrl: fonte || `https://en.wikipedia.org/wiki/${encodeURIComponent(nome)}`
                    });
                }
                if (!estado.noticiasTopicos.includes(nome)) {
                    estado.noticiasTopicos.push(nome);
                }
                salvarStorage();
                fecharModal();
                renderCronograma();
                mostrarToast(`${nome} integrado a todo o ecossistema JamLife!`);
            });
        });

        appMain.querySelectorAll('[data-ef-add]').forEach((b) => {
            b.addEventListener('click', () => {
                const ef = EFEMERIDES[Number(b.dataset.efAdd)];
                const anos = 2026 - ef.ano;
                const dataAlvo = `2026-${String(ef.mes).padStart(2, '0')}-${String(ef.dia).padStart(2, '0')}`;
                estado.cronogramaCanal.unshift({
                    id: uid('cr'),
                    data: dataAlvo,
                    titulo: `Especial ${anos} anos: ${ef.titulo}`,
                    fonte: ef.fonte,
                    status: 'Pauta',
                    artista: ef.artista
                });
                salvarStorage();
                renderCronograma();
                mostrarToast('Efeméride adicionada ao cronograma do canal!');
            });
        });

        $('#btn-nova-pauta').addEventListener('click', () => {
            abrirModal('Nova Pauta no Cronograma', `
                <form id="form-pauta" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="pt-titulo">Título do vídeo</label>
                        <input type="text" id="pt-titulo" class="campo-texto" required placeholder="Ex.: Bastidores da turnê Dangerous no Brasil">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="pt-data">Data de postagem</label>
                            <input type="date" id="pt-data" class="campo-texto" value="${esc(estado.diaSelecionado)}" required>
                        </div>
                        <div class="campo-grupo">
                            <label for="pt-artista">Artista</label>
                            <input type="text" id="pt-artista" class="campo-texto" value="Michael Jackson">
                        </div>
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="pt-fonte">Fonte principal</label>
                            <input type="text" id="pt-fonte" class="campo-texto" value="MJ Beats / MJ Culture">
                        </div>
                        <div class="campo-grupo">
                            <label for="pt-status">Status</label>
                            <select id="pt-status" class="campo-select">
                                <option>Pauta</option>
                                <option>Em produção</option>
                                <option>Agendado</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Adicionar ao Cronograma</button>
                </form>
            `);
            $('#form-pauta').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.cronogramaCanal.unshift({
                    id: uid('cr'),
                    data: $('#pt-data').value,
                    titulo: $('#pt-titulo').value.trim(),
                    artista: $('#pt-artista').value.trim() || 'Michael Jackson',
                    fonte: $('#pt-fonte').value.trim() || 'Arquivo FM',
                    status: $('#pt-status').value
                });
                salvarStorage();
                fecharModal();
                renderCronograma();
            });
        });

        appMain.querySelectorAll('[data-cr-trello]').forEach((b) => {
            b.addEventListener('click', () => {
                const c = estado.cronogramaCanal.find((x) => x.id === b.dataset.crTrello);
                if (!c) return;
                estado.kanban.unshift({
                    id: uid('k'),
                    secao: 'profissional',
                    coluna: 'fazer',
                    titulo: c.titulo,
                    tag: c.artista,
                    prioridade: 'alta',
                    prazo: c.data
                });
                salvarStorage();
                mostrarToast('Pauta enviada para o Quadro Trello Profissional!');
            });
        });

        appMain.querySelectorAll('[data-cr-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.cronogramaCanal = estado.cronogramaCanal.filter((x) => x.id !== b.dataset.crDel);
                salvarStorage();
                renderCronograma();
            });
        });
    }

    /* ==========================================================================
       SEÇÃO PROFISSIONAL — VIDA DE TECLADISTA (Teclado)
       ========================================================================== */
    function tocarCliqueMetronomo(forte) {
        try {
            if (!metroAudioCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                metroAudioCtx = new AC();
            }
            const osc = metroAudioCtx.createOscillator();
            const gain = metroAudioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = forte ? 1050 : 720;
            gain.gain.setValueAtTime(0.22, metroAudioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, metroAudioCtx.currentTime + 0.06);
            osc.connect(gain);
            gain.connect(metroAudioCtx.destination);
            osc.start();
            osc.stop(metroAudioCtx.currentTime + 0.06);
        } catch (e) {
            // Sem áudio
        }
    }

    function pararMetronomo() {
        if (metroTimer) {
            clearInterval(metroTimer);
            metroTimer = null;
        }
        const btn = $('#btn-metro-toggle');
        if (btn) btn.textContent = '▶ Iniciar Metrônomo';
        document.querySelectorAll('.led-beat').forEach((l) => l.classList.remove('ativo'));
    }

    function iniciarMetronomo() {
        pararMetronomo();
        metroBeatAtual = 0;
        const intervalo = Math.round(60000 / metroBpm);
        const tick = () => {
            const leds = document.querySelectorAll('.led-beat');
            leds.forEach((l, i) => l.classList.toggle('ativo', i === metroBeatAtual));
            tocarCliqueMetronomo(metroBeatAtual === 0);
            metroBeatAtual = (metroBeatAtual + 1) % metroCompasso;
        };
        tick();
        metroTimer = setInterval(tick, intervalo);
        const btn = $('#btn-metro-toggle');
        if (btn) btn.textContent = '⏹ Parar Metrônomo';
    }

    function renderTecladista() {
        const totalCache = estado.gigs.reduce((a, g) => a + Number(g.cache || 0), 0);

        appMain.innerHTML = `
            <section class="tecladista-hero">
                <img src="img/perfil-tecladista.jpg" alt="Tocando teclado no palco" class="tecladista-foto">
                <div>
                    <span class="meta-label">Palco &amp; Agenda</span>
                    <h2 class="brand-title" style="font-size:1.4rem;margin:6px 0 4px;">Teclado &amp; Shows</h2>
                    <p class="muted" style="font-size:0.86rem;">Agenda de shows, eventos profissionais, anexos de repertório atualizado e metrônomo.</p>
                    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
                        <span class="pill pill-teal">${estado.gigs.length} show(s) na agenda</span>
                        <span class="pill pill-yellow">Cachês previstos: ${formatarMoeda(totalCache)}</span>
                    </div>
                </div>
            </section>

            <section class="grid-2">
                <!-- Espaço para Anexar Repertório (quando alterado) -->
                <article class="card">
                    <header class="card-header">
                        <h3 class="h-ico">${ICO.sheet} Repertório Anexado</h3>
                        <label class="btn c4 btn-sm" style="cursor:pointer;">
                            + Anexar arquivo
                            <input type="file" id="input-anexo-rep" accept=".pdf,.txt,.doc,.docx,.png,.jpg,.jpeg" hidden>
                        </label>
                    </header>
                    <p class="muted" style="font-size:0.8rem;margin-bottom:10px;">Anexe aqui o PDF, texto ou foto do repertório sempre que a banda alterar a ordem ou incluir músicas.</p>
                    <div class="lista-itens">
                        ${estado.anexosRepertorio.length ? estado.anexosRepertorio.map((a) => `
                            <div class="item-linha">
                                <div style="min-width:0;">
                                    <strong style="display:block;word-break:break-word;">${esc(a.nome)}</strong>
                                    <small class="muted">${esc(a.data)} · ${esc(a.nota || 'Arquivo anexado')}</small>
                                </div>
                                <div class="item-acoes">
                                    ${a.dataUrl ? `<a href="${a.dataUrl}" download="${esc(a.nome)}" class="btn o1 btn-sm">Baixar</a>` : ''}
                                    <button type="button" class="btn-ghost" data-del-anexo="${a.id}" title="Remover">✕</button>
                                </div>
                            </div>
                        `).join('') : '<p class="muted">Nenhum arquivo de repertório anexado ainda.</p>'}
                    </div>
                </article>

                <!-- Metrônomo de Estudo -->
                <article class="card">
                    <header class="card-header">
                        <h3 class="h-ico">${ICO.clock} Metrônomo &amp; Tap Tempo</h3>
                        <select id="metro-compasso" class="campo-select" style="width:auto;">
                            <option value="4" ${metroCompasso === 4 ? 'selected' : ''}>4/4</option>
                            <option value="3" ${metroCompasso === 3 ? 'selected' : ''}>3/4</option>
                            <option value="6" ${metroCompasso === 6 ? 'selected' : ''}>6/8</option>
                        </select>
                    </header>
                    <div class="metronomo-box">
                        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
                            <div>
                                <div class="metronomo-bpm"><span id="metro-bpm-val">${metroBpm}</span> <small style="font-size:0.85rem;">BPM</small></div>
                                <div class="metronomo-leds" id="metro-leds" style="margin-top:8px;">
                                    ${Array.from({ length: metroCompasso }, (_, i) => `<span class="led-beat ${i === 0 ? 'forte' : ''}"></span>`).join('')}
                                </div>
                            </div>
                            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                                <button type="button" id="btn-metro-toggle" class="btn t-synth btn-sm">▶ Iniciar</button>
                                <button type="button" id="btn-metro-tap" class="btn c3 btn-sm">Tap Tempo</button>
                            </div>
                        </div>
                        <input type="range" id="metro-slider" min="40" max="220" value="${metroBpm}" aria-label="Ajustar BPM">
                    </div>
                </article>
            </section>

            <!-- Agenda de Shows, Ensaios & Cachês -->
            <section class="card">
                <header class="card-header">
                    <h2 class="h-ico">${ICO.mic} Agenda de Shows &amp; Cachês</h2>
                    <button type="button" id="btn-add-gig" class="btn c2 btn-sm">+ Novo Show</button>
                </header>
                <div class="lista-itens">
                    ${estado.gigs.map((g) => `
                        <article class="item-linha">
                            <div>
                                <strong>${esc(g.evento)}</strong>
                                <div class="muted" style="font-size:0.8rem;margin-top:4px;">
                                    ${esc(g.data)} · ${esc(g.local)} · ${formatarMoeda(g.cache)}
                                </div>
                            </div>
                            <div class="item-acoes">
                                <button type="button" class="btn btn-sm ${g.pago ? 'c4' : 'o1'}" data-gig-pago="${g.id}">${g.pago ? 'Pago ✓' : 'A receber'}</button>
                                <button type="button" class="btn-ghost" data-gig-del="${g.id}">✕</button>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </section>

            <!-- Agenda de Eventos Profissionais -->
            <section class="card">
                <header class="card-header">
                    <h2 class="h-ico">${ICO.cal} Agenda de Eventos Profissionais</h2>
                    <button type="button" id="btn-add-evpro" class="btn o2 btn-sm">+ Novo Evento</button>
                </header>
                <div class="lista-itens">
                    ${estado.eventosProfissionais.map((ev) => `
                        <article class="item-linha">
                            <div>
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <strong>${esc(ev.titulo)}</strong>
                                    <span class="pill pill-accent">${esc(ev.tipo)}</span>
                                    <span class="pill ${ev.status === 'Confirmado' ? 'pill-teal' : 'pill-yellow'}">${esc(ev.status)}</span>
                                </div>
                                <div class="muted" style="font-size:0.8rem;margin-top:4px;">
                                    ${esc(ev.data)} às ${esc(ev.hora)} · ${esc(ev.local)}
                                </div>
                            </div>
                            <div class="item-acoes">
                                <button type="button" class="btn-ghost" data-evpro-toggle="${ev.id}">${ev.status === 'Confirmado' ? 'Pendente' : 'Confirmar'}</button>
                                <button type="button" class="btn-ghost" data-evpro-del="${ev.id}">✕</button>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </section>
        `;

        // Anexar Repertório
        if ($('#input-anexo-rep')) {
            $('#input-anexo-rep').addEventListener('change', (ev) => {
                const file = ev.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    estado.anexosRepertorio.unshift({
                        id: uid('anx'),
                        nome: file.name,
                        data: new Date().toLocaleDateString('pt-BR'),
                        nota: `${Math.max(1, Math.round(file.size / 1024))} KB`,
                        dataUrl: file.size < 1800000 ? String(reader.result || '') : ''
                    });
                    salvarStorage();
                    renderTecladista();
                    mostrarToast(`Repertório "${file.name}" anexado!`);
                };
                reader.readAsDataURL(file);
            });
        }
        appMain.querySelectorAll('[data-del-anexo]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.anexosRepertorio = estado.anexosRepertorio.filter((x) => x.id !== b.dataset.delAnexo);
                salvarStorage();
                renderTecladista();
            });
        });

        // Metrônomo
        $('#metro-slider').addEventListener('input', (e) => {
            metroBpm = Number(e.target.value);
            $('#metro-bpm-val').textContent = metroBpm;
            if (metroTimer) iniciarMetronomo();
        });
        $('#metro-compasso').addEventListener('change', (e) => {
            metroCompasso = Number(e.target.value);
            const rodando = Boolean(metroTimer);
            pararMetronomo();
            renderTecladista();
            if (rodando) iniciarMetronomo();
        });
        $('#btn-metro-toggle').addEventListener('click', () => {
            if (metroTimer) pararMetronomo(); else iniciarMetronomo();
        });
        $('#btn-metro-tap').addEventListener('click', () => {
            const agora = Date.now();
            tapTempos = tapTempos.filter((t) => agora - t < 2500);
            tapTempos.push(agora);
            if (tapTempos.length >= 2) {
                const difs = [];
                for (let i = 1; i < tapTempos.length; i++) difs.push(tapTempos[i] - tapTempos[i - 1]);
                const media = difs.reduce((a, b) => a + b, 0) / difs.length;
                metroBpm = Math.min(220, Math.max(40, Math.round(60000 / media)));
                $('#metro-bpm-val').textContent = metroBpm;
                $('#metro-slider').value = metroBpm;
                if (metroTimer) iniciarMetronomo();
            }
        });

        // Agenda de Eventos Profissionais
        if ($('#btn-add-evpro')) {
            $('#btn-add-evpro').addEventListener('click', () => {
                abrirModal('Novo Evento Profissional', `
                    <form id="form-evpro" class="lista-itens">
                        <div class="campo-grupo">
                            <label for="evp-tit">Título do evento</label>
                            <input type="text" id="evp-tit" class="campo-texto" required placeholder="Ex.: Gravação de vídeo, Show ou Ensaio">
                        </div>
                        <div class="form-grid">
                            <div class="campo-grupo">
                                <label for="evp-data">Data</label>
                                <input type="date" id="evp-data" class="campo-texto" value="${esc(estado.diaSelecionado)}" required>
                            </div>
                            <div class="campo-grupo">
                                <label for="evp-hora">Horário</label>
                                <input type="time" id="evp-hora" class="campo-texto" value="19:00" required>
                            </div>
                            <div class="campo-grupo">
                                <label for="evp-tipo">Categoria</label>
                                <select id="evp-tipo" class="campo-select">
                                    <option>Show</option><option>Ensaio</option><option>Canal FM</option><option>Reunião</option>
                                </select>
                            </div>
                        </div>
                        <div class="campo-grupo">
                            <label for="evp-local">Local / Plataforma</label>
                            <input type="text" id="evp-local" class="campo-texto" value="Feira de Santana, BA">
                        </div>
                        <button type="submit" class="btn c3 btn-full">Agendar</button>
                    </form>
                `);
                $('#form-evpro').addEventListener('submit', (e) => {
                    e.preventDefault();
                    estado.eventosProfissionais.unshift({
                        id: uid('evp'),
                        titulo: $('#evp-tit').value.trim(),
                        data: $('#evp-data').value,
                        hora: $('#evp-hora').value,
                        tipo: $('#evp-tipo').value,
                        local: $('#evp-local').value.trim() || 'A definir',
                        status: 'Confirmado'
                    });
                    salvarStorage();
                    fecharModal();
                    renderTecladista();
                });
            });
        }
        appMain.querySelectorAll('[data-evpro-toggle]').forEach((b) => {
            b.addEventListener('click', () => {
                const ev = estado.eventosProfissionais.find((x) => x.id === b.dataset.evproToggle);
                if (ev) { ev.status = ev.status === 'Confirmado' ? 'Pendente' : 'Confirmado'; salvarStorage(); renderTecladista(); }
            });
        });
        appMain.querySelectorAll('[data-evpro-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.eventosProfissionais = estado.eventosProfissionais.filter((x) => x.id !== b.dataset.evproDel);
                salvarStorage();
                renderTecladista();
            });
        });

        // Gigs / Shows
        appMain.querySelectorAll('[data-gig-pago]').forEach((b) => {
            b.addEventListener('click', () => {
                const g = estado.gigs.find((x) => x.id === b.dataset.gigPago);
                if (g) { g.pago = !g.pago; salvarStorage(); renderTecladista(); }
            });
        });
        appMain.querySelectorAll('[data-gig-del]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.gigs = estado.gigs.filter((x) => x.id !== b.dataset.gigDel);
                salvarStorage();
                renderTecladista();
            });
        });
        $('#btn-add-gig').addEventListener('click', () => {
            abrirModal('Novo Show', `
                <form id="form-gig" class="lista-itens">
                    <div class="campo-grupo">
                        <label for="g-ev">Evento / Banda</label>
                        <input type="text" id="g-ev" class="campo-texto" required placeholder="Ex.: Show de Verão">
                    </div>
                    <div class="form-grid">
                        <div class="campo-grupo">
                            <label for="g-data">Data</label>
                            <input type="date" id="g-data" class="campo-texto" value="${esc(estado.diaSelecionado)}" required>
                        </div>
                        <div class="campo-grupo">
                            <label for="g-local">Local</label>
                            <input type="text" id="g-local" class="campo-texto" value="Feira de Santana, BA">
                        </div>
                        <div class="campo-grupo">
                            <label for="g-cache">Cachê (R$)</label>
                            <input type="number" id="g-cache" class="campo-texto" value="500">
                        </div>
                    </div>
                    <button type="submit" class="btn c3 btn-full">Agendar Show</button>
                </form>
            `);
            $('#form-gig').addEventListener('submit', (ev) => {
                ev.preventDefault();
                estado.gigs.unshift({
                    id: uid('g'),
                    evento: $('#g-ev').value.trim(),
                    data: $('#g-data').value,
                    local: $('#g-local').value.trim(),
                    cache: Number($('#g-cache').value) || 0,
                    pago: false
                });
                salvarStorage();
                fecharModal();
                renderTecladista();
            });
        });
    }

    /* ---------- RELÓGIO E INICIALIZAÇÃO GLOBAL ---------- */
    function atualizarRelogio() {
        const el = $('#relogio-topo');
        if (!el) return;
        const agora = new Date();
        el.textContent = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    function inicializarEventosFixos() {
        // Esconde o loader cometa Disney+ ao carregar a Landing Page
        setTimeout(() => { if (loaderEl) loaderEl.classList.add('saindo'); }, 750);

        const irParaLogin = () => {
            mostrarLoaderTransicao(520, () => {
                if (telaLanding) telaLanding.classList.add('oculto');
                telaLogin.classList.remove('oculto');


        renderPerguntaLogin();
            });
        };
        ['#btn-landing-entrar-topo', '#btn-landing-login-pessoal', '#btn-landing-login-pro'].forEach((id) => {
            if ($(id)) $(id).addEventListener('click', irParaLogin);
        });
        if ($('#btn-landing-preview')) {
            $('#btn-landing-preview').addEventListener('click', () => {
                mostrarLoaderTransicao(520, () => {
                    if (telaLanding) telaLanding.classList.add('oculto');
                    telaLogin.classList.add('oculto');
                    telaSeletor.classList.remove('oculto');
                });
            });
        }

        renderPerguntaLogin();

        $('#btn-trocar-pergunta').addEventListener('click', () => {
            perguntaAtualIdx = (perguntaAtualIdx + 1) % PERGUNTAS_PADRAO.length;
            renderPerguntaLogin();
        });

        $('#btn-abrir-banco').addEventListener('click', abrirModalBancoRespostas);

        $('#btn-acesso-rapido').addEventListener('click', () => {
            telaLogin.classList.add('oculto');
            telaSeletor.classList.remove('oculto');
        });

        $('#form-login').addEventListener('submit', (ev) => {
            ev.preventDefault();
            const pergunta = PERGUNTAS_PADRAO[perguntaAtualIdx];
            const valor = $('#login-resposta').value;
            const fb = $('#login-feedback');
            if (validarRespostaLogin(pergunta, valor)) {
                fb.textContent = 'Identidade confirmada! Abrindo seletor...';
                fb.className = 'feedback-msg sucesso';
                setTimeout(() => {
                    telaLogin.classList.add('oculto');
                    telaSeletor.classList.remove('oculto');
                }, 380);
            } else {
                fb.textContent = `Resposta não confere. Dica: ${pergunta.dica}`;
                fb.className = 'feedback-msg erro';
            }
        });

        const btnVoltarLogin = $('#btn-voltar-login');
        if (btnVoltarLogin) {
            btnVoltarLogin.addEventListener('click', () => {
                telaSeletor.classList.add('oculto');
                telaLogin.classList.remove('oculto');
                renderPerguntaLogin();
            });
        }

        document.querySelectorAll('[data-escolher-secao]').forEach((btn) => {
            btn.addEventListener('click', () => mostrarLoaderTransicao(550, () => entrarNaSecao(btn.dataset.escolherSecao, 'inicio')));
        });

        $('#btn-abrir-menu').addEventListener('click', () => abrirMenu());
        $('#btn-fechar-menu').addEventListener('click', () => abrirMenu(false));
        menuBackdrop.addEventListener('click', () => abrirMenu(false));

        document.querySelectorAll('[data-switch-secao]').forEach((btn) => {
            btn.addEventListener('click', () => {
                pararMetronomo();
                entrarNaSecao(btn.dataset.switchSecao, 'inicio');
            });
        });

        $('#btn-trocar-secao-topo').addEventListener('click', () => {
            pararMetronomo();
            entrarNaSecao(estado.secao === 'pessoal' ? 'profissional' : 'pessoal', 'inicio');
        });

        $('#btn-notificacoes').addEventListener('click', pedirPermissaoNotificacao);
        $('#btn-testar-notif').addEventListener('click', () => {
            dispararNotificacao('Lembrete JamLife', 'Hoje faz 39 anos do show Bad World Tour em Brisbane (28/11/1987)!');
        });

        $('#btn-pwa-info').addEventListener('click', async () => {
            if (typeof window.instalarPwaJamLife === 'function' && await window.instalarPwaJamLife()) return;
            abrirModal('PWA Funcional & Conversão para APK', `
                <p>O pacote <strong>jamlife-pwa.zip</strong> já inclui <code>manifest.json</code>, <code>sw.js</code>, ícones 192/512 e o script <code>iniciar-servidor.py</code>.</p>
                <div class="lista-itens">
                    <div class="item-linha">
                        <div>
                            <strong>1. Instalar como PWA no Localserver</strong>
                            <p class="muted" style="font-size:0.84rem;">Extraia o .zip, rode <code>python3 iniciar-servidor.py</code> e abra <code>http://localhost:8080</code>. O navegador libera a instalação nativa e notificações de lembretes.</p>
                        </div>
                    </div>
                    <div class="item-linha">
                        <div>
                            <strong>2. Transformar em APK (Android)</strong>
                            <p class="muted" style="font-size:0.84rem;">Publique a pasta em HTTPS (GitHub Pages ou Netlify) e gere o <code>.apk</code> gratuito via <a href="https://www.pwabuilder.com/" target="_blank" rel="noopener noreferrer">PWABuilder ↗</a> ou <code>@bubblewrap/cli</code>.</p>
                        </div>
                    </div>
                </div>
            `);
        });

        $('#btn-sair').addEventListener('click', () => {
            pararMetronomo();
            estado.autenticado = false;
            salvarStorage();
            appShell.classList.add('oculto');
        document.body.classList.remove('app-ativo');
            telaSeletor.classList.add('oculto');
            telaLogin.classList.remove('oculto');
            perguntaAtualIdx = (perguntaAtualIdx + 1) % PERGUNTAS_PADRAO.length;
            renderPerguntaLogin();
        });

        $('#modal-fechar').addEventListener('click', fecharModal);
        modalDialog.addEventListener('click', (e) => {
            if (e.target === modalDialog) fecharModal();
        });

        const abrirAparencia = () => {
            pararMetronomo();
            estado.aba = 'aparencia';
            registrarAbaAberta(estado.secao, 'aparencia');
            salvarStorage();
            renderMenu();
            renderBrowserTabs();
            renderAba();
            if (window.innerWidth < 1080) abrirMenu(false);
        };
        if ($('#btn-aparencia-topo')) $('#btn-aparencia-topo').addEventListener('click', abrirAparencia);
        if ($('#btn-abrir-aparencia-menu')) $('#btn-abrir-aparencia-menu').addEventListener('click', abrirAparencia);

        // Botão '+' do navegador: abre launcher de aplicativos em nova aba
        if ($('#btn-nova-aba-launcher')) {
            $('#btn-nova-aba-launcher').addEventListener('click', () => {
                const todosApps = [
                    ...ABAS_POR_SECAO.pessoal.map((a) => ({ ...a, secao: 'pessoal' })),
                    ...ABAS_POR_SECAO.profissional.filter((a) => a.id !== 'aparencia' && a.id !== 'noticias').map((a) => ({ ...a, secao: 'profissional' }))
                ];
                abrirModal('Abrir Aplicativo em Nova Aba', `
                    <div class="grid-2">
                        ${todosApps.map((a) => `
                            <button type="button" class="item-linha" style="cursor:pointer;text-align:left;color:var(--text);font-family:inherit;" data-launch-sec="${a.secao}" data-launch-aba="${a.id}">
                                <div>
                                    <strong>${a.icone} ${esc(a.nome)}</strong>
                                    <div class="muted" style="font-size:0.76rem;margin-top:2px;">${a.secao === 'profissional' ? 'Profissional' : 'Pessoal'} · ${esc(a.sub)}</div>
                                </div>
                            </button>
                        `).join('')}
                    </div>
                `);
                modalCorpo.querySelectorAll('[data-launch-aba]').forEach((b) => {
                    b.addEventListener('click', () => {
                        fecharModal();
                        pararMetronomo();
                        entrarNaSecao(b.dataset.launchSec, b.dataset.launchAba);
                    });
                });
            });
        }

        // Omnibox estilo navegador / comando SO
        if ($('#form-omnibox')) {
            $('#form-omnibox').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const q = normalizar($('#omnibox-input').value.replace(/^jamlife:\/\//, ''));
                const mapa = [
                    { chaves: ['notic', 'news', 'feed'], sec: estado.secao, aba: 'noticias' },
                    { chaves: ['css', 'tema', 'aparenc'], sec: estado.secao, aba: 'aparencia' },
                    { chaves: ['config', 'ajuste', 'pref', 'backup', 'youtube'], sec: estado.secao, aba: 'configuracoes' },
                    { chaves: ['wish', 'preco', 'compra'], sec: 'pessoal', aba: 'wishlist' },
                    { chaves: ['plano', 'meta', 'viagem'], sec: 'pessoal', aba: 'planos' },
                    { chaves: ['email', 'mail'], sec: 'pessoal', aba: 'email' },
                    { chaves: ['music', 'youtube', 'som'], sec: 'pessoal', aba: 'musica' },
                    { chaves: ['planilha', 'wiki', 'openai'], sec: 'profissional', aba: 'planilhas' },
                    { chaves: ['crono', 'canal', 'mj'], sec: 'profissional', aba: 'cronograma' },
                    { chaves: ['teclad', 'piano', 'metro'], sec: 'profissional', aba: 'tecladista' },
                    { chaves: ['trello', 'inicio', 'cal'], sec: estado.secao, aba: 'inicio' }
                ];
                const match = mapa.find((m) => m.chaves.some((c) => q.includes(c)));
                if (match) {
                    pararMetronomo();
                    entrarNaSecao(match.sec, match.aba);
                } else if (/^https?:\/\//i.test($('#omnibox-input').value.trim())) {
                    window.open($('#omnibox-input').value.trim(), '_blank', 'noopener,noreferrer');
                } else {
                    buscaNoticia = $('#omnibox-input').value.trim();
                    entrarNaSecao(estado.secao, 'noticias');
                }
            });
        }

        // Dock inferior estilo SO
        document.querySelectorAll('.dock-btn').forEach((d) => {
            d.addEventListener('click', () => {
                pararMetronomo();
                entrarNaSecao(d.dataset.dockSec || estado.secao, d.dataset.dockApp);
            });
        });

        const jsOverlay = $('#phil-jumpscare-overlay');
        const jsSplash = $('#phil-intro-splash');
        const jsYtStage = $('#phil-yt-stage');

        const fecharJumpscare = () => {
            if (!jsOverlay) return;
            jsOverlay.classList.add('oculto');
            jsOverlay.classList.remove('ativo');
            if (jsSplash) jsSplash.classList.add('oculto');
            if (jsYtStage) jsYtStage.innerHTML = '';
        };

        const dispararJumpscarePhil = () => {
            if (!jsOverlay) return;
            atualizarFundoCapaAlbum('In the Air Tonight', 'Phil Collins', 'KTBMmAd7CjY');
            pararMetronomo();
            jsOverlay.classList.remove('oculto');
            jsOverlay.classList.remove('ativo');
            void jsOverlay.offsetWidth;
            jsOverlay.classList.add('ativo');
            if (jsYtStage) jsYtStage.innerHTML = '';
            // Transição rápida com o desenho do Phil Collins tocando bateria antes do YouTube 4K!
            if (jsSplash) {
                jsSplash.classList.remove('oculto');
                setTimeout(() => {
                    jsSplash.classList.add('oculto');
                    if (jsYtStage && !jsOverlay.classList.contains('oculto')) {
                        jsYtStage.innerHTML = '<iframe src="https://www.youtube.com/embed/KTBMmAd7CjY?autoplay=1&rel=0" title="Phil Collins - In the Air Tonight (Live at Montreux 2004)" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
                    }
                }, 680);
            }
        };

        // Player YouTube + Modo Boate global
        const ytPlayerBox = $('#yt-club-player');
        const ytPlayerFrame = $('#yt-player-frame');
        const ytPlayerTitle = $('#yt-player-title');
        const ytPlayerArtist = $('#yt-player-artist');

        // Motor de Show de Holofotes & Interface Reativa à Música (BPM Sync + Áudio Real opcional)
        let stageRaf = null;
        let stageBpm = 105;
        let stageStartMs = performance.now();
        let stageTapTimes = [];
        let stageModeIdx = 0;
        const STAGE_MODES = [
            { nome: 'Holofotes', cls: 'fx-holofotes', mult: 1.12 },
            { nome: 'Laser Show', cls: 'fx-laser', mult: 1.16 },
            { nome: 'Aurora', cls: 'fx-aurora', mult: 1.15 },
            { nome: 'Strobe Rave', cls: 'fx-rave', mult: 1.06 },
            { nome: 'Pulse Neon', cls: 'fx-pulse', mult: 1.16 },
            { nome: 'Dramático · Noir', cls: 'fx-noir', mult: 1.25 },
            { nome: 'Dramático · Tempestade', cls: 'fx-storm', mult: 1.10 },
            { nome: 'Dramático · Eclipse', cls: 'fx-eclipse', mult: 1.24 },
            { nome: '3D · Vórtice Túnel', cls: 'fx-vortex', mult: 1.16 },
            { nome: '3D · Cyber Estrelas', cls: 'fx-cyber', mult: 1.18 }
        ];
        const aplicarClasseModoLuz = () => {
            STAGE_MODES.forEach((m) => document.body.classList.remove(m.cls));
            document.body.classList.add(STAGE_MODES[stageModeIdx].cls);
            if ($('#btn-sync-mode')) $('#btn-sync-mode').textContent = STAGE_MODES[stageModeIdx].nome;
        };
        let micAnalyser = null;
        let micSampleRate = 48000;
        let graveMedia = 0;            // média móvel do grave (detecção de batida)
        let ultimaBatidaMs = 0;
        let flashBatida = 0;
        const espectroSuave = new Float32Array(64);
        let corVideoAtual = null;      // cores lidas do vídeo capturado (null = usa capa do álbum)
        let micData = null;
        let micStream = null;
        let micAudioCtx = null;        // reaproveitado: o navegador limita quantos AudioContext uma página pode abrir
        const fecharMicAudioCtx = () => {
            if (micAudioCtx) { try { micAudioCtx.close(); } catch (e) {} micAudioCtx = null; }
        };

        const detectarBpmFaixa = (texto) => {
            const n = normalizar(texto);
            if (n.includes('billie jean')) return 117;
            if (n.includes('human nature')) return 93;
            if (n.includes('air tonight')) return 95;
            if (n.includes('colours')) return 104;
            if (n.includes('superstition')) return 101;
            if (n.includes('silly love')) return 125;
            if (n.includes('startin')) return 122;
            if (n.includes('sussudio')) return 122;
            return 108;
        };

        let stagePowerAlvo = 1;
        let stagePowerSmooth = 0;
        const pararShowLuzes = () => {
            stagePowerAlvo = 0;
            if (stageRaf) { cancelAnimationFrame(stageRaf); stageRaf = null; }
            stagePowerSmooth = 0;
            document.documentElement.style.setProperty('--bass-kick', '0');
            document.documentElement.style.setProperty('--mid-glow', '0');
            document.documentElement.style.setProperty('--strobe-flash', '0');
            if (micStream) {
                micStream.getTracks().forEach((t) => t.stop());
                micStream = null;
                micAnalyser = null;
                micData = null;
                fecharMicAudioCtx();
                if ($('#btn-sync-mic')) $('#btn-sync-mic').classList.remove('ativo-sync');
            }
            if (typeof pararCapturaPC === 'function' && capStream) pararCapturaPC();
        };

        const PALETAS_PALCO = [
            ['56, 189, 248', '37, 99, 235', '14, 165, 233', '125, 211, 252'],
            ['236, 72, 153', '168, 85, 247', '0, 229, 255', '244, 114, 182'],
            ['250, 204, 21', '249, 115, 22', '239, 68, 68', '253, 224, 71'],
            ['16, 185, 129', '45, 212, 191', '56, 189, 248', '110, 231, 183'],
            ['244, 63, 94', '255, 255, 255', '168, 85, 247', '251, 113, 133']
        ];
        const PALETAS_NOMES = ['Azul Safira & Ciano', 'Neon Pink & Roxo', 'Ouro Solar & Fogo', 'Esmeralda & Turquesa', 'Carmesim & Strobe'];
        let paletaAtivaIdx = -1; // -1 = AUTO (cores do vídeo/capa)
        let manualFlashBoost = 0;
        let manualSweepOffset = 0;     // INFINITO (sem clamp!) — controlado por setas ←/→ e A/D
        let manualDepthOffset = 0;     // INFINITO (sem clamp!) — controlado por setas ↑/↓ e R/F
        let manualPanVel = 0;          // velocidade com inércia seda para movimento contínuo
        let manualDepthVel = 0;
        let manualBassPulse = 0;
        let dmxAutoMove = false;
        const heldLightDirs = new Set(); // 'left' | 'right' | 'up' | 'down'

        let ultimaCor1Root = '';
        let ultimaCor2Root = '';

        const iniciarShowLuzes = () => {
            stagePowerAlvo = 1;
            if (stageRaf) cancelAnimationFrame(stageRaf);
            const barrasClube = Array.from(document.querySelectorAll('#club-spectrum span'));
            let ultimoFrameLuzMs = 0;
            // As variáveis de luz são escritas SÓ onde são lidas (overlay da Vitrola ou :root no site)
            // e apenas quando mudam: escrever 20 custom properties no :root a cada frame invalidava
            // o estilo do documento inteiro e disputava frames com a decodificação do vídeo.
            let alvoVars = null;
            let cacheVars = {};
            const rootStyle = {
                setProperty(nome, valor) {
                    if (cacheVars[nome] === valor) return;
                    cacheVars[nome] = valor;
                    alvoVars.style.setProperty(nome, valor);
                }
            };
            const loop = (now) => {
                const boateAtiva = document.body.classList.contains('modo-boate');
                stagePowerAlvo = boateAtiva ? 1 : 0;
                stagePowerSmooth += (stagePowerAlvo - stagePowerSmooth) * 0.075;
                if (!boateAtiva) {
                    stagePowerSmooth = 0;
                    if (stageRaf) { cancelAnimationFrame(stageRaf); stageRaf = null; }
                    return;
                }
                if (alvoVars !== document.documentElement) { alvoVars = document.documentElement; cacheVars = {}; }
                const barras = barrasClube;
                const dmxInt = Number(estado.config?.dmxInt || 1.2);
                const dmxMasterVel = Number(estado.config?.dmxMasterVel || 1.0);
                const dmxVel = Number(estado.config?.dmxVel || 1.0) * dmxMasterVel;
                const dmxLaserVel = Number(estado.config?.dmxLaserVel || 1.0) * dmxMasterVel;
                const dmxAng = Number(estado.config?.dmxAng || 28);
                const dmxStb = Number(estado.config?.dmxStrobe ?? 1.0);
                const dmxBass = Number(estado.config?.dmxBass || 1.2);
                const dmxMicSens = Number(estado.config?.micSens || 1.4);

                // Física contínua e INFINITA para setas (← ↑ ↓ → / A D R F), com inércia.
                // Integrada por tempo real (dt): mesma velocidade em telas de 60, 120 ou 144 Hz.
                const dtLuz = ultimoFrameLuzMs ? Math.min(0.05, (now - ultimoFrameLuzMs) / 1000) : 1 / 60;
                ultimoFrameLuzMs = now;
                const passos = dtLuz * 60; // 1.0 = um quadro de 60fps
                const dirX = (heldLightDirs.has('right') ? 1 : 0) - (heldLightDirs.has('left') ? 1 : 0);
                const dirY = (heldLightDirs.has('down') ? 1 : 0) - (heldLightDirs.has('up') ? 1 : 0);
                const velAlvoPan = dirX * 1.15 * dmxLaserVel;
                const velAlvoDep = dirY * 1.05 * dmxLaserVel;
                manualPanVel += (velAlvoPan - manualPanVel) * (1 - Math.pow(1 - (dirX !== 0 ? 0.14 : 0.085), passos));
                manualDepthVel += (velAlvoDep - manualDepthVel) * (1 - Math.pow(1 - (dirY !== 0 ? 0.14 : 0.085), passos));
                if (Math.abs(manualPanVel) > 0.001) manualSweepOffset += manualPanVel * passos;
                if (Math.abs(manualDepthVel) > 0.001) manualDepthOffset += manualDepthVel * passos;
                const mult = STAGE_MODES[stageModeIdx].mult * (dmxInt / 1.15);
                rootStyle.setProperty('--stage-intensity', mult.toFixed(2));

                let bass = 0;
                let mid = 0;
                const tSec = (now - stageStartMs) / 1000;

                if (micAnalyser && micData) {
                    // Áudio REAL (o que sai no fone / microfone): bandas em escala logarítmica + detecção de batida
                    micAnalyser.getByteFrequencyData(micData);
                    const n = micData.length;
                    const hzPorBin = (micSampleRate / 2) / n;
                    const energia = (f0, f1) => {
                        const i0 = Math.max(1, Math.floor(f0 / hzPorBin));
                        const i1 = Math.min(n, Math.max(i0 + 1, Math.ceil(f1 / hzPorBin)));
                        let soma = 0;
                        for (let i = i0; i < i1; i++) soma += micData[i];
                        return soma / ((i1 - i0) * 255);
                    };
                    const grave = energia(35, 160);
                    const medio = energia(400, 2600);
                    bass = Math.min(1.4, grave * dmxMicSens * dmxBass);
                    mid = Math.min(1, medio * 1.7 * (dmxMicSens / 1.4));
                    graveMedia += (grave - graveMedia) * 0.045;
                    if (grave > graveMedia * 1.32 + 0.035 && grave > 0.28 && now - ultimaBatidaMs > 150) {
                        ultimaBatidaMs = now;
                        flashBatida = 1;
                    }
                    const tot = barras.length || 1;
                    barras.forEach((el, idx) => {
                        const f0 = 40 * Math.pow(400, idx / tot);
                        const f1 = 40 * Math.pow(400, (idx + 1) / tot);
                        // agudos têm menos energia: compensa para o espectro ficar "cheio"
                        const v = Math.min(1, energia(f0, f1) * (1 + (idx / tot) * 0.9) * (dmxMicSens / 1.2));
                        const k = idx % 64;
                        espectroSuave[k] = Math.max(v, espectroSuave[k] * 0.86); // sobe rápido, cai suave
                        el.style.transform = `scaleY(${Math.max(0.03, espectroSuave[k]).toFixed(3)})`;
                    });
                } else {
                    // Batida sincronizada ao BPM real da faixa
                    const bpmDiv = Number(estado.config?.dmxBpmDiv || 1);
                    const bpmEfetivo = stageBpm * bpmDiv;
                    const beats = tSec * (bpmEfetivo / 60);
                    const frac = beats % 1;
                    bass = Math.pow(1 - frac, 3.2); // punch seco no tempo 1,2,3,4
                    mid = 0.5 + 0.5 * Math.sin(beats * Math.PI);
                    barras.forEach((el, idx) => {
                        const wave = Math.abs(Math.sin(tSec * (stageBpm / 22) + idx * 0.42));
                        const h = Math.min(1, (0.14 + wave * 0.45 + bass * 0.48) * mult);
                        el.style.transform = `scaleY(${h.toFixed(3)})`;
                    });
                }

                // Holofotes 100% controlados por A/D (pan) e R/F (profundidade frente/trás); só se movem sozinhos se o usuário ligar Auto!
                const autoA = dmxAutoMove ? Math.sin(tSec * 0.85 * dmxVel) * dmxAng : 0;
                const autoB = dmxAutoMove ? Math.cos(tSec * 0.72 * dmxVel + 1.1) * (dmxAng * 0.85) : 0;
                const autoC = dmxAutoMove ? Math.sin(tSec * 0.95 * dmxVel + 2.2) * (dmxAng * 0.85) : 0;
                const autoD = dmxAutoMove ? Math.cos(tSec * 0.68 * dmxVel + 0.4) * dmxAng : 0;
                const a = -18 + autoA + manualSweepOffset;
                const b = -6 + autoB + manualSweepOffset * 0.85;
                const c = 6 + autoC + manualSweepOffset * 0.85;
                const d = 18 + autoD + manualSweepOffset;

                // Cor ativa dos holofotes + posição da luz nos blocos + piscada rítmica no tempo forte
                let paletaPalco;
                if (paletaAtivaIdx < 0) {
                    // AUTO: cores do próprio vídeo (captura) ou, sem captura, da capa do álbum
                    const cv = corVideoAtual || corAmbienteAtual;
                    paletaPalco = [cv[0], cv[1], cv[0], cv[1]];
                } else {
                    paletaPalco = PALETAS_PALCO[paletaAtivaIdx] || PALETAS_PALCO[0];
                }
                if (estado.config?.dmxUsarCorCustom && estado.config?.dmxCorCustom) {
                    const hx = estado.config.dmxCorCustom.replace('#','');
                    const rr = parseInt(hx.slice(0,2),16)||56, gg = parseInt(hx.slice(2,4),16)||189, bb = parseInt(hx.slice(4,6),16)||248;
                    const rgbStr = `${rr}, ${gg}, ${bb}`;
                    paletaPalco = [rgbStr, rgbStr, rgbStr, rgbStr];
                }
                const bpmEf2 = stageBpm * Number(estado.config?.dmxBpmDiv || 1);
                const beatCount = Math.floor(tSec * (bpmEf2 / 60));
                const corIdx = Math.floor(beatCount / 2) % paletaPalco.length;
                const corIdx2 = (corIdx + 1) % paletaPalco.length;
                const lightX = (50 + Math.sin(tSec * 0.9) * 42).toFixed(1);
                const ehTempoForte = (beatCount % 4 === 0) && ((tSec * (bpmEf2 / 60)) % 1 < 0.18);
                const dmxStbVel = Number(estado.config?.dmxStrobeVel || 1.0) * dmxMasterVel;
                const decayManual = Math.max(0.50, Math.min(0.96, 1 - 0.18 * dmxStbVel));
                const decayBatida = Math.max(0.46, Math.min(0.95, 1 - 0.22 * dmxStbVel));
                manualFlashBoost *= decayManual; manualBassPulse *= 0.86;
                bass = Math.min(1.4, bass + manualBassPulse);
                flashBatida *= decayBatida;
                const strobeVal = micAnalyser
                    ? flashBatida * 0.95 * dmxStb + manualFlashBoost                  // piscada forte em cada kick real
                    : ((ehTempoForte ? 0.28 : 0) + (bass > 0.86 ? (bass - 0.82) * 1.1 : 0)) * dmxStb + manualFlashBoost;

                const maxStrobe = (manualFlashBoost > 0.05 || micAnalyser) ? 1.0 : 0.48;
                const finalStrobe = Math.min(maxStrobe, strobeVal);
                const c1Str = paletaPalco[corIdx];
                const c2Str = paletaPalco[corIdx2];

                // Atualiza --stage-rgb apenas quando a cor REALMENTE mudar (elimina style recalc a 60fps!)
                if (c1Str !== ultimaCor1Root) { ultimaCor1Root = c1Str; rootStyle.setProperty('--stage-rgb', c1Str); }
                if (c2Str !== ultimaCor2Root) { ultimaCor2Root = c2Str; rootStyle.setProperty('--stage-rgb-2', c2Str); }

                {
                    rootStyle.setProperty('--light-x', `${lightX}%`);
                    rootStyle.setProperty('--strobe-flash', finalStrobe.toFixed(3));
                    rootStyle.setProperty('--bass-kick', (bass * mult).toFixed(3));
                    rootStyle.setProperty('--mid-glow', (mid * mult).toFixed(3));
                    rootStyle.setProperty('--beam-a', `${a.toFixed(1)}deg`);
                    rootStyle.setProperty('--beam-b', `${b.toFixed(1)}deg`);
                    rootStyle.setProperty('--beam-c', `${c.toFixed(1)}deg`);
                    rootStyle.setProperty('--beam-d', `${d.toFixed(1)}deg`);
                    rootStyle.setProperty('--beam-depth-y', `${(manualDepthOffset * 5.2).toFixed(1)}px`);
                    rootStyle.setProperty('--beam-depth-scale', `${(1 + manualDepthOffset * 0.014).toFixed(2)}`);
                    rootStyle.setProperty('--wash-a', `${(a * 0.7).toFixed(1)}vw`);
                    rootStyle.setProperty('--wash-b', `${(b * 0.7).toFixed(1)}vw`);
                    rootStyle.setProperty('--wash-c', `${(c * 0.7).toFixed(1)}vw`);
                    rootStyle.setProperty('--wash-d', `${(d * 0.7).toFixed(1)}vw`);
                }
                stageRaf = requestAnimationFrame(loop);
            };
            stageRaf = requestAnimationFrame(loop);
        };

        window.abrirPlayerClube = ({ vid = '', query = '', titulo = 'JamLife Club Player', artista = 'YouTube' } = {}) => {
            if (!ytPlayerBox || !ytPlayerFrame) return;
            ytPlayerBox.classList.remove('oculto');
            document.body.classList.add('modo-boate');
            stageBpm = detectarBpmFaixa(titulo + ' ' + artista);
            if ($('#sync-bpm-label')) $('#sync-bpm-label').textContent = stageBpm;
            stageStartMs = performance.now();
            aplicarClasseModoLuz();
            if (!estado.modoDesempenho) iniciarShowLuzes();
            if (ytPlayerTitle) ytPlayerTitle.textContent = titulo;
            if (ytPlayerArtist) ytPlayerArtist.textContent = artista;
            atualizarFundoCapaAlbum(titulo, artista === 'YouTube' ? '' : artista, vid);
            registrarAprendizadoMusical(artista, titulo, '');
            if (typeof window.atualizarVitrolaDisco === 'function') window.atualizarVitrolaDisco({ vid, query, titulo, artista });

            // Busca automática priorizando canal oficial ou "- Topic"
            if (!vid) {
                const localHit = resolverCatalogoOficialLocal(titulo + ' ' + artista + ' ' + query);
                if (localHit) {
                    vid = localHit.vid;
                    if (ytPlayerArtist) ytPlayerArtist.textContent = localHit.canal;
                } else {
                    buscarVideoOficialOuTopic(query || titulo, artista === 'YouTube' ? '' : artista).then((achado) => {
                        if (achado && achado.vid && $('#club-yt-inner')) {
                            $('#club-yt-inner').innerHTML = construirHtmlPlayerYT({ vid: achado.vid, query, titulo, compact: true });
                            ligarBotaoForcarEmbed($('#club-yt-inner'));
                            if (ytPlayerArtist && achado.canal) ytPlayerArtist.textContent = achado.canal;
                            if (typeof window.atualizarVitrolaDisco === 'function') {
                                window.atualizarVitrolaDisco({ vid: achado.vid, titulo, artista: achado.canal || artista });
                            }
                        }
                    });
                }
            }

            ytPlayerFrame.innerHTML = `
                <div id="club-yt-inner">${construirHtmlPlayerYT({ vid, query: query || (artista + ' ' + titulo), titulo, compact: true })}</div>
                <div style="display:flex;gap:6px;margin-top:6px;align-items:center;justify-content:space-between;">
                    <label class="btn o1 btn-sm" style="cursor:pointer;font-size:0.72rem;padding:4px 9px;">
                        Tocar áudio local (.mp3/.mp4)
                        <input type="file" id="club-local-audio-input" accept="audio/*,video/*" style="display:none;">
                    </label>
                    <audio id="club-local-audio-el" controls style="display:none;height:28px;flex:1;max-width:190px;"></audio>
                </div>
            `;
            ligarBotaoForcarEmbed($('#club-yt-inner'));
            const localIn = $('#club-local-audio-input');
            const localEl = $('#club-local-audio-el');
            if (localIn && localEl) {
                localIn.addEventListener('change', (ev) => {
                    const file = ev.target.files && ev.target.files[0];
                    if (!file) return;
                    const blobUrl = URL.createObjectURL(file);
                    localEl.src = blobUrl;
                    localEl.style.display = 'block';
                    localEl.play().catch(() => {});
                    if (ytPlayerTitle) ytPlayerTitle.textContent = file.name.replace(/\.[^.]+$/, '');
                    if (ytPlayerArtist) ytPlayerArtist.textContent = 'Áudio Local · Show de Luzes';
                    mostrarToast('Tocando arquivo local com show de luzes sincronizado!');
                });
            }
        };

        if ($('#btn-sync-tap')) {
            $('#btn-sync-tap').addEventListener('click', () => {
                const now = performance.now();
                stageTapTimes = stageTapTimes.filter((t) => now - t < 2400);
                stageTapTimes.push(now);
                stageStartMs = now;
                if (stageTapTimes.length >= 2) {
                    let sum = 0;
                    for (let i = 1; i < stageTapTimes.length; i++) sum += stageTapTimes[i] - stageTapTimes[i - 1];
                    stageBpm = Math.min(180, Math.max(60, Math.round(60000 / (sum / (stageTapTimes.length - 1)))));
                    if ($('#sync-bpm-label')) $('#sync-bpm-label').textContent = stageBpm;
                }
            });
        }
        if ($('#btn-sync-mode')) {
            $('#btn-sync-mode').addEventListener('click', () => {
                stageModeIdx = (stageModeIdx + 1) % STAGE_MODES.length;
                aplicarClasseModoLuz();
                mostrarToast(`Efeito de luzes: ${STAGE_MODES[stageModeIdx].nome}`);
            });
        }
        if ($('#btn-sync-mic')) {
            $('#btn-sync-mic').addEventListener('click', async () => {
                if (micStream) {
                    micStream.getTracks().forEach((t) => t.stop());
                    micStream = null; micAnalyser = null; micData = null;
                    fecharMicAudioCtx();
                    $('#btn-sync-mic').classList.remove('ativo-sync');
                    mostrarToast('Voltou para sincronia por BPM.');
                    return;
                }
                try {
                    const devId = estado.config?.micDeviceId;
                    micStream = await navigator.mediaDevices.getUserMedia(devId ? { audio: { deviceId: { exact: devId } } } : { audio: true });
                    const AC = window.AudioContext || window.webkitAudioContext;
                    fecharMicAudioCtx();
                    const ctx = new AC();
                    micAudioCtx = ctx;
                    const srcNode = ctx.createMediaStreamSource(micStream);
                    micAnalyser = ctx.createAnalyser();
                    micAnalyser.fftSize = 2048;
                    micAnalyser.smoothingTimeConstant = 0.55;
                    micSampleRate = ctx.sampleRate;
                    srcNode.connect(micAnalyser);
                    micData = new Uint8Array(micAnalyser.frequencyBinCount);
                    $('#btn-sync-mic').classList.add('ativo-sync');
                    mostrarToast('Áudio real ativado! Os holofotes reagem ao som do ambiente.');
                } catch (e) {
                    mostrarToast('Microfone não liberado; mantendo sincronia automática por BPM (use Tap BPM!).', 'aviso');
                }
            });
        }

        // === CAPTURA DO ÁUDIO + IMAGEM DO PC (o que toca no seu fone vira espectro, batidas e cores) ===
        // A página não pode ler o áudio/pixels de um iframe do YouTube; a captura de aba (getDisplayMedia)
        // é o caminho oficial: o usuário escolhe "Esta aba" + "Compartilhar áudio da aba".
        let capStream = null;
        let capVideoEl = null;
        let capTimer = null;
        let capAudioCtx = null;
        const capCanvas = document.createElement('canvas');
        capCanvas.width = 32; capCanvas.height = 18;
        const capCtx = capCanvas.getContext('2d', { willReadFrequently: true });

        const atualizarBotoesCaptura = () => {
            const ativo = Boolean(capStream);
            document.querySelectorAll('[data-captura-pc]').forEach((b) => {
                b.classList.toggle('ativo-sync', ativo);
                b.setAttribute('aria-pressed', String(ativo));
            });
            document.body.classList.toggle('captura-pc-ativa', ativo);
        };

        function pararCapturaPC() {
            if (capTimer) { clearInterval(capTimer); capTimer = null; }
            if (capStream) {
                capStream.getTracks().forEach((t) => t.stop());
                if (micStream === capStream) { micStream = null; micAnalyser = null; micData = null; }
            }
            capStream = null;
            if (capVideoEl) { capVideoEl.srcObject = null; capVideoEl = null; }
            if (capAudioCtx) { capAudioCtx.close().catch(() => {}); capAudioCtx = null; }
            corVideoAtual = null;
            atualizarBotoesCaptura();
        }

        const iframeTocandoVisivel = () => {
            const lista = [
                document.querySelector('#vitrola-yt-screen iframe'),
                document.querySelector('#yt-player-frame iframe'),
                document.querySelector('#phil-yt-stage iframe'),
                document.querySelector('#modal-yt-stage iframe')
            ];
            return lista.find((f) => {
                if (!f) return false;
                const r = f.getBoundingClientRect();
                return r.width > 40 && r.height > 30;
            }) || null;
        };

        const amostrarCoresVideo = () => {
            if (!capVideoEl || capVideoEl.readyState < 2) return;
            const vw = capVideoEl.videoWidth;
            const vh = capVideoEl.videoHeight;
            if (!vw || !vh) return;
            let sx = 0, sy = 0, sw = vw, sh = vh;
            const vTrack = capStream && capStream.getVideoTracks()[0];
            const superficie = vTrack && vTrack.getSettings ? vTrack.getSettings().displaySurface : '';
            const ifr = iframeTocandoVisivel();
            if (superficie === 'browser' && ifr) {
                // captura da própria aba: lê só a área do player (não as nossas luzes -> sem realimentação)
                const r = ifr.getBoundingClientRect();
                const k = vw / window.innerWidth;
                sx = Math.max(0, r.left * k); sy = Math.max(0, r.top * k);
                sw = Math.min(vw - sx, r.width * k); sh = Math.min(vh - sy, r.height * k);
                if (sw < 8 || sh < 8) return;
            }
            try {
                capCtx.drawImage(capVideoEl, sx, sy, sw, sh, 0, 0, 32, 18);
                const cores = coresDominantes(capCtx.getImageData(0, 0, 32, 18).data);
                if (!cores) return;
                // transição suave entre leituras (sem "piscar" de cor a cada cena)
                const ant = corVideoAtual ? corVideoAtual.map((c) => c.split(',').map(Number)) : cores;
                const mix = cores.map((c, i) => c.map((v, j) => Math.round(ant[i][j] + (v - ant[i][j]) * 0.45)));
                corVideoAtual = mix.map((c) => c.join(', '));
                aplicarCorAmbiente(mix[0], mix[1]);
            } catch (e) {}
        };

        async function capturarAudioVideoPC() {
            if (capStream) {
                pararCapturaPC();
                mostrarToast('Captura de áudio do PC desligada.');
                return;
            }
            if (!navigator.mediaDevices) {
                mostrarToast('Este navegador não suporta captura de áudio.', 'aviso');
                return;
            }

            // 1. Prioriza entrada direta do PC (Mixagem Estéreo / VB-Cable / Loopback) via getUserMedia -> ZERO barra de transmissão!
            let stream = null;
            let modoDiretoSemBarra = false;
            try {
                const devs = await navigator.mediaDevices.enumerateDevices();
                const inputs = devs.filter((d) => d.kind === 'audioinput');
                const loopback = inputs.find((d) => /(stereo mix|mixagem|cable output|vb-audio|loopback|what u hear|monitor of)/i.test(d.label || ''));
                if (loopback) {
                    stream = await navigator.mediaDevices.getUserMedia({
                        audio: {
                            deviceId: { exact: loopback.deviceId },
                            echoCancellation: false,
                            noiseSuppression: false,
                            autoGainControl: false
                        }
                    });
                    modoDiretoSemBarra = true;
                }
            } catch (e) {}

            // 2. Fallback oficial: captura de aba/áudio do sistema encerrando a trilha de vídeo imediatamente (sem transmitir tela!)
            if (!stream) {
                if (!navigator.mediaDevices.getDisplayMedia) {
                    mostrarToast('Use Chrome/Edge ou ative Mixagem Estéreo nas Configurações.', 'aviso');
                    return;
                }
                try {
                    stream = await navigator.mediaDevices.getDisplayMedia({
                        video: { frameRate: { ideal: 1, max: 2 } },
                        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, suppressLocalAudioPlayback: false },
                        preferCurrentTab: true,
                        selfBrowserSurface: 'include',
                        systemAudio: 'include',
                        surfaceSwitching: 'exclude',
                        monitorTypeSurfaces: 'exclude'
                    });
                } catch (e) {
                    mostrarToast('Captura cancelada.', 'aviso');
                    return;
                }
                // Encerra a trilha de vídeo imediatamente: tira a moldura azul de transmissão de tela e zera o peso na GPU!
                const aCheck = stream.getAudioTracks()[0];
                if (aCheck) {
                    stream.getVideoTracks().forEach((vt) => vt.stop());
                }
            }

            if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; micAnalyser = null; micData = null; }
            capStream = stream;
            const aTrack = stream.getAudioTracks()[0];
            if (aTrack) {
                const AC = window.AudioContext || window.webkitAudioContext;
                capAudioCtx = new AC();
                const src = capAudioCtx.createMediaStreamSource(new MediaStream([aTrack]));
                const an = capAudioCtx.createAnalyser();
                an.fftSize = 2048;
                an.smoothingTimeConstant = 0.55;
                src.connect(an);
                micAnalyser = an;
                micData = new Uint8Array(an.frequencyBinCount);
                micSampleRate = capAudioCtx.sampleRate;
                micStream = stream;
            } else {
                pararCapturaPC();
                mostrarToast('Marque "Compartilhar áudio da aba" (ou ative Mixagem Estéreo no Windows) para o espectro reagir.', 'aviso');
                return;
            }

            stream.getTracks().forEach((t) => t.addEventListener('ended', () => { if (capStream === stream) pararCapturaPC(); }));
            if (!document.body.classList.contains('modo-boate')) {
                document.body.classList.add('modo-boate');
                aplicarClasseModoLuz();
            }
            if (!estado.modoDesempenho) iniciarShowLuzes();
            atualizarBotoesCaptura();
            mostrarToast(modoDiretoSemBarra
                ? 'Áudio do PC conectado direto (Mixagem/Loopback — zero barra de transmissão)!'
                : 'Áudio conectado sem transmissão de vídeo (cores automáticas pela capa do álbum).');
        }
        window.capturarAudioVideoPC = capturarAudioVideoPC;
        document.addEventListener('click', (e) => {
            const b = e.target.closest('[data-captura-pc]');
            if (!b) return;
            b.blur();
            capturarAudioVideoPC();
        });

        if ($('#btn-player-topbar')) {
            $('#btn-player-topbar').addEventListener('click', () => {
                if (ytPlayerBox && !ytPlayerBox.classList.contains('oculto')) {
                    const ligou = document.body.classList.toggle('modo-boate');
                if (ligou) iniciarShowLuzes(); else pararShowLuzes();
                } else {
                    const { musica: m } = obterSugestaoMoodDoDia(estado.moodHoje, moodAltIdx);
                    window.abrirPlayerClube({ vid: m.vid, titulo: m.titulo, artista: m.artista });
                }
            });
        }
        if ($('#btn-toggle-boate')) {
            $('#btn-toggle-boate').addEventListener('click', () => {
                if (!document.body.classList.contains('modo-boate')) {
                    document.body.classList.add('modo-boate');
                    aplicarClasseModoLuz();
                    iniciarShowLuzes();
                }
                if (typeof window.abrirControladoraDMX === 'function') window.abrirControladoraDMX();
            });
        }
        if ($('#btn-fechar-player')) {
            $('#btn-fechar-player').addEventListener('click', () => {
                ytPlayerBox.classList.add('oculto');
                ytPlayerFrame.innerHTML = '';
                document.body.classList.remove('modo-boate');
                pararShowLuzes();
            });
        }
        document.addEventListener('click', (e) => {
            const playBtn = e.target.closest('[data-play-club-vid]');
            if (playBtn) {
                window.abrirPlayerClube({
                    vid: playBtn.dataset.playClubVid,
                    titulo: playBtn.dataset.playClubTit,
                    artista: playBtn.dataset.playClubArt
                });
            }
        });

        if ($('#btn-phil-topbar')) {
            $('#btn-phil-topbar').addEventListener('click', dispararJumpscarePhil);
        }
        if ($('#btn-fechar-jumpscare')) {
            $('#btn-fechar-jumpscare').addEventListener('click', fecharJumpscare);
        }
        if (jsOverlay) {
            jsOverlay.addEventListener('click', (e) => {
                if (e.target === jsOverlay) fecharJumpscare();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && jsOverlay && !jsOverlay.classList.contains('oculto')) {
                fecharJumpscare();
            }
        });

        document.addEventListener('click', (e) => {
            const mjBtn = e.target.closest('.t-mj');
            if (mjBtn) dispararMoonwalkFX('Shamone! ✦ Moonwalk');
        });

        // Fallback automático caso algum GIF da internet esteja offline
        document.addEventListener('error', (ev) => {
            const img = ev.target;
            if (img && img.tagName === 'IMG' && img.dataset.fallback && img.src !== img.dataset.fallback) {
                img.src = img.dataset.fallback;
            }
        }, true);

        hidratarBotoesArtistas();

        // Navegação completa por Teclado e Setas (ArrowUp/Down/Left/Right + Alt+Setas + M + P)
        const obterFocaveisVisiveis = () => {
            const sel = 'button:not([disabled]):not(.oculto), a[href]:not(.oculto), input:not([type="hidden"]):not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
            return Array.from(document.querySelectorAll(sel)).filter((el) => {
                if (el.closest('.oculto')) return false;
                const r = el.getBoundingClientRect();
                return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden';
            });
        };

        const moverFocoPorSeta = (dir) => {
            const lista = obterFocaveisVisiveis();
            if (!lista.length) return;
            const atual = document.activeElement;
            if (!atual || !lista.includes(atual)) {
                lista[0].focus();
                return;
            }
            const ra = atual.getBoundingClientRect();
            const ax = ra.left + ra.width / 2;
            const ay = ra.top + ra.height / 2;

            let melhor = null;
            let melhorScore = Infinity;

            for (const cand of lista) {
                if (cand === atual) continue;
                const rc = cand.getBoundingClientRect();
                const cx = rc.left + rc.width / 2;
                const cy = rc.top + rc.height / 2;
                const dx = cx - ax;
                const dy = cy - ay;

                if (dir === 'ArrowRight' && dx <= 8) continue;
                if (dir === 'ArrowLeft' && dx >= -8) continue;
                if (dir === 'ArrowDown' && dy <= 8) continue;
                if (dir === 'ArrowUp' && dy >= -8) continue;

                const eixoPrincipal = (dir === 'ArrowLeft' || dir === 'ArrowRight') ? Math.abs(dx) : Math.abs(dy);
                const eixoCruzado = (dir === 'ArrowLeft' || dir === 'ArrowRight') ? Math.abs(dy) : Math.abs(dx);
                const score = eixoPrincipal + eixoCruzado * 2.4;
                if (score < melhorScore) {
                    melhorScore = score;
                    melhor = cand;
                }
            }
            if (melhor) {
                melhor.focus();
                melhor.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
            }
        };

        document.addEventListener('mousedown', () => document.body.classList.remove('kbd-ativo'));
        document.addEventListener('keydown', (e) => {
            const tag = (document.activeElement?.tagName || '').toLowerCase();
            const digitando = tag === 'input' || tag === 'textarea' || tag === 'select';
            if (digitando || document.body.classList.contains('modo-vitrola-3d')) return;

            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                document.body.classList.add('kbd-ativo');
                if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
                    e.preventDefault();
                    const curIdx = estado.abasAbertas.findIndex((t) => t.secao === estado.secao && t.aba === estado.aba);
                    if (curIdx !== -1 && estado.abasAbertas.length > 1) {
                        const proxIdx = (curIdx + (e.key === 'ArrowRight' ? 1 : -1) + estado.abasAbertas.length) % estado.abasAbertas.length;
                        const prox = estado.abasAbertas[proxIdx];
                        pararMetronomo();
                        entrarNaSecao(prox.secao, prox.aba);
                    }
                    return;
                }
                e.preventDefault();
                moverFocoPorSeta(e.key);
                return;
            }

            if (e.key === 'm' || e.key === 'M') {
                if (!appShell.classList.contains('oculto')) {
                    e.preventDefault();
                    abrirMenu();
                }
            } else if (e.key === 'p' || e.key === 'P') {
                if (!appShell.classList.contains('oculto') && $('#btn-player-topbar')) {
                    e.preventDefault();
                    $('#btn-player-topbar').click();
                }
            }
        });

        // Botões Voltar / Avançar estilo Windows Explorer
        if ($('#btn-nav-back')) {
            $('#btn-nav-back').addEventListener('click', () => {
                if (navHistIdx > 0) {
                    navHistIdx--;
                    const alvo = navHist[navHistIdx];
                    navegandoHist = true;
                    entrarNaSecao(alvo.secao, alvo.aba);
                    navegandoHist = false;
                }
            });
        }
        if ($('#btn-nav-fwd')) {
            $('#btn-nav-fwd').addEventListener('click', () => {
                if (navHistIdx < navHist.length - 1) {
                    navHistIdx++;
                    const alvo = navHist[navHistIdx];
                    navegandoHist = true;
                    entrarNaSecao(alvo.secao, alvo.aba);
                    navegandoHist = false;
                }
            });
        }

        // Modo Desempenho (remove blurs/animações pesadas para máxima fluidez)
        const aplicarModoDesempenho = () => {
            document.body.classList.toggle('modo-desempenho', Boolean(estado.modoDesempenho));
            if ($('#btn-desempenho-topo')) {
                $('#btn-desempenho-topo').classList.toggle('ativo-perf', Boolean(estado.modoDesempenho));
                $('#btn-desempenho-topo').textContent = estado.modoDesempenho ? 'Desempenho: ON' : 'Desempenho';
            }
            if (estado.modoDesempenho) pararShowLuzes();
        };
        if ($('#btn-desempenho-topo')) {
            $('#btn-desempenho-topo').addEventListener('click', () => {
                estado.modoDesempenho = !estado.modoDesempenho;
                salvarStorage();
                aplicarModoDesempenho();
                mostrarToast(estado.modoDesempenho ? 'Modo Desempenho ativado (zero blur/animações).' : 'Efeitos visuais e animações reativados!');
            });
        }

        // === VITROLA 3D ("STAGE MODE") ===
        // A experiência imersiva vive em vitrola3d.js (Three.js/WebGL) e só é baixada quando
        // o usuário abre a vitrola: o resto do site continua leve.
        window.JamLifeBridge = {
            lerEstado: () => estado,
            aplicarEstadoNuvem: (novoEstado) => {
                if (!novoEstado || typeof novoEstado !== 'object') return;
                Object.assign(estado, novoEstado);
                estado.config = Object.assign({}, ESTADO_INICIAL.config, estado.config || {});
                salvarStorage(true);
                try { aplicarTemaEAparencia && aplicarTemaEAparencia(); } catch (e) {}
                if (appShell && !appShell.classList.contains('oculto')) {
                    try { renderAba(); } catch (e) {}
                }
            },
            entrarAposGoogle: () => {
                if (appShell && !appShell.classList.contains('oculto')) return;
                if (telaLanding) telaLanding.classList.add('oculto');
                if (telaLogin) telaLogin.classList.add('oculto');
                if (telaSeletor) telaSeletor.classList.remove('oculto');
            },
            toast: (msg, tipo = '') => {
                try { mostrarToast(msg, tipo); } catch (e) {}
            }
        };

        window.JamLife = {
            config: () => estado.config,
            salvar: salvarStorage,
            toast: mostrarToast,
            modoDesempenho: () => Boolean(estado.modoDesempenho),
            buscarVideo: buscarVideoOficialOuTopic,
            catalogoLocal: resolverCatalogoOficialLocal,
            extrairYoutubeId,
            ehAmbienteEmbedRestrito,
            ytMsgErro: YT_MSG_ERRO,
            registrarAprendizado: (a, t, g) => { registrarAprendizadoMusical(a, t, g); salvarStorage(); },
            aplicarCorAmbienteDaCapa
        };
        let ultimaFaixaVitrola = { vid: 'KTBMmAd7CjY', query: '', titulo: 'In the Air Tonight (Montreux ’04)', artista: 'Phil Collins' };
        let vitrolaModulo = null;
        let vitrolaCarregando = null;
        let vitrolaBoateAntes = false;
        const carregarModuloVitrola = () => {
            if (vitrolaModulo) return Promise.resolve(vitrolaModulo);
            if (!vitrolaCarregando) {
                vitrolaCarregando = import('./vitrola3d.js')
                    .then((m) => { vitrolaModulo = m.default; return vitrolaModulo; })
                    .catch((err) => { vitrolaCarregando = null; throw err; });
            }
            return vitrolaCarregando;
        };
        const webglDisponivel = () => {
            try { const c = document.createElement('canvas'); return Boolean(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
        };
        const abrirModoVitrola = async () => {
            if (document.body.classList.contains('modo-vitrola-3d')) return;
            if (!webglDisponivel()) { mostrarToast('A Vitrola 3D precisa de WebGL (ative a aceleração de hardware do navegador).', 'aviso'); return; }
            if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
            vitrolaBoateAntes = document.body.classList.contains('modo-boate');
            // o áudio passa para o telão da vitrola: sem som duplicado
            if (ytPlayerFrame) ytPlayerFrame.innerHTML = '';
            if (ytPlayerBox) ytPlayerBox.classList.add('oculto');
            document.body.classList.remove('modo-boate', 'luz-blackout');
            pararShowLuzes();
            if (window.abrirControladoraDMX) window.abrirControladoraDMX(false);
            try {
                const V = await carregarModuloVitrola();
                V.abrir(ultimaFaixaVitrola);
            } catch (e) {
                mostrarToast('Não foi possível carregar a Vitrola 3D. Verifique a conexão e tente de novo.', 'aviso');
            }
        };
        window.addEventListener('jamlife:vitrola-fechada', (ev) => {
            const d = ev.detail || {};
            if (d.vid) ultimaFaixaVitrola = { vid: d.vid, query: '', titulo: d.titulo || ultimaFaixaVitrola.titulo, artista: d.artista || '' };
            if (d.tocando && d.vid && ytPlayerBox && ytPlayerFrame) {
                // a música continua no mini player do ponto em que estava
                ytPlayerBox.classList.remove('oculto');
                ytPlayerFrame.innerHTML = `<div id="club-yt-inner">${construirHtmlPlayerYT({ vid: d.vid, titulo: d.titulo || 'YouTube', compact: true, inicio: d.tempo || 0 })}</div>`;
                ligarBotaoForcarEmbed($('#club-yt-inner'));
                if (ytPlayerTitle) ytPlayerTitle.textContent = d.titulo || 'YouTube';
                if (ytPlayerArtist) ytPlayerArtist.textContent = d.artista || 'YouTube';
                vitrolaBoateAntes = true;
            }
            if (vitrolaBoateAntes && !estado.modoDesempenho) {
                document.body.classList.add('modo-boate');
                aplicarClasseModoLuz();
                iniciarShowLuzes();
            }
        });
        // chamado por todo o site ao tocar uma faixa: guarda para a vitrola e, se ela estiver aberta, troca o disco
        window.atualizarVitrolaDisco = ({ vid = '', query = '', titulo = 'JamLife Vinyl', artista = '' } = {}) => {
            ultimaFaixaVitrola = { vid, query, titulo, artista };
            if (vitrolaModulo && vitrolaModulo.aberta) vitrolaModulo.tocar(ultimaFaixaVitrola);
        };
        if ($('#btn-vitrola-topo')) {
            $('#btn-vitrola-topo').addEventListener('click', abrirModoVitrola);
            // pré-carrega o módulo quando o mouse chega perto do botão
            $('#btn-vitrola-topo').addEventListener('pointerenter', () => { carregarModuloVitrola().catch(() => {}); }, { once: true });
        }

        // === LUZES DO SITE (mini player "modo boate") — teclas e pads ===
        const executarComandoLuz = (cmd) => {
            if (!document.body.classList.contains('modo-boate')) {
                document.body.classList.add('modo-boate');
                aplicarClasseModoLuz();
                iniciarShowLuzes();
            }
            const pad = document.querySelector(`[data-luz-cmd="${cmd}"]`);
            if (pad) {
                pad.classList.add('pad-hit');
                setTimeout(() => pad.classList.remove('pad-hit'), 180);
            }
            if (cmd === 'w') manualFlashBoost = 1.0;
            else if (cmd === 'a') manualPanVel -= 1.05;
            else if (cmd === 'd') manualPanVel += 1.05;
            else if (cmd === 'r') manualDepthVel -= 1.05;
            else if (cmd === 'f') manualDepthVel += 1.05;
            else if (cmd === 'm') { if (window.abrirControladoraDMX) window.abrirControladoraDMX(); }
            else if (cmd === 's') {
                stageModeIdx = (stageModeIdx + 1) % STAGE_MODES.length;
                aplicarClasseModoLuz();
                if ($('#dmx-modo-sel')) $('#dmx-modo-sel').value = String(stageModeIdx);
                mostrarToast(`Modo de luzes: ${STAGE_MODES[stageModeIdx].nome}`);
            } else if (cmd === 'q') {
                estado.config.dmxUsarCorCustom = false;
                paletaAtivaIdx = paletaAtivaIdx + 1 >= PALETAS_PALCO.length ? -1 : paletaAtivaIdx + 1;
                if ($('#dmx-paleta-sel')) $('#dmx-paleta-sel').value = paletaAtivaIdx < 0 ? 'auto' : String(paletaAtivaIdx);
                salvarStorage();
                mostrarToast(paletaAtivaIdx < 0 ? 'Paleta: AUTO (cores do vídeo)' : `Paleta: ${PALETAS_NOMES[paletaAtivaIdx]}`);
            } else if (cmd === 'e') manualBassPulse = 1.45;
            else if (cmd === 'b') {
                const apagou = document.body.classList.toggle('luz-blackout');
                mostrarToast(apagou ? 'Blackout ativado (aperte B para religar).' : 'Luzes religadas!');
            }
        };
        document.querySelectorAll('[data-luz-cmd]').forEach((btn) => {
            btn.addEventListener('click', () => { btn.blur(); executarComandoLuz(btn.dataset.luzCmd); });
        });
        const TECLAS_LUZ_SITE = ['w', 's', 'q', 'e', 'b', 'm'];
        const MAPA_DIR_SITE = { a: 'left', d: 'right', r: 'up', f: 'down' };
        window.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (!document.body.classList.contains('modo-boate') || document.body.classList.contains('modo-vitrola-3d')) return;
            const el = e.target;
            if (el && ((el.matches && el.matches('input, textarea, select')) || el.isContentEditable)) return;
            const k = (e.key || '').toLowerCase();
            if (MAPA_DIR_SITE[k]) { e.preventDefault(); heldLightDirs.add(MAPA_DIR_SITE[k]); return; }
            if (TECLAS_LUZ_SITE.includes(k)) {
                e.preventDefault();
                if (e.repeat && k !== 'w' && k !== 'e') return;
                executarComandoLuz(k);
            }
        }, true);
        window.addEventListener('keyup', (e) => {
            const dir = MAPA_DIR_SITE[(e.key || '').toLowerCase()];
            if (dir) heldLightDirs.delete(dir);
        }, true);
        window.addEventListener('blur', () => heldLightDirs.clear());

        const PRESETS_ENERGIA = {
            calma:      { nome: 'Música Calma (1/4 BPM)', modo: 2, div: 0.25, vel: 0.35, int: 1.0, stb: 0.0, bass: 0.6, paleta: 1, dramatic: false },
            groove:     { nome: 'Groove / Funk (1/2 BPM)', modo: 0, div: 0.5,  vel: 0.85, int: 1.3, stb: 0.4, bass: 1.1, paleta: 0, dramatic: false },
            estadio:    { nome: 'Show de Estádio (1x BPM)', modo: 0, div: 1.0,  vel: 1.1,  int: 1.5, stb: 0.9, bass: 1.3, paleta: 0, dramatic: false },
            agitada:    { nome: 'Agitada / Club Rave (2x BPM)', modo: 1, div: 2.0,  vel: 1.8,  int: 1.35, stb: 0.75, bass: 1.45, paleta: 2, dramatic: false },
            caos:       { nome: 'Solo de Bateria (4x BPM)', modo: 3, div: 4.0,  vel: 2.4,  int: 1.30, stb: 0.85, bass: 1.60, paleta: 3, dramatic: false },
            noir:       { nome: 'Dramático · Noir Cinema', modo: 5, div: 0.5,  vel: 0.55, int: 1.35, stb: 0.25, bass: 1.30, paleta: 0, dramatic: true },
            tempestade: { nome: 'Dramático · Tempestade', modo: 6, div: 2.0,  vel: 1.55, int: 1.35, stb: 0.75, bass: 1.55, paleta: 4, dramatic: true },
            eclipse:    { nome: 'Dramático · Eclipse Solar', modo: 7, div: 1.0,  vel: 0.8,  int: 1.7, stb: 0.5, bass: 1.6, paleta: 2, dramatic: true }
        };

        const aplicarPresetEnergia = (chave) => {
            const p = PRESETS_ENERGIA[chave];
            if (!p) return;
            stageModeIdx = p.modo;
            estado.config.dmxUsarCorCustom = false;
            estado.config.dmxBpmDiv = p.div;
            estado.config.dmxVel = p.vel;
            estado.config.dmxInt = p.int;
            estado.config.dmxStrobe = p.stb;
            estado.config.dmxBass = p.bass;
            salvarStorage();
            aplicarClasseModoLuz();
            if ($('#dmx-modo-sel')) $('#dmx-modo-sel').value = String(stageModeIdx);
            document.querySelectorAll('[data-bpm-div]').forEach((b) => b.classList.toggle('pad-hit', Number(b.dataset.bpmDiv) === p.div));
            mostrarToast(`Energia ajustada: ${p.nome}`);
        };

        document.querySelectorAll('[data-dmx-preset]').forEach((b) => {
            b.addEventListener('click', () => aplicarPresetEnergia(b.dataset.dmxPreset));
        });
        document.querySelectorAll('[data-bpm-div]').forEach((b) => {
            b.addEventListener('click', () => {
                estado.config.dmxBpmDiv = Number(b.dataset.bpmDiv) || 1;
                salvarStorage();
                document.querySelectorAll('[data-bpm-div]').forEach((x) => x.classList.toggle('pad-hit', x === b));
                mostrarToast(`Subdivisão das luzes: ${b.textContent}`);
            });
        });


        // Controladora DMX ("Parâmetros Avançados")
        const dmxPanel = $('#dmx-controller-panel');
        window.abrirControladoraDMX = (forcarAbrir) => {
            if (!dmxPanel) return;
            const abrir = typeof forcarAbrir === 'boolean' ? forcarAbrir : dmxPanel.classList.contains('oculto');
            dmxPanel.classList.toggle('oculto', !abrir);
            if (abrir) {
                if ($('#dmx-modo-sel')) $('#dmx-modo-sel').value = String(stageModeIdx);
                if ($('#dmx-bpm-val')) $('#dmx-bpm-val').textContent = stageBpm;
                if ($('#dmx-sl-int')) { $('#dmx-sl-int').value = estado.config.dmxInt || 1.3; $('#dmx-val-int').textContent = `${Number($('#dmx-sl-int').value).toFixed(1)}x`; }
                if ($('#dmx-sl-master-vel')) { $('#dmx-sl-master-vel').value = estado.config.dmxMasterVel || 1.0; $('#dmx-val-master-vel').textContent = `${Number($('#dmx-sl-master-vel').value).toFixed(2)}x`; }
                if ($('#dmx-sl-vel')) { $('#dmx-sl-vel').value = estado.config.dmxVel || 1.0; $('#dmx-val-vel').textContent = `${Number($('#dmx-sl-vel').value).toFixed(2)}x`; }
                if ($('#dmx-sl-laser-vel')) { $('#dmx-sl-laser-vel').value = estado.config.dmxLaserVel || 1.0; $('#dmx-val-laser-vel').textContent = `${Number($('#dmx-sl-laser-vel').value).toFixed(2)}x`; }
                if ($('#dmx-sl-ang')) { $('#dmx-sl-ang').value = estado.config.dmxAng || 30; $('#dmx-val-ang').textContent = `${$('#dmx-sl-ang').value}°`; }
                if ($('#dmx-sl-stb')) { $('#dmx-sl-stb').value = estado.config.dmxStrobe ?? 1.0; $('#dmx-val-stb').textContent = `${Math.round(Number($('#dmx-sl-stb').value) * 100)}%`; }
                if ($('#dmx-sl-stb-vel')) { $('#dmx-sl-stb-vel').value = estado.config.dmxStrobeVel ?? 1.0; $('#dmx-val-stb-vel').textContent = `${Number($('#dmx-sl-stb-vel').value).toFixed(1)}x`; }
                if ($('#dmx-sl-bass')) { $('#dmx-sl-bass').value = estado.config.dmxBass || 1.2; $('#dmx-val-bass').textContent = `${Number($('#dmx-sl-bass').value).toFixed(1)}x`; }
                if ($('#dmx-sl-mic')) { $('#dmx-sl-mic').value = estado.config.micSens || 1.4; $('#dmx-val-mic').textContent = `${Number($('#dmx-sl-mic').value).toFixed(1)}x`; }
            }
        };

        if ($('#btn-dmx-mini')) $('#btn-dmx-mini').addEventListener('click', () => window.abrirControladoraDMX());
        if ($('#btn-fechar-dmx')) $('#btn-fechar-dmx').addEventListener('click', () => window.abrirControladoraDMX(false));

        if ($('#dmx-toggle-power')) {
            $('#dmx-toggle-power').addEventListener('click', () => {
                const ligou = document.body.classList.toggle('modo-boate');
                if (ligou) { aplicarClasseModoLuz(); iniciarShowLuzes(); } else pararShowLuzes();
            });
        }
        if ($('#dmx-toggle-mic') && $('#btn-sync-mic')) {
            $('#dmx-toggle-mic').addEventListener('click', () => $('#btn-sync-mic').click());
        }
        if ($('#dmx-tap-bpm') && $('#btn-sync-tap')) {
            $('#dmx-tap-bpm').addEventListener('click', () => {
                $('#btn-sync-tap').click();
                if ($('#dmx-bpm-val')) $('#dmx-bpm-val').textContent = stageBpm;
            });
        }
        if ($('#dmx-modo-sel')) {
            $('#dmx-modo-sel').addEventListener('change', (e) => {
                stageModeIdx = Number(e.target.value) || 0;
                aplicarClasseModoLuz();
            });
        }
        if ($('#dmx-paleta-sel')) {
            $('#dmx-paleta-sel').addEventListener('change', (e) => {
                if (e.target.value === 'custom') {
                    estado.config.dmxUsarCorCustom = true;
                } else {
                    estado.config.dmxUsarCorCustom = false;
                    paletaAtivaIdx = e.target.value === 'auto' ? -1 : (Number(e.target.value) || 0);
                }
                salvarStorage();
            });
        }
        if ($('#dmx-cor-custom')) {
            $('#dmx-cor-custom').addEventListener('input', (e) => {
                estado.config.dmxCorCustom = e.target.value;
                estado.config.dmxUsarCorCustom = true;
                if ($('#dmx-paleta-sel')) $('#dmx-paleta-sel').value = 'custom';
                salvarStorage();
            });
        }

        const bindDmxSlider = (slId, valId, key, fmt) => {
            const sl = $(slId);
            if (!sl) return;
            sl.addEventListener('input', () => {
                estado.config[key] = Number(sl.value);
                if ($(valId)) $(valId).textContent = fmt(estado.config[key]);
                salvarStorage();
            });
        };
        bindDmxSlider('#dmx-sl-int', '#dmx-val-int', 'dmxInt', (v) => `${v.toFixed(1)}x`);
        bindDmxSlider('#dmx-sl-master-vel', '#dmx-val-master-vel', 'dmxMasterVel', (v) => `${v.toFixed(2)}x`);
        bindDmxSlider('#dmx-sl-vel', '#dmx-val-vel', 'dmxVel', (v) => `${v.toFixed(2)}x`);
        bindDmxSlider('#dmx-sl-laser-vel', '#dmx-val-laser-vel', 'dmxLaserVel', (v) => `${v.toFixed(2)}x`);
        bindDmxSlider('#dmx-sl-ang', '#dmx-val-ang', 'dmxAng', (v) => `${Math.round(v)}°`);
        bindDmxSlider('#dmx-sl-stb', '#dmx-val-stb', 'dmxStrobe', (v) => `${Math.round(v * 100)}%`);
        bindDmxSlider('#dmx-sl-stb-vel', '#dmx-val-stb-vel', 'dmxStrobeVel', (v) => `${v.toFixed(1)}x`);
        bindDmxSlider('#dmx-sl-bass', '#dmx-val-bass', 'dmxBass', (v) => `${v.toFixed(1)}x`);
        bindDmxSlider('#dmx-sl-mic', '#dmx-val-mic', 'micSens', (v) => `${v.toFixed(1)}x`);

        const aplicarCanaisEBlackoutDMX = () => {
            const fade = Number(estado.config?.boFade ?? 0.6);
            const lvl = Number(estado.config?.boLevel ?? 0.04);
            document.documentElement.style.setProperty('--bo-fade', `${fade.toFixed(2)}s`);
            document.documentElement.style.setProperty('--bo-level', lvl.toFixed(2));
            const canais = Object.assign({ beams: true, lasers: true, halos: true, prism: true, spectrum: true, strobe: true, lyrics: true, coverfx: true }, estado.config?.dmxCanais || {});
            estado.config.dmxCanais = canais;
            Object.entries(canais).forEach(([ch, ativo]) => {
                document.body.classList.toggle(`dmx-off-${ch}`, !ativo);
                const cb = document.querySelector(`[data-dmx-ch="${ch}"]`);
                if (cb) cb.checked = Boolean(ativo);
            });
            if ($('#dmx-sl-bo-fade')) { $('#dmx-sl-bo-fade').value = fade; $('#dmx-val-bo-fade').textContent = `${fade.toFixed(2)}s`; }
            if ($('#dmx-sl-bo-lvl')) { $('#dmx-sl-bo-lvl').value = lvl; $('#dmx-val-bo-lvl').textContent = `${Math.round(lvl * 100)}%`; }
        };
        document.querySelectorAll('[data-dmx-ch]').forEach((cb) => {
            cb.addEventListener('change', () => {
                estado.config.dmxCanais = estado.config.dmxCanais || {};
                estado.config.dmxCanais[cb.dataset.dmxCh] = cb.checked;
                salvarStorage();
                aplicarCanaisEBlackoutDMX();
            });
        });
        // (antes este bind estava aninhado no callback dos canais e só era registrado após mexer num canal)
        if ($('#dmx-auto-move')) {
            dmxAutoMove = Boolean(estado.config?.dmxAutoMove);
            $('#dmx-auto-move').checked = dmxAutoMove;
            $('#dmx-auto-move').addEventListener('change', (e) => {
                dmxAutoMove = e.target.checked;
                estado.config.dmxAutoMove = dmxAutoMove;
                salvarStorage();
                mostrarToast(dmxAutoMove ? 'Holofotes em movimento automático.' : 'Holofotes no controle manual (A/D e R/F).');
            });
        }
        if ($('#dmx-sl-bo-fade')) {
            $('#dmx-sl-bo-fade').addEventListener('input', (e) => {
                estado.config.boFade = Number(e.target.value);
                salvarStorage();
                aplicarCanaisEBlackoutDMX();
            });
        }
        if ($('#dmx-sl-bo-lvl')) {
            $('#dmx-sl-bo-lvl').addEventListener('input', (e) => {
                estado.config.boLevel = Number(e.target.value);
                salvarStorage();
                aplicarCanaisEBlackoutDMX();
            });
        }
        aplicarCanaisEBlackoutDMX();

        if ($('#dmx-ir-mic-cfg')) {
            $('#dmx-ir-mic-cfg').addEventListener('click', () => {
                window.abrirControladoraDMX(false);
                entrarNaSecao(estado.secao, 'configuracoes');
            });
        }

        // === MOTOR 3D GLOBAL & TILT INTERATIVO ===
        const stageCamera = $('#stage-3d-camera');
        const fsPortrait = $('#fs-portrait-wrap');
        const fsPortraitImg = $('.fs-portrait-img');
        const fsDot = $('#fs-cursor-dot');
        const fsLeft = $('.fs-giant-word.fs-left');
        const fsRight = $('.fs-giant-word.fs-right');

        let targetMX = 0;
        let targetMY = 0;
        let currMX = 0;
        let currMY = 0;

        const atualizarAlvoMouse = (clientX, clientY) => {
            if (estado.modoDesempenho) return;
            targetMX = Math.max(-0.5, Math.min(0.5, (clientX / window.innerWidth) - 0.5));
            targetMY = Math.max(-0.5, Math.min(0.5, (clientY / window.innerHeight) - 0.5));
            if (fsDot && telaLogin && !telaLogin.classList.contains('oculto')) {
                fsDot.style.left = `${clientX}px`;
                fsDot.style.top = `${clientY}px`;
            }
        };

        document.addEventListener('mousemove', (e) => atualizarAlvoMouse(e.clientX, e.clientY), { passive: true });
        document.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches[0]) atualizarAlvoMouse(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });
        document.addEventListener('mouseleave', () => { targetMX = 0; targetMY = 0; });

        let palcoCamAnterior = '';
        function animarPalco3D() {
            // Na Vitrola o palco/galeria estão em display:none: não gasta frame com eles
            if (!estado.modoDesempenho && !document.body.classList.contains('modo-vitrola-3d')) {
                currMX += (targetMX - currMX) * 0.1;
                currMY += (targetMY - currMY) * 0.1;

                if (stageCamera) {
                    const camY = (currMX * 12).toFixed(2);
                    const camX = (-currMY * 9).toFixed(2);
                    const camT = `rotateY(${camY}deg) rotateX(${camX}deg)`;
                    if (camT !== palcoCamAnterior) { palcoCamAnterior = camT; stageCamera.style.transform = camT; }
                }

                if (telaLogin && !telaLogin.classList.contains('oculto')) {
                    if (fsPortrait) {
                        const tx = (currMX * 115).toFixed(1);
                        const ty = (currMY * 78).toFixed(1);
                        const ry = (currMX * 34).toFixed(2);
                        const rx = (-currMY * 26).toFixed(2);
                        const rz = (currMX * 6).toFixed(2);
                        fsPortrait.style.transform = `perspective(1050px) translate3d(${tx}px, ${ty}px, 42px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg)`;
                    }
                    if (fsPortraitImg) {
                        const ix = (-currMX * 26).toFixed(1);
                        const iy = (-currMY * 20).toFixed(1);
                        fsPortraitImg.style.transform = `scale(1.12) translate3d(${ix}px, ${iy}px, 0)`;
                    }
                    if (fsLeft) fsLeft.style.transform = `translate3d(${(-currMX * 42).toFixed(1)}px, ${(-currMY * 22).toFixed(1)}px, 60px)`;
                    if (fsRight) fsRight.style.transform = `translate3d(${(currMX * 42).toFixed(1)}px, ${(currMY * 22).toFixed(1)}px, 60px)`;
                }
            }
            requestAnimationFrame(animarPalco3D);
        }
        requestAnimationFrame(animarPalco3D);

        const TILT_SELECTOR = '.trello-card, .card, .highlight-card, .artista-card, .wiki-card, .perfil-tile';
        let cardTiltAtual = null;
        document.addEventListener('pointermove', (e) => {
            if (estado.modoDesempenho || (estado.config && estado.config.tilt3D === false)) return;
            const alvo = e.target && e.target.closest ? e.target.closest(TILT_SELECTOR) : null;
            if (cardTiltAtual && cardTiltAtual !== alvo) {
                cardTiltAtual.style.transform = '';
                cardTiltAtual.classList.remove('tilt-3d-active');
                cardTiltAtual = null;
            }
            if (!alvo) return;
            if (e.target.matches('input, textarea, select')) return;
            cardTiltAtual = alvo;
            const r = alvo.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            const rx = ((0.5 - py) * 7.5).toFixed(2);
            const ry = ((px - 0.5) * 9).toFixed(2);
            alvo.classList.add('tilt-3d-active');
            alvo.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
            alvo.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
            alvo.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`;
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            if (cardTiltAtual) {
                cardTiltAtual.style.transform = '';
                cardTiltAtual.classList.remove('tilt-3d-active');
                cardTiltAtual = null;
            }
        });

        const appMainObsEl = $('#app-main');
        if (appMainObsEl && typeof MutationObserver !== 'undefined') {
            let enterTimer = null;
            const obs3D = new MutationObserver(() => {
                if (estado.modoDesempenho) return;
                clearTimeout(enterTimer);
                appMainObsEl.classList.remove('anim-3d-enter');
                void appMainObsEl.offsetWidth;
                appMainObsEl.classList.add('anim-3d-enter');
                enterTimer = setTimeout(() => appMainObsEl.classList.remove('anim-3d-enter'), 520);
            });
            obs3D.observe(appMainObsEl, { childList: true });
        }

        aplicarModoDesempenho();

        aplicarAparencia();
        atualizarRelogio();
        setInterval(atualizarRelogio, 30000);
        atualizarStatusNotif();

        // Registra Service Worker real quando rodando em localserver / HTTPS
        if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.__FM_SINGLE_FILE__) {
            navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
        }
        let deferredInstallPrompt = null;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredInstallPrompt = e;
            const btnPwa = $('#btn-pwa-info');
            if (btnPwa) btnPwa.innerHTML = '<span>Instalar App JamLife (PWA)</span>';
        });
        window.instalarPwaJamLife = async () => {
            if (!deferredInstallPrompt) return false;
            deferredInstallPrompt.prompt();
            const res = await deferredInstallPrompt.userChoice;
            deferredInstallPrompt = null;
            if (res && res.outcome === 'accepted') mostrarToast('JamLife instalado no seu aparelho!');
            return true;
        };
    }

    inicializarEventosFixos();
})();
