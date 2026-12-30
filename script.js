document.addEventListener('DOMContentLoaded', async () => {

    // ===================================================
    // HERO SLIDER DINAMICO (NEWS, AVVISI & IN EVIDENZA)
    // ===================================================
    const heroSlides = [
        {
            title: 'Riscopri le radici,',
            accentTitle: 'accendi il futuro.',
            description: 'Un gruppo di giovani uniti dalla passione per Torre di Ruggiero. Rianimiamo la nostra storia, la cultura e le tradizioni nel cuore delle Serre Calabresi.',
            bgImage: 'sfondo-torre.jpg',
            bgFit: 'cover',
            bgPosition: 'center center',
            sideImage: '',
            textAlign: 'left',
            overlay: 'standard',
            primaryBtn: { text: 'Prossimo Evento', href: '#cinema-evento', icon: 'fa-film' },
            secondaryBtn: { text: 'Esplora Torre', href: '#territorio', icon: 'fa-compass' },
            stats: []
        },
        {
            title: 'Resta sempre aggiornato',
            accentTitle: 'sui nostri eventi.',
            description: 'Scopri tutte le iniziative in programma a Torre di Ruggiero, consulta il calendario completo e sfoglia gli album fotografici dei momenti vissuti insieme.',
            bgImage: 'programma natale.JPG',
            bgFit: 'cover',
            bgPosition: 'center center',
            sideImage: 'programma natale.JPG',
            textAlign: 'left',
            overlay: 'strong',
            primaryBtn: { text: 'Vai agli Eventi', href: '#cinema-evento', icon: 'fa-calendar-days' },
            secondaryBtn: { text: 'Sfoglia Galleria', href: '#galleria', icon: 'fa-images' },
            stats: []
        },
        {
            title: 'Hai un’idea o vuoi',
            accentTitle: 'sostenere il borgo?',
            description: 'Uno spazio sempre aggiornato per le comunicazioni della Pro Loco. Scrivici per proporre nuove iniziative o diventare partner ufficiale.',
            bgImage: 'cavallo.jpg',
            bgFit: 'cover',
            bgPosition: 'top center',
            sideImage: '',
            textAlign: 'left',
            overlay: 'standard',
            primaryBtn: { text: 'Scrivici Ora', href: '#contatti', icon: 'fa-envelope' },
            secondaryBtn: { text: 'Area Sponsor', href: '#sponsor', icon: 'fa-handshake-angle' },
            stats: []
        }
    ];

    const heroSection = document.getElementById('hero');
    const heroTrack = document.getElementById('hero-slides-track');
    const heroDotsEl = document.getElementById('hero-slider-dots');
    const heroPrevBtn = document.getElementById('hero-prev-slide');
    const heroNextBtn = document.getElementById('hero-next-slide');

    let currentHeroIdx = 0;
    let heroAutoplayTimer = null;
    const HERO_INTERVAL_MS = 6000;

    function renderHeroSlider() {
        if (!heroTrack || heroSlides.length === 0) return;

        heroTrack.innerHTML = heroSlides.map((slide, idx) => {
            const fitMode = slide.bgFit === 'contain' ? 'contain' : 'cover';
            const bgPos = slide.bgPosition || 'center center';
            const alignMode = ['left', 'center', 'right'].includes(slide.textAlign) ? slide.textAlign : 'left';
            const overlayMode = ['standard', 'strong', 'soft'].includes(slide.overlay) ? slide.overlay : 'standard';
            const hasSideImg = Boolean(slide.sideImage && slide.sideImage.trim() !== '');

            const statsHtml = Array.isArray(slide.stats) && slide.stats.length > 0
                ? `<div class="hero-stats">
                    ${slide.stats.map(st => `
                        <div class="stat-card">
                            <span class="stat-num">${st.num}</span>
                            <span class="stat-label">${st.label}</span>
                        </div>
                    `).join('')}
                   </div>`
                : '';

            const primaryHtml = slide.primaryBtn
                ? `<a href="${slide.primaryBtn.href}" class="btn btn-primary"><i class="fa-solid ${slide.primaryBtn.icon || 'fa-arrow-right'}"></i> ${slide.primaryBtn.text}</a>`
                : '';

            const secondaryHtml = slide.secondaryBtn
                ? `<a href="${slide.secondaryBtn.href}" class="btn btn-outline"><i class="fa-solid ${slide.secondaryBtn.icon || 'fa-circle-info'}"></i> ${slide.secondaryBtn.text}</a>`
                : '';

            const blurLayerHtml = (fitMode === 'contain' || hasSideImg)
                ? `<div class="hero-slide-blur-backdrop" style="background-image: url('${slide.bgImage}'); background-position: ${bgPos};"></div>`
                : '';

            const sideImageHtml = hasSideImg
                ? `<div class="hero-side-media">
                       <div class="hero-side-card">
                           <img src="${slide.sideImage}" alt="${slide.title}">
                       </div>
                   </div>`
                : '';

            return `
                <div class="hero-slide fit-${fitMode} align-${alignMode} overlay-${overlayMode} ${hasSideImg ? 'has-side-media' : ''} ${idx === currentHeroIdx ? 'active' : ''}" data-hero-index="${idx}">
                    ${blurLayerHtml}
                    <div class="hero-slide-bg" style="background-image: url('${slide.bgImage}'); background-position: ${bgPos};"></div>
                    <div class="hero-overlay"></div>
                    <div class="container hero-content ${hasSideImg ? 'hero-split-layout' : ''}">
                        <div class="hero-text-col">
                            ${slide.badge ? `<span class="hero-slide-badge"><i class="fa-solid fa-bolt"></i> ${slide.badge}</span>` : ''}
                            <h1 class="hero-title">
                                ${slide.title}<br>
                                <span class="accent-text">${slide.accentTitle}</span>
                            </h1>
                            <p class="hero-desc">${slide.description}</p>
                            <div class="hero-buttons">
                                ${primaryHtml}
                                ${secondaryHtml}
                            </div>
                            ${statsHtml}
                        </div>
                        ${sideImageHtml}
                    </div>
                </div>
            `;
        }).join('');

        if (heroDotsEl) {
            heroDotsEl.innerHTML = heroSlides.map((_, idx) => `
                <button type="button" class="hero-dot ${idx === currentHeroIdx ? 'active' : ''}" data-hero-dot="${idx}" aria-label="Vai alla slide ${idx + 1}"></button>
            `).join('');

            heroDotsEl.querySelectorAll('.hero-dot').forEach(dot => {
                dot.addEventListener('click', () => {
                    const target = parseInt(dot.getAttribute('data-hero-dot'), 10);
                    if (!isNaN(target)) {
                        goToHeroSlide(target);
                        restartHeroAutoplay();
                    }
                });
            });
        }

        if (heroPrevBtn) heroPrevBtn.style.display = heroSlides.length > 1 ? '' : 'none';
        if (heroNextBtn) heroNextBtn.style.display = heroSlides.length > 1 ? '' : 'none';
        if (heroDotsEl) heroDotsEl.style.display = heroSlides.length > 1 ? 'flex' : 'none';
    }

    function goToHeroSlide(index) {
        if (!heroTrack || heroSlides.length === 0) return;
        currentHeroIdx = (index + heroSlides.length) % heroSlides.length;

        const slides = heroTrack.querySelectorAll('.hero-slide');
        slides.forEach((s, i) => {
            s.classList.remove('active');
            if (i === currentHeroIdx) {
                s.querySelectorAll('.hero-slide-badge, .hero-title, .hero-desc, .hero-buttons, .stat-card, .hero-side-card').forEach(el => {
                    el.style.animation = 'none';
                    void el.offsetWidth;
                    el.style.animation = '';
                });
                void s.offsetWidth;
                s.classList.add('active');
            }
        });

        if (heroDotsEl) {
            heroDotsEl.querySelectorAll('.hero-dot').forEach((d, i) => {
                d.classList.toggle('active', i === currentHeroIdx);
            });
        }
    }

    function startHeroAutoplay() {
        stopHeroAutoplay();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (heroSlides.length > 1) {
            heroAutoplayTimer = setInterval(() => {
                goToHeroSlide(currentHeroIdx + 1);
            }, HERO_INTERVAL_MS);
        }
    }

    function stopHeroAutoplay() {
        if (heroAutoplayTimer) {
            clearInterval(heroAutoplayTimer);
            heroAutoplayTimer = null;
        }
    }

    function restartHeroAutoplay() {
        startHeroAutoplay();
    }

    renderHeroSlider();
    startHeroAutoplay();

    if (heroPrevBtn) {
        heroPrevBtn.addEventListener('click', () => {
            goToHeroSlide(currentHeroIdx - 1);
            restartHeroAutoplay();
        });
    }

    if (heroNextBtn) {
        heroNextBtn.addEventListener('click', () => {
            goToHeroSlide(currentHeroIdx + 1);
            restartHeroAutoplay();
        });
    }

    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopHeroAutoplay);
        heroSection.addEventListener('mouseleave', startHeroAutoplay);

        let heroTouchStartX = 0;
        heroSection.addEventListener('touchstart', (e) => {
            heroTouchStartX = e.changedTouches[0].screenX;
            stopHeroAutoplay();
        }, { passive: true });

        heroSection.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - heroTouchStartX;
            if (diff < -45) {
                goToHeroSlide(currentHeroIdx + 1);
            } else if (diff > 45) {
                goToHeroSlide(currentHeroIdx - 1);
            }
            startHeroAutoplay();
        }, { passive: true });
    }

    // ===================================================
    // HELPER FORMATTAZIONE E ORDINAMENTO DATE (ITALIANO)
    // ===================================================
    function formatItalianDate(dateStr, { includeWeekday = true, fallback = '' } = {}) {
        if (!dateStr) return fallback;
        const clean = String(dateStr).trim();
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean);
        if (!match) return clean;

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const dateObj = new Date(year, month - 1, day);
        if (isNaN(dateObj.getTime())) return clean;

        const opts = includeWeekday
            ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
            : { day: 'numeric', month: 'long', year: 'numeric' };

        const formatted = dateObj.toLocaleDateString('it-IT', opts);
        return formatted.replace(/(^|\s)\S/g, ch => ch.toUpperCase());
    }

    function parseItalianDateValue(dateStr) {
        if (!dateStr) return 0;
        const clean = String(dateStr).trim();

        const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean);
        if (iso) {
            return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])).getTime();
        }

        const months = {
            gennaio: 0, febbraio: 1, marzo: 2, aprile: 3, maggio: 4, giugno: 5,
            luglio: 6, agosto: 7, settembre: 8, ottobre: 9, novembre: 10, dicembre: 11
        };
        const match = /(\d{1,2})\s+([a-zàèéìòù]+)\s+(\d{4})/i.exec(clean);
        if (match) {
            const day = Number(match[1]);
            const month = months[match[2].toLowerCase()];
            const year = Number(match[3]);
            if (month !== undefined) {
                return new Date(year, month, day).getTime();
            }
        }

        const parsed = Date.parse(clean);
        return isNaN(parsed) ? 0 : parsed;
    }

    function normalizeTitleKey(title) {
        return String(title || '')
            .toLowerCase()
            .replace(/’/g, "'").replace(/”/g, '"')
            .replace(/[-–—:•]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // ===================================================
    // ELENCO DEGLI EVENTI DELLA PRO LOCO
    // ===================================================
    const eventsList = [
        {
            id: 'cinetorre-mammamia',
            title: 'CineTorre: Mamma mia!',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-10-09',
            dateDisplay: 'Venerdì 9 Ottobre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale Località Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e bambini',
            description: 'Inauguriamo la nuova stagione di eventi. Portiamo il cinema in sala per stare insieme, ridere ed emozionarci nel cuore del borgo.',
            posterImage: 'cinetorre.jpg',
            posterFallback: 'cinetorre.png'
        },
        {
            id: 'cinetorre-qualunquemente',
            title: 'CineTorre: Qualunquemente',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-10-16',
            dateDisplay: 'Venerdì 16 Ottobre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'Nuova serata cinema con la proiezione del film "Qualunquemente". Cetto La Qualunque, un politico corrotto disposto a tutto pur di vincere le elezioni!',
            posterImage: 'Qualunquemente.jpg',
            posterFallback: 'qualunquemente.jpg'
        },
        {
            id: 'cinetorre-gran-torino',
            title: 'CineTorre: Gran Torino',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-10-23',
            dateDisplay: 'Venerdì 23 Ottobre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'Un veterano burbero, una leggendaria auto del ’72 e un quartiere in continuo cambiamento. Gran Torino è un capolavoro intenso e commovente sul superamento dei pregiudizi, amicizia e grande cinema.',
            posterImage: 'gran-torino.jpg',
            posterFallback: 'gran-torino.png'
        },
        {
            id: 'torreween-party-2026',
            title: 'Torreween Party 2026',
            subtitle: 'Festa di Halloween & Comunità',
            dateStr: '2026-10-31',
            dateDisplay: 'Sabato 31 Ottobre 2026',
            time: 'Ore 15:30',
            location: 'Ritrovo Loc. San Sebastiano → Piazza del Popolo',
            audience: 'Grandi e piccini rigorosamente tutti travestiti!',
            description: 'Festeggiamo insieme il giorno più spaventoso dell\'anno! Spaventosa sfilata in maschera tra le vie del paese e arrivo in Piazza del Popolo con merenda per tutti, animazione, giochi e angolo foto a tema. In caso di maltempo, la festa si svolgerà presso la Sala Consiliare.',
            posterImage: 'torreween.jpg',
            posterFallback: 'torreween.png'
        },
        {
            id: 'cinetorre-ghosts-of-the-abyss',
            title: 'CineTorre: Ghosts of the Abyss',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-10-30',
            dateDisplay: 'Venerdì 30 Ottobre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'Profondità abissali, tecnologia 3D e il mito del Titanic come non l\'avete mai visto. James Cameron ci riporta a 4.000 metri sotto il mare: un viaggio spettacolare tra storia e mistero.',
            posterImage: 'ghosts.jpg',
            posterFallback: 'ghosts.jpg'
        },
        {
            id: 'cinetorre-quasi amici',
            title: 'CineTorre: Quasi Amici',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-11-06',
            dateDisplay: 'Venerdì 6 Novembre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'Un miliardario paralizzato, un badante imprevedibile e un amicizia fuori dagli schemi che cambia tutto. Tra risate irrefrenabili e pura emozione, Quasi Amici racconta la travolgente storia vera che ha conquistato il mondo. Venite a viverla con noi sul grande schermo: il sorriso è garantito!',
            posterImage: 'quasi-amici.JPG',
            posterFallback: 'quasi-amici.JPG'
        },
        {
            id: 'san-martino-2026',
            title: 'San Martino 2026',
            subtitle: 'Festa di San Martino & Comunità',
            dateStr: '2026-11-14',
            dateDisplay: 'Sabato 14 Novembre 2026',
            time: 'Ore 19.30 (Ingresso Libero)',
            location: 'Piazza del Popolo',
            audience: 'Aperto a tutti: bambini, giovani e famiglie',
            description: 'Unisciti a noi per una degustazione all insegna della tradizione e del buon cibo! La partecipazione prevede un piccolo contributo a sostegno delle iniziative della Pro Loco, un aiuto concreto per portare avanti i nostri progetti per Torre di Ruggiero.',
            posterImage: 'san-martino.JPG',
            posterFallback: 'san-martino.JPG'
        },
        {
            id: 'CineTorre-Inception',
            title: 'CineTorre: Inception',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-11-13',
            dateDisplay: 'Venerdì 13 Novembre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'E se qualcuno potesse entrare nei tuoi sogni e manipolare la tua realtà? Cobb ruba i segreti più nascosti direttamente dalla mente umana. Per riprendersi la sua vita dovrà compiere l impossibile: non rubare un idea, ma piantarne una. Tra mondi che si piegano e sfrecciate nel subconscio, Inception vi terrà incollati alla poltrona!',
            posterImage: 'inception.JPG',
            posterFallback: 'inception.JPG'
        },
        {
            id: 'CineTorre-violinista',
            title: 'CineTorre: Il Violinista del Diavolo',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-11-20',
            dateDisplay: 'Venerdì 20 Novembre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'Un uomo capace di incantare il mondo con un solo tocco delle corde, ma prigioniero del suo stesso genio. Il Violinista del Diavolo racconta la vita straordinaria e appassionante di Niccolò Paganini: l artista ribelle che ha trasformato la musica per sempre, tra teatri in delirio, ombre misteriose e un amore puro che proverà a salvargli l anima. Un film intenso, elegante e travolgente!',
            posterImage: 'violinista.JPG',
            posterFallback: 'violinista.JPG'
        },
        {
            id: 'CineTorre-troisi',
            title: 'CineTorre: Non ci resta che piangere',
            subtitle: 'Cinema & Comunità',
            dateStr: '2026-11-27',
            dateDisplay: 'Venerdì 27 Novembre 2026',
            time: 'Ore 21:00 (Ingresso Libero)',
            location: 'Centro Policulturale – Loc. Paolello',
            audience: 'Aperto a tutti: giovani, famiglie e appassionati di cinema',
            description: 'Due amici per caso, un temporale improvviso e un salto indietro nel tempo fino al 1492! In Non ci resta che piangere, gli irresistibili Massimo Troisi e Roberto Benigni si ritrovano spaesati nel Medioevo tra dogane assurde ("Chi siete? Cosa portate? Un fiorino!"), locande di altri tempi e la folle corsa per fermare Cristoforo Colombo. Una commedia geniale e piena di tenerezza che conquista a ogni visione: impossibile non ridere di cuore!',
            posterImage: 'troisi.jpeg',
            posterFallback: 'troisi.jpeg'
        },
        {
            id: 'immacolata',
            title: 'Festa dell Immacolata',
            subtitle: 'Tradizione & Comunità',
            dateStr: '2026-12-08',
            dateDisplay: 'Martedi 8 Dicembre 2026',
            time: 'Ore 18.30 (Ingresso Libero)',
            location: 'Piazza Immacolata',
            audience: 'Aperto a tutti: bambini, giovani e famiglie',
            description: 'Unisciti a noi per una degustazione all insegna della tradizione! La partecipazione prevede un offerta libera a sostegno delle iniziative della Pro Loco, un aiuto concreto per portare avanti i nostri progetti per Torre di Ruggiero',
            posterImage: 'immacolata.jpeg',
            posterFallback: 'immacolata.jpeg'
        },
        {
            id: 'santa-lucia',
            title: 'Zeppolata di Santa Lucia',
            subtitle: 'Tradizione & Comunità',
            dateStr: '2026-12-12',
            dateDisplay: 'Sabato 12 Dicembre 2026',
            time: 'Ore 18.30 (Ingresso Libero)',
            location: 'Piazza del Popolo',
            audience: 'Aperto a tutti: bambini, giovani e famiglie',
            description: 'Il 12 dicembre 2026 ci ritroviamo a Torre di Ruggiero per la Zeppolata di Santa Lucia: un pomeriggio di fede, tradizione e profumo di zeppole in piazza. Tra la processione, la Santa Messa e la serata in Piazza del Popolo, è il momento perfetto per stare insieme e scaldare l atmosfera di dicembre',
            posterImage: 'santa-lucia.jpg',
            posterFallback: 'santa-lucia.jpg'
        },
        {
            id: 'libro',
            title: 'Lettura Teatrale',
            subtitle: 'Cultura & Interesse',
            dateStr: '2026-12-23',
            dateDisplay: 'Mercoledi 23 Dicembre 2026',
            time: 'Ore 16.30 (Ingresso Libero)',
            location: 'Sala Consiliare',
            audience: 'Aperto a tutti: bambini, giovani e famiglie',
            description: 'Il 23 dicembre 2026 ci ritroviamo a Torre di Ruggiero per un pomeriggio di lettura e cultura di un Libro',
            posterImage: 'libro.webp',
            posterFallback: 'libro.webp'
        }
    ];

    const seasonProgram = {
        title: 'Programma Natale a Torre',
        image: 'programma natale.JPG',
        imageFallback: 'programma natale.JPG',
        description: 'La Pro-Loco e il Comune di Torre di Ruggiero, presenta il programma di Natale a Torre! Scopri tutti gli appuntamenti che ci accompagneranno in queste feste e preparati a vivere la magia insieme a noi! Ti aspettiamo a Torre di Ruggiero!'
    };

    // ===================================================
    // RENDER AUTOMATICO: EVENTI ATTIVI vs EVENTI PASSATI
    // ===================================================
    let upcomingEvents = [];
    let currentEventIndex = 0;

    function renderEvents() {
        const spotlightContainer = document.getElementById('spotlight-container');
        const pastEventsWrap = document.getElementById('past-events-wrap');
        const pastEventsGrid = document.getElementById('past-events-grid');

        if (!spotlightContainer) return;

        const now = new Date();
        const todayDateOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        upcomingEvents = [];
        const pastEvents = [];

        eventsList.forEach(event => {
            const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(event.dateStr || ''));
            const eventDate = match
                ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
                : new Date(2099, 0, 1);

            if (eventDate >= todayDateOnly) {
                upcomingEvents.push(event);
            } else {
                pastEvents.push(event);
            }
        });

        upcomingEvents.sort((a, b) => parseItalianDateValue(a.dateStr) - parseItalianDateValue(b.dateStr));
        pastEvents.sort((a, b) => parseItalianDateValue(b.dateStr) - parseItalianDateValue(a.dateStr));

        if (upcomingEvents.length > 0) {
            if (currentEventIndex >= upcomingEvents.length) {
                currentEventIndex = 0;
            }
            updateSpotlightCard();
        } else {
            spotlightContainer.innerHTML = `
                <div class="spotlight-empty" style="text-align: center; padding: 44px 20px;">
                    <div style="width: 64px; height: 64px; background: #fff7ed; color: #ea580c; border-radius: 18px; display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; margin-bottom: 18px; box-shadow: 0 4px 14px rgba(234, 88, 12, 0.15);">
                        <i class="fa-solid fa-film"></i>
                    </div>
                    <h3 style="font-size: 1.75rem; font-weight: 800; color: #0f172a; margin-bottom: 10px;">In attesa dei prossimi eventi...</h3>
                    <p style="color: #64748b; font-size: 1.02rem; max-width: 580px; margin: 0 auto 26px; line-height: 1.6;">
                        Stiamo definendo il calendario delle prossime iniziative nel borgo. Nel frattempo, consulta il nostro Programma Natale e seguici sui canali ufficiali!
                    </p>
                    <div class="spotlight-actions" style="display: flex; justify-content: center; align-items: center; gap: 14px; flex-wrap: wrap;">
                        <button type="button" class="btn btn-gold" id="btn-view-program-empty" style="padding: 12px 24px; font-weight: 700; display: inline-flex; align-items: center; gap: 8px; font-size: 0.95rem;">
                            <i class="fa-solid fa-calendar-days"></i> Programma Natale
                        </button>
                        <div style="display: inline-flex; align-items: center; gap: 12px;">
                            <a href="https://whatsapp.com/channel/0029Vb8dpYq5K3zN9giYi612" target="_blank" rel="noopener noreferrer" title="Canale WhatsApp" aria-label="WhatsApp" style="width: 44px; height: 44px; border-radius: 50%; background: #25d366; color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-size: 1.35rem; text-decoration: none; box-shadow: 0 4px 12px rgba(37, 211, 102, 0.35);">
                                <i class="fa-brands fa-whatsapp"></i>
                            </a>
                            <a href="https://www.instagram.com/proloco_torrediruggiero/" target="_blank" rel="noopener noreferrer" title="Profilo Instagram" aria-label="Instagram" style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-size: 1.35rem; text-decoration: none; box-shadow: 0 4px 12px rgba(220, 39, 67, 0.35);">
                                <i class="fa-brands fa-instagram"></i>
                            </a>
                            <a href="https://www.facebook.com/p/prolocotorrediruggiero-61594633873034/" target="_blank" rel="noopener noreferrer" title="Pagina Facebook" aria-label="Facebook" style="width: 44px; height: 44px; border-radius: 50%; background: #1877f2; color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-size: 1.3rem; text-decoration: none; box-shadow: 0 4px 12px rgba(24, 119, 242, 0.35);">
                                <i class="fa-brands fa-facebook-f"></i>
                            </a>
                        </div>
                    </div>
                </div>
            `;
            const btnViewProgramEmpty = document.getElementById('btn-view-program-empty');
            if (btnViewProgramEmpty) {
                btnViewProgramEmpty.addEventListener('click', openProgramModal);
            }
        }

        if (pastEvents.length > 0 && pastEventsWrap && pastEventsGrid) {
            pastEventsWrap.style.display = 'block';
            const showAll = pastEventsWrap.dataset.expanded === 'true';
            const visiblePast = showAll ? pastEvents : pastEvents.slice(0, 4);

            pastEventsGrid.innerHTML = visiblePast.map(evt => `
                <div class="past-event-card">
                    <div class="past-event-thumb">
                        <span class="past-badge-closed"><i class="fa-solid fa-check"></i> Concluso</span>
                        <img src="${evt.posterImage}" alt="${evt.title}" onerror="this.onerror=null; this.src='${evt.posterFallback}';">
                    </div>
                    <div class="past-event-body">
                        <span class="past-event-date">${evt.dateDisplay}</span>
                        <h4>${evt.title}</h4>
                        <p>${evt.description}</p>
                    </div>
                </div>
            `).join('');

            let toggleWrap = document.getElementById('past-events-toggle-wrap');
            if (!toggleWrap) {
                toggleWrap = document.createElement('div');
                toggleWrap.id = 'past-events-toggle-wrap';
                toggleWrap.style.cssText = 'text-align: center; margin-top: 18px;';
                pastEventsWrap.appendChild(toggleWrap);
            }

            if (pastEvents.length > 4) {
                toggleWrap.style.display = 'block';
                toggleWrap.innerHTML = `
                    <button type="button" id="btn-toggle-past-events" class="btn btn-outline-dark" style="padding: 9px 18px; min-height: 40px; font-size: 0.85rem;">
                        ${showAll ? 'Mostra meno eventi' : `Mostra tutti (${pastEvents.length})`}
                    </button>
                `;
                const btnToggle = document.getElementById('btn-toggle-past-events');
                if (btnToggle) {
                    btnToggle.onclick = () => {
                        pastEventsWrap.dataset.expanded = showAll ? 'false' : 'true';
                        renderEvents();
                    };
                }
            } else {
                toggleWrap.style.display = 'none';
            }
        } else if (pastEventsWrap) {
            pastEventsWrap.style.display = 'none';
        }
    }

    function updateSpotlightCard() {
        const spotlightContainer = document.getElementById('spotlight-container');
        if (!spotlightContainer || upcomingEvents.length === 0) return;

        const currentEvent = upcomingEvents[currentEventIndex];
        const total = upcomingEvents.length;

        const sliderControlsHtml = total > 1
            ? `
                <div class="events-slider-header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
                    <div class="spotlight-tag" style="margin-bottom: 0;">
                        <i class="fa-solid fa-bullhorn"></i> In programma • ${currentEvent.dateDisplay}
                    </div>
                    <div class="events-slider-nav" style="display: inline-flex; align-items: center; gap: 10px;">
                        <span style="font-size: 0.85rem; font-weight: 700; color: #64748b; margin-right: 4px;">Evento ${currentEventIndex + 1} di ${total}</span>
                        <button type="button" id="prev-event-btn" class="slider-arrow-btn" aria-label="Evento precedente" style="width: 38px; height: 38px; border-radius: 50%; background: #ffffff; border: 1.5px solid #cbd5e1; color: #0f172a; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; font-size: 0.95rem;">
                            <i class="fa-solid fa-chevron-left"></i>
                        </button>
                        <button type="button" id="next-event-btn" class="slider-arrow-btn" aria-label="Prossimo evento" style="width: 38px; height: 38px; border-radius: 50%; background: #ffffff; border: 1.5px solid #cbd5e1; color: #0f172a; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; font-size: 0.95rem;">
                            <i class="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            `
            : `
                <div class="spotlight-tag">
                    <i class="fa-solid fa-bullhorn"></i> In programma • ${currentEvent.dateDisplay}
                </div>
            `;

        const dotsContainerHtml = total > 1
            ? `
                <div class="slider-dots-wrapper" style="display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 22px;">
                    ${upcomingEvents.map((_, idx) => `
                        <button type="button" class="slider-dot-btn ${idx === currentEventIndex ? 'active' : ''}" data-event-idx="${idx}" aria-label="Vai a evento ${idx + 1}" style="width: ${idx === currentEventIndex ? '28px' : '10px'}; height: 10px; border-radius: 9999px; background: ${idx === currentEventIndex ? '#ea580c' : '#cbd5e1'}; border: none; cursor: pointer; transition: all 0.3s ease; padding: 0;"></button>
                    `).join('')}
                </div>
            `
            : '';

        spotlightContainer.innerHTML = `
            ${sliderControlsHtml}
            <div class="spotlight-grid" id="spotlight-card-content" style="position: relative;">
                <div class="spotlight-image-col">
                    <div class="cinema-poster-frame">
                        <img src="${currentEvent.posterImage}" alt="${currentEvent.title}" class="poster-img" onerror="this.onerror=null; this.src='${currentEvent.posterFallback}';">
                    </div>
                </div>
                <div class="spotlight-content-col">
                    <span class="sub-heading">${currentEvent.subtitle}</span>
                    <h2 class="spotlight-title">${currentEvent.title}</h2>
                    <p class="spotlight-text">${currentEvent.description}</p>
                    <div class="event-details-grid">
                        <div class="detail-item">
                            <i class="fa-solid fa-clock"></i>
                            <div>
                                <strong>Orario d'Inizio</strong>
                                <span>${currentEvent.time}</span>
                            </div>
                        </div>
                        <div class="detail-item">
                            <i class="fa-solid fa-location-dot"></i>
                            <div>
                                <strong>Luogo</strong>
                                <span>${currentEvent.location}</span>
                            </div>
                        </div>
                        <div class="detail-item">
                            <i class="fa-solid fa-users"></i>
                            <div>
                                <strong>Partecipazione</strong>
                                <span>${currentEvent.audience}</span>
                            </div>
                        </div>
                    </div>
                    <div class="spotlight-actions">
                        <button type="button" class="btn btn-gold" id="btn-view-program">
                            <i class="fa-solid fa-calendar-days"></i> Programma Festività
                        </button>
                        <a href="#" class="btn btn-outline-dark" id="share-event-btn">
                            <i class="fa-solid fa-share-nodes"></i> Condividi Evento
                        </a>
                    </div>
                </div>
            </div>
            ${dotsContainerHtml}
        `;

        const btnViewProgram = document.getElementById('btn-view-program');
        if (btnViewProgram) btnViewProgram.addEventListener('click', openProgramModal);

        const prevBtn = document.getElementById('prev-event-btn');
        const nextBtn = document.getElementById('next-event-btn');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentEventIndex = (currentEventIndex - 1 + upcomingEvents.length) % upcomingEvents.length;
                updateSpotlightCard();
                applySiteLanguage(getCurrentLang());
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentEventIndex = (currentEventIndex + 1) % upcomingEvents.length;
                updateSpotlightCard();
                applySiteLanguage(getCurrentLang());
            });
        }

        spotlightContainer.querySelectorAll('.slider-dot-btn').forEach(dot => {
            dot.addEventListener('click', () => {
                const targetIdx = parseInt(dot.getAttribute('data-event-idx'), 10);
                if (!isNaN(targetIdx) && targetIdx !== currentEventIndex) {
                    currentEventIndex = targetIdx;
                    updateSpotlightCard();
                    applySiteLanguage(getCurrentLang());
                }
            });
        });

        const cardStage = document.getElementById('spotlight-card-content');
        if (cardStage && total > 1) {
            let startX = 0;
            cardStage.addEventListener('touchstart', (e) => {
                startX = e.changedTouches[0].screenX;
            }, { passive: true });

            cardStage.addEventListener('touchend', (e) => {
                const diff = e.changedTouches[0].screenX - startX;
                if (diff < -45) {
                    currentEventIndex = (currentEventIndex + 1) % upcomingEvents.length;
                    updateSpotlightCard();
                    applySiteLanguage(getCurrentLang());
                } else if (diff > 45) {
                    currentEventIndex = (currentEventIndex - 1 + upcomingEvents.length) % upcomingEvents.length;
                    updateSpotlightCard();
                    applySiteLanguage(getCurrentLang());
                }
            }, { passive: true });
        }

        const shareBtn = document.getElementById('share-event-btn');
        if (shareBtn) {
            shareBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (navigator.share) {
                    navigator.share({
                        title: `${currentEvent.title} - Pro Loco Torre di Ruggiero`,
                        text: `${currentEvent.title} a Torre di Ruggiero: ${currentEvent.dateDisplay} alle ${currentEvent.time}!`,
                        url: window.location.href
                    }).catch(() => {});
                } else if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href).catch(() => {});
                    alert(getCurrentLang() === 'en' ? 'Event link copied!' : 'Link evento copiato negli appunti!');
                }
            });
        }
    }

    renderEvents();

    // ===================================================
    // MODAL PROGRAMMA GENERALE CINETORRE
    // ===================================================
    let programModal = document.getElementById('modal-programma-cinetorre');
    if (!programModal) {
        programModal = document.createElement('div');
        programModal.id = 'modal-programma-cinetorre';
        programModal.className = 'history-modal-overlay';
        programModal.setAttribute('aria-hidden', 'true');
        programModal.innerHTML = `
            <div class="history-modal-container" style="max-width: 640px; will-change: transform;">
                <button class="history-modal-close" id="program-modal-close" aria-label="Chiudi finestra">&times;</button>
                <div class="history-modal-header" style="padding: 24px 28px 16px;">
                    <span class="h-badge"><i class="fa-solid fa-film"></i> Rassegna Cinema 2026</span>
                    <h2 style="font-size: 1.6rem; margin-top: 4px;">${seasonProgram.title}</h2>
                </div>
                <div class="history-modal-body" style="padding: 20px 28px; text-align: center;">
                    <p style="font-size: 0.96rem; margin-bottom: 18px; text-align: left; line-height: 1.55; color: #475569;">
                        ${seasonProgram.description}
                    </p>
                    <div style="border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--shadow-lg); background: #071321; margin: 0 auto; max-width: 460px; line-height: 0;">
                        <img src="${seasonProgram.image}" alt="Locandina Programma CineTorre" style="width: 100%; height: auto; max-height: 52vh; object-fit: contain; display: block;" onerror="this.onerror=null; this.src='${seasonProgram.imageFallback}';">
                    </div>
                </div>
                <div class="history-modal-footer" style="padding: 14px 28px; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <a href="${seasonProgram.image}" download="Programma-CineTorre-2026.png" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark" id="btn-download-poster" style="font-size: 0.88rem; padding: 10px 18px;">
                        <i class="fa-solid fa-download"></i> Scarica Locandina
                    </a>
                    <button type="button" class="btn btn-primary" id="program-modal-ok-btn" style="padding: 10px 22px;">Ho capito</button>
                </div>
            </div>
        `;
        document.body.appendChild(programModal);
    }

    function openProgramModal() {
        if (!programModal) return;
        programModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeProgramModal() {
        if (!programModal) return;
        programModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    const programModalClose = document.getElementById('program-modal-close');
    const programModalOkBtn = document.getElementById('program-modal-ok-btn');
    if (programModalClose) programModalClose.addEventListener('click', closeProgramModal);
    if (programModalOkBtn) programModalOkBtn.addEventListener('click', closeProgramModal);
    programModal.addEventListener('click', (e) => {
        if (e.target === programModal) closeProgramModal();
    });

    const btnDownloadPoster = document.getElementById('btn-download-poster');
    if (btnDownloadPoster) {
        btnDownloadPoster.addEventListener('click', async (e) => {
            if (window.location.protocol.startsWith('http')) {
                e.preventDefault();
                try {
                    const response = await fetch(seasonProgram.image);
                    if (!response.ok) throw new Error('File non raggiungibile');
                    const blob = await response.blob();
                    const blobUrl = URL.createObjectURL(blob);
                    const tempLink = document.createElement('a');
                    tempLink.href = blobUrl;
                    tempLink.download = 'Programma-CineTorre-2026.png';
                    document.body.appendChild(tempLink);
                    tempLink.click();
                    document.body.removeChild(tempLink);
                    URL.revokeObjectURL(blobUrl);
                } catch (err) {
                    window.open(seasonProgram.image, '_blank');
                }
            }
        });
    }

    // ===================================================
    // GESTIONE GALLERIA A CARTELLE STILE IPHONE & LIGHTBOX
    // ===================================================
    const DEFAULT_GALLERY_FOLDERS = [
        { id: 'cinetorre-2026', name: 'CineTorre 2026', nameEn: 'CineTorre 2026', icon: 'fa-film' },
        { id: 'natale-a-torre-2026', name: 'Natale a Torre 2026', nameEn: 'Christmas in Torre 2026', icon: 'fa-tree' },
        { id: 'feste-2026', name: 'Feste 2026', nameEn: 'Festivals 2026', icon: 'fa-champagne-glasses' }
    ];

    const CUSTOM_FOLDERS_STORAGE_KEY = 'proloco_gallery_folders_v1';

    function getCustomGalleryFolders() {
        try {
            const raw = localStorage.getItem(CUSTOM_FOLDERS_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (_) {
            return [];
        }
    }

    function getAllGalleryFolders(albums = []) {
        const map = new Map();
        DEFAULT_GALLERY_FOLDERS.forEach(f => map.set(f.id, { ...f }));

        getCustomGalleryFolders().forEach(f => {
            if (!f || !f.id) return;
            map.set(f.id, {
                id: f.id,
                name: f.name || f.id,
                nameEn: f.nameEn || f.name || f.id,
                icon: f.icon || 'fa-folder'
            });
        });

        albums.forEach(a => {
            if (a && a.folder && !map.has(a.folder)) {
                map.set(a.folder, {
                    id: a.folder,
                    name: a.folderLabel || a.folder,
                    nameEn: a.folderLabel || a.folder,
                    icon: 'fa-folder'
                });
            }
        });

        return Array.from(map.values());
    }

    let activeGalleryFolderId = null;

    function getAlbumFolderId(album, foldersList = DEFAULT_GALLERY_FOLDERS) {
        if (album.folder && foldersList.some(f => f.id === album.folder)) {
            return album.folder;
        }
        const t = String(album.title || '').toLowerCase();
        if (t.includes('cinetorre') || t.includes('cinema')) {
            return 'cinetorre-2026';
        }
        if (
            t.includes('natale') ||
            t.includes('immacolata') ||
            t.includes('santa lucia') ||
            t.includes('presepe') ||
            t.includes('befana') ||
            t.includes('capodanno') ||
            t.includes('tombola') ||
            t.includes('lettura teatrale') ||
            t.includes('radica')
        ) {
            return 'natale-a-torre-2026';
        }
        return 'feste-2026';
    }

    const galleryAlbums = [
        {
            id: 'Non ci resta che Piangere',
            title: 'CineTorre - Non ci resta che piangere',
            date: '27 Novembre 2026',
            desc: 'Gli scatti dell ottava e ultima serata di cinema e comunità al Centro Policulturale con la proiezione di Il Violinista del Diavolo. Popcorn, divertimento e grande partecipazione.',
            cover: 'troisi.jpeg',
            photos: ['troisi.jpeg', 'troisi-1.jpeg', 'troisi-2.jpeg', 'troisi-3.jpeg', 'troisi-4.jpeg', 'troisi-5.jpeg', 'troisi-6.jpeg']
        },
        {
            id: 'Violinista',
            title: 'CineTorre - Il Violinista del Diavolo',
            date: '20 Novembre 2026',
            desc: 'Gli scatti della settima serata di cinema e comunità al Centro Policulturale con la proiezione di Il Violinista del Diavolo. Popcorn, divertimento e grande partecipazione.',
            cover: 'violinista.JPG',
            photos: ['violinista.JPG', 'violinista-1.JPG', 'violinista-2.JPG', 'violinista-3.JPG', 'violinista-4.JPG', 'violinista-5.JPG', 'violinista-6.JPG']
        },
        {
            id: 'San-Martino',
            title: 'San Martino 2026',
            date: '14 Novembre 2026',
            desc: 'Gli scatti della prima festa di San Martino a Torre di Ruggiero, piena di divertimento, buon cibo e grande partecipazione.',
            cover: 'san-martino.JPG',
            photos: ['san-martino.JPG', 'san-martino-1.JPG', 'san-martino-2.JPG', 'san-martino-3.JPG', 'san-martino-4.JPG', 'san-martino-5.JPG', 'san-martino-6.JPG', 'san-martino-7.JPG', 'san-martino-8.JPG', 'san-martino-9.JPG', 'san-martino-10.JPG', 'san-martino-11.JPG']
        },
        {
            id: 'cinetorre-inception',
            title: 'CineTorre - Inception',
            date: '13 Novembre 2026',
            desc: 'Gli scatti della sesta serata di cinema e comunità al Centro Policulturale con la proiezione di Inception. Popcorn, divertimento e grande partecipazione.',
            cover: 'inception.JPG',
            photos: ['inception.JPG', 'inception-1.JPG', 'inception-2.JPG', 'inception-4.JPG', 'inception-5.JPG', 'inception-6.JPG']
        },
        {
            id: 'cinetorre-quasi amici',
            title: 'CineTorre - Quasi amici',
            date: '06 Novembre 2026',
            desc: 'Gli scatti della quinta serata di cinema e comunità al Centro Policulturale con la proiezione di Quasi amici. Popcorn, divertimento e grande partecipazione.',
            cover: 'quasi-amici.JPG',
            photos: ['quasi-amici.JPG', 'quasi-amici-1.JPG', 'quasi-amici-2.JPG', 'quasi-amici-3.JPG', 'quasi-amici-4.JPG', 'quasi-amici-5.JPG', 'quasi-amici-6.JPG', 'quasi-amici-7.JPG']
        },
        {
            id: 'Torreween',
            title: 'Torreween Party 2026',
            date: '31 Ottobre 2026',
            desc: 'Gli scatti della prima festa di halloween a Torre di Ruggiero, piena di divertimento e grande partecipazione.',
            cover: 'torreween.jpg',
            photos: ['torreween.jpg', 'Torreween-1.JPG', 'Torreween-2.JPG', 'Torreween-3.JPG', 'Torreween-4.JPG', 'Torreween-5.JPG', 'Torreween-6.JPG', 'Torreween-7.JPG', 'Torreween-8.JPG', 'Torreween-9.JPG', 'Torreween-10.JPG', 'Torreween-11.JPG', 'Torreween-12.JPG', 'Torreween-13.JPG', 'Torreween-14.JPG']
        },
        {
            id: 'cinetorre-ghosts of the abyss',
            title: 'CineTorre - Ghosts of the abyss',
            date: '30 Ottobre 2026',
            desc: 'Gli scatti della quarta serata di cinema e comunità al Centro Policulturale con la proiezione di Ghosts of the abyss. Popcorn, divertimento e grande partecipazione.',
            cover: 'ghosts.jpg',
            photos: ['ghosts.jpg', 'ghosts-1.JPG', 'ghosts-2.JPG', 'ghosts-3.JPG']
        },
        {
            id: 'cinetorre-gran-torino',
            title: 'CineTorre - Gran Torino',
            date: '23 Ottobre 2026',
            desc: 'Gli scatti della terza serata di cinema e comunità al Centro Policulturale con la proiezione di Gran Torino. Popcorn, divertimento e grande partecipazione.',
            cover: 'gran-torino.jpg',
            photos: ['gran-torino.jpg', 'granTorino-1.jpg', 'granTorino-2.jpg', 'granTorino-3.jpg', 'granTorino-4.jpg']
        },
        {
            id: 'cinetorre-qualunquemente',
            title: 'CineTorre - Qualunquemente',
            date: '16 Ottobre 2026',
            desc: 'Le risate e i momenti condivisi durante la seconda serata di CineTorre con la divertentissima proiezione di Qualunquemente al Centro Policulturale!',
            cover: 'Qualunquemente.jpg',
            photos: ['Qualunquemente.jpg', 'qualunquemente-1.jpg', 'qualunquemente-2.jpg', 'qualunquemente-3.jpg', 'qualunquemente-4.jpg', 'qualunquemente-5.jpg', 'qualunquemente-6.jpg', 'qualunquemente-7.jpg']
        },
        {
            id: 'cinetorre-mammamia',
            title: 'CineTorre - Mamma Mia!',
            date: '9 Ottobre 2026',
            desc: 'Gli scatti della prima serata di cinema e comunità al Centro Policulturale con la proiezione di Mamma Mia! Popcorn, divertimento e grande partecipazione.',
            cover: 'cinetorre.jpg',
            photos: ['cinetorre.jpg', 'cinetorre-1.jpg', 'cinetorre-2.jpg', 'cinetorre-3.jpg', 'cinetorre-4.jpg', 'cinetorre-5.jpg', 'cinetorre-6.jpg']
        }
    ];

    const galleryContainer = document.getElementById('gallery-albums-container');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxTitle = document.getElementById('lightbox-album-title');
    const lightboxDate = document.getElementById('lightbox-album-date');
    const lightboxImg = document.getElementById('lightbox-active-img');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxThumbs = document.getElementById('lightbox-thumbnails');
    const lightboxClose = document.getElementById('lightbox-close-btn');
    const lightboxPrev = document.getElementById('lightbox-prev-btn');
    const lightboxNext = document.getElementById('lightbox-next-btn');
    const touchArea = document.getElementById('lightbox-touch-area');

    let currentAlbumPhotos = [];
    let currentPhotoIndex = 0;
    let displayedGalleryAlbums = [];

    function getSortedUniqueGalleryAlbums() {
        const seenTitles = new Set();
        const deduped = [];

        for (const album of galleryAlbums) {
            const key = normalizeTitleKey(album.title);
            if (key && seenTitles.has(key)) continue;
            if (key) seenTitles.add(key);
            deduped.push(album);
        }

        deduped.sort((a, b) => {
            const tsA = parseItalianDateValue(a.rawDate || a.date);
            const tsB = parseItalianDateValue(b.rawDate || b.date);
            if (tsB !== tsA) return tsB - tsA;
            return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
        });

        return deduped;
    }

    function renderGallery() {
        if (!galleryContainer) return;

        displayedGalleryAlbums = getSortedUniqueGalleryAlbums();
        const allFolders = getAllGalleryFolders(displayedGalleryAlbums);
        const isEn = (typeof getCurrentLang === 'function' ? getCurrentLang() : 'it') === 'en';

        // Vista 1: Elenco Cartelle (stile iPhone)
        if (!activeGalleryFolderId) {
            galleryContainer.className = 'gallery-folders-grid';
            galleryContainer.innerHTML = allFolders.map(folder => {
                const albumsInFolder = displayedGalleryAlbums.filter(a => getAlbumFolderId(a, allFolders) === folder.id);
                const totalPhotos = albumsInFolder.reduce((sum, a) => sum + (Array.isArray(a.photos) ? a.photos.length : 0), 0);
                const folderName = isEn ? (folder.nameEn || folder.name) : folder.name;
                const folderIcon = folder.icon || 'fa-folder';

                const tilesHtml = [0, 1, 2, 3].map(i => {
                    const alb = albumsInFolder[i];
                    if (alb) {
                        return `
                            <div class="folder-preview-tile">
                                <img src="${alb.cover}" alt="${alb.title}" onerror="this.onerror=null; this.src='cinetorre.png';">
                            </div>
                        `;
                    }
                    return `
                        <div class="folder-preview-tile empty-tile">
                            <i class="fa-solid ${folderIcon}"></i>
                        </div>
                    `;
                }).join('');

                const albumLabel = albumsInFolder.length === 1
                    ? '1 Album'
                    : `${albumsInFolder.length} Album`;
                const photoLabel = isEn ? `${totalPhotos} Photos` : `${totalPhotos} Foto`;

                return `
                    <div class="gallery-folder-card" data-folder-id="${folder.id}">
                        <div class="folder-preview-box">
                            ${tilesHtml}
                        </div>
                        <div class="folder-card-info">
                            <div>
                                <h3>${folderName}</h3>
                                <span class="folder-card-meta">${albumLabel} • ${photoLabel}</span>
                            </div>
                            <span class="folder-open-icon">
                                <i class="fa-solid fa-chevron-right"></i>
                            </span>
                        </div>
                    </div>
                `;
            }).join('');

            galleryContainer.querySelectorAll('.gallery-folder-card').forEach(card => {
                card.addEventListener('click', () => {
                    activeGalleryFolderId = card.getAttribute('data-folder-id');
                    renderGallery();
                });
            });
            return;
        }

        // Vista 2: Album dentro la cartella selezionata
        const currentFolder = allFolders.find(f => f.id === activeGalleryFolderId) || allFolders[0];
        const folderAlbums = displayedGalleryAlbums.filter(a => getAlbumFolderId(a, allFolders) === currentFolder.id);
        const folderTitle = isEn ? (currentFolder.nameEn || currentFolder.name) : currentFolder.name;
        const folderIcon = currentFolder.icon || 'fa-folder';
        const backText = isEn ? 'Back to folders' : 'Torna alle cartelle';

        galleryContainer.className = 'gallery-albums-grid';
        galleryContainer.innerHTML = `
            <div class="gallery-folder-toolbar">
                <button type="button" class="btn-gallery-back" id="btn-gallery-back">
                    <i class="fa-solid fa-arrow-left"></i> ${backText}
                </button>
                <div class="gallery-folder-active-title">
                    <i class="fa-solid ${folderIcon}"></i>
                    <span>${folderTitle}</span>
                </div>
            </div>
            ${
                folderAlbums.length > 0
                    ? folderAlbums.map(album => `
                        <div class="gallery-album-card" data-album-id="${album.id}">
                            <div class="album-cover-wrap">
                                <span class="album-folder-tag"><i class="fa-solid fa-folder"></i> Album</span>
                                <img src="${album.cover}" alt="${album.title}" class="album-cover-img" onerror="this.onerror=null; this.src='cinetorre.png';">
                                <span class="album-overlay-badge"><i class="fa-solid fa-camera"></i> ${album.photos.length} ${isEn ? 'Photos' : 'Foto'}</span>
                            </div>
                            <div class="album-details">
                                <span class="album-date">${album.date}</span>
                                <h3>${album.title}</h3>
                                <p>${album.desc}</p>
                                <div class="album-open-link">
                                    <span>${isEn ? 'Open album' : 'Sfoglia album'}</span> <i class="fa-solid fa-arrow-right"></i>
                                </div>
                            </div>
                        </div>
                    `).join('')
                    : `
                        <div class="gallery-empty-folder">
                            <i class="fa-solid ${folderIcon}"></i>
                            <p>${isEn ? 'No albums in this folder yet. Photos coming soon!' : 'Nessun album ancora presente in questa cartella. Le foto arriveranno presto!'}</p>
                        </div>
                    `
            }
        `;

        const backBtn = document.getElementById('btn-gallery-back');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                activeGalleryFolderId = null;
                renderGallery();
            });
        }

        galleryContainer.querySelectorAll('.gallery-album-card').forEach(card => {
            card.addEventListener('click', () => {
                const aId = card.getAttribute('data-album-id');
                const targetAlbum = folderAlbums.find(a => String(a.id) === String(aId));
                if (targetAlbum) openLightbox(targetAlbum);
            });
        });
    }

    renderGallery();

    function updateLightboxPhoto() {
        if (!currentAlbumPhotos.length || !lightboxImg) return;
        lightboxImg.src = currentAlbumPhotos[currentPhotoIndex];
        if (lightboxCounter) lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${currentAlbumPhotos.length}`;

        lightboxThumbs.querySelectorAll('.lightbox-thumb').forEach((th, idx) => {
            th.classList.toggle('active', idx === currentPhotoIndex);
        });

        if (currentAlbumPhotos.length <= 1) {
            if (lightboxPrev) lightboxPrev.style.display = 'none';
            if (lightboxNext) lightboxNext.style.display = 'none';
            if (lightboxThumbs) lightboxThumbs.style.display = 'none';
        } else {
            if (window.innerWidth > 576) {
                if (lightboxPrev) lightboxPrev.style.display = 'flex';
                if (lightboxNext) lightboxNext.style.display = 'flex';
            }
            if (lightboxThumbs) lightboxThumbs.style.display = 'flex';
        }
    }

    function openLightbox(album) {
        if (!lightbox) return;
        currentAlbumPhotos = album.photos;
        currentPhotoIndex = 0;

        if (lightboxTitle) lightboxTitle.textContent = album.title;
        if (lightboxDate) lightboxDate.textContent = album.date;

        if (lightboxThumbs) {
            lightboxThumbs.innerHTML = album.photos.map((src, i) => `
                <div class="lightbox-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
                    <img src="${src}" alt="miniatura" onerror="this.onerror=null; this.src='cinetorre.png';">
                </div>
            `).join('');

            lightboxThumbs.querySelectorAll('.lightbox-thumb').forEach(th => {
                th.addEventListener('click', () => {
                    currentPhotoIndex = parseInt(th.getAttribute('data-idx'), 10);
                    updateLightboxPhoto();
                });
            });
        }

        updateLightboxPhoto();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => {
            currentPhotoIndex = (currentPhotoIndex - 1 + currentAlbumPhotos.length) % currentAlbumPhotos.length;
            updateLightboxPhoto();
        });
    }
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => {
            currentPhotoIndex = (currentPhotoIndex + 1) % currentAlbumPhotos.length;
            updateLightboxPhoto();
        });
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    let touchStartX = 0;
    if (touchArea) {
        touchArea.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        touchArea.addEventListener('touchend', (e) => {
            if (currentAlbumPhotos.length <= 1) return;
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (diff < -45) {
                currentPhotoIndex = (currentPhotoIndex + 1) % currentAlbumPhotos.length;
                updateLightboxPhoto();
            } else if (diff > 45) {
                currentPhotoIndex = (currentPhotoIndex - 1 + currentAlbumPhotos.length) % currentAlbumPhotos.length;
                updateLightboxPhoto();
            }
        }, { passive: true });
    }

    // ===================================================
    // EFFETTO A PIOGGIA GLOBALE (DESKTOP)
    // ===================================================
    setTimeout(() => document.body.classList.add('page-loaded'), 150);

    const rainTargets = document.querySelectorAll(
        '.spotlight-wrapper, .past-events-header, .past-event-card, .section-header, .about-card, .territory-card, .gallery-folder-card, .gallery-album-card, .cta-box, .sponsor-cta-box, .contact-info, .contact-form-wrap'
    );
    rainTargets.forEach(el => el.classList.add('rain-item'));

    const rainObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('drop-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    rainTargets.forEach(el => rainObserver.observe(el));

    // ===================================================
    // GESTIONE VOCI ATTIVE, SCROLL CONTINUO & MENU MOBILE
    // ===================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links .nav-item, .mobile-links .mobile-nav-item');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');

    function setActiveLink(id) {
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
    }

    function closeMobileMenu() {
        if (hamburgerBtn && mobileDrawer) {
            hamburgerBtn.classList.remove('open');
            mobileDrawer.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    }

    // Assicura che non resti mai attiva la vecchia classe mobile-mode
    document.body.classList.remove('mobile-mode');
    sections.forEach(s => s.classList.remove('mobile-active-section'));

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                const targetId = href.substring(1);
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    closeMobileMenu();
                    setActiveLink(targetId);
                }
            }
        });
    });

    if (hamburgerBtn && mobileDrawer) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = hamburgerBtn.classList.toggle('open');
            mobileDrawer.classList.toggle('open');
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        });
    }

    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 30);

        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 60) {
            setActiveLink('contatti');
            return;
        }
        const scrollPosition = window.scrollY + 160;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                setActiveLink(section.getAttribute('id'));
            }
        });
    }, { passive: true });

    // ===================================================
    // MODALI TESSERAMENTO, TERRITORIO & CONTATTI NATIVI
    // ===================================================
    const btnAdesione = document.getElementById('btn-adesione');
    const modalScadenza = document.getElementById('modal-scadenza');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalDismissBtn = document.getElementById('modal-dismiss-btn');
    const modalContactLink = document.getElementById('modal-contact-link');

    function openModal() {
        if (modalScadenza) {
            modalScadenza.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    function closeModal() {
        if (modalScadenza) {
            modalScadenza.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (btnAdesione) btnAdesione.addEventListener('click', openModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeModal);
    if (modalContactLink) modalContactLink.addEventListener('click', closeModal);
    if (modalScadenza) modalScadenza.addEventListener('click', (e) => { if (e.target === modalScadenza) closeModal(); });

    const territoryData = {
        'santuario': {
            badge: 'Fede, Storia & Miracoli',
            title: 'Il Santuario della Madonna delle Grazie',
            content: `
                <h4><i class="fa-solid fa-cross"></i> Le Origini e la Presenza Basiliana</h4>
                <p>Il <strong>Santuario della Madonna delle Grazie</strong> di Torre di Ruggiero affonda le sue radici in un luogo da sempre intriso di spiritualità, originariamente legato alla presenza operosa dei monaci basiliani sin dal IX secolo.</p>
                <h4><i class="fa-solid fa-star-of-life"></i> L'Apparizione ad Isabella Inzillo (1677)</h4>
                <p>La storia più celebre del santuario ha inizio nell'<strong>aprile del 1677</strong>, quando la valle era ormai coperta da fitti rovi e le antiche vestigia del culto erano andate quasi del tutto perdute. La tradizione narra che la Vergine apparve a una giovane contadina del posto, <em>Isabella Inzillo</em>, gravemente malata.</p>
                <div class="quote-block">"La Madonna la guarì miracolosamente e le affidò un messaggio chiaro per la comunità: ripulire quel luogo sacro dalle spine e ricostruire una chiesa in suo onore, affinché diventasse fonte di conforto e grazie per tutti i devoti."</div>
                <h4><i class="fa-solid fa-person-walking"></i> Il Miracolo di Pascale Angiolini e i Pellegrinaggi</h4>
                <p>Poco tempo dopo, le apparizioni si rinnovarono a un altro popolano, <em>Pascale Angiolini</em>, e la voce dell'evento prodigioso si diffuse con tale rapidità da richiamare migliaia di pellegrini da ogni angolo della Calabria e dell'intero Mezzogiorno.</p>
                <h4><i class="fa-solid fa-church"></i> La Rinascita dopo il Sisma e la Basilica Minore</h4>
                <p>Nonostante il disastroso terremoto del 1783, il tempio fu ricostruito con instancabile dedizione e, nel corso del Novecento, elevato al rango di <strong>Basilica Minore</strong>.</p>
            `
        },
        'conte-ruggiero': {
            badge: 'Origine Normanna & Curiosità',
            title: "Il Conte Ruggero e l'Origine del Borgo",
            content: `
                <h4><i class="fa-solid fa-landmark"></i> Il Cambio di Nome in Onore del Normanno</h4>
                <p>Fino all'Ottocento il paese non si chiamava affatto così. Il nome originario era <strong>Torre di Spadola</strong>.</p>
                <p>Fu soltanto con un <strong>decreto regio dell'8 maggio 1864</strong> che il comune assunse ufficialmente la denominazione di <em>Torre di Ruggiero</em>, in omaggio a <strong>Ruggero I d'Altavilla</strong>.</p>
                <h4><i class="fa-solid fa-chess-rook"></i> La Fondazione Leggendaria</h4>
                <p>Durante le sue campagne militari nell'XI secolo, Ruggero avrebbe fatto erigere una <strong>torre di vedetta strategica</strong> per controllare la media valle dell'Ancinale.</p>
            `
        },
        'tradizioni': {
            badge: 'Sapori Tipici, Terra & Comunità',
            title: 'Tradizioni e Sapori di Torre di Ruggiero',
            content: `
                <p>La tavola di Torre di Ruggiero riflette appieno l'anima delle Serre calabresi: cucina contadina, ingredienti di terra e sapori decisi.</p>
                <h4><i class="fa-solid fa-bowl-food"></i> La Regina d'Agosto: La Pasta e Fagioli</h4>
                <p>Un rito comunitario celebrato ogni estate nel cuore del paese con una <strong>sagra storica</strong>.</p>
                <h4><i class="fa-solid fa-tree"></i> La Nocciola Tonda Calabrese</h4>
                <p>Il simbolo identitario del territorio, eccellenza della corilicoltura calabrese con la varietà autoctona <em>Tonda Calabrese</em>.</p>
            `
        }
    };

    const historyModal = document.getElementById('history-modal');
    const historyModalHeader = document.getElementById('history-modal-header');
    const historyModalBody = document.getElementById('history-modal-body');
    const historyModalClose = document.getElementById('history-modal-close');
    const historyModalOkBtn = document.getElementById('history-modal-ok-btn');

    function openHistoryModal(key) {
        const data = territoryData[key];
        if (!data || !historyModal) return;
        historyModalHeader.innerHTML = `<span class="h-badge">${data.badge}</span><h2>${data.title}</h2>`;
        historyModalBody.innerHTML = data.content;
        historyModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeHistoryModal() {
        if (historyModal) {
            historyModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    document.querySelectorAll('.territory-card[data-history]').forEach(card => {
        card.addEventListener('click', () => openHistoryModal(card.getAttribute('data-history')));
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openHistoryModal(card.getAttribute('data-history'));
            }
        });
    });
    if (historyModalClose) historyModalClose.addEventListener('click', closeHistoryModal);
    if (historyModalOkBtn) historyModalOkBtn.addEventListener('click', closeHistoryModal);

    const contactForm = document.getElementById('contact-form');
    const contactSuccessModal = document.getElementById('contact-success-modal');
    const contactSuccessCloseBtn = document.getElementById('contact-success-close-btn');
    const contactSuccessOkBtn = document.getElementById('contact-success-ok-btn');

    function openSuccessModal() {
        if (contactSuccessModal) {
            contactSuccessModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    function closeSuccessModal() {
        if (contactSuccessModal) {
            contactSuccessModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (contactSuccessCloseBtn) contactSuccessCloseBtn.addEventListener('click', closeSuccessModal);
    if (contactSuccessOkBtn) contactSuccessOkBtn.addEventListener('click', closeSuccessModal);
    if (contactSuccessModal) contactSuccessModal.addEventListener('click', (e) => { if (e.target === contactSuccessModal) closeSuccessModal(); });

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const contact = document.getElementById('contact-input').value.trim();
            const message = document.getElementById('message').value.trim();
            const btn = document.getElementById('contact-submit-btn');
            const status = document.getElementById('contact-status');
            const honey = document.getElementById('contact-honey').value;
            btn.disabled = true;
            status.textContent = 'Invio in corso...';
            try {
                const res = await fetch('https://formsubmit.co/ajax/info@prolocotorrediruggiero.it', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({ Nome: name, Recapito: contact, Messaggio: message, _honey: honey, _subject: `Messaggio dal sito da: ${name}` })
                });
                const out = await res.json();
                if (!res.ok || String(out.success) !== 'true') throw new Error('invio fallito');
                status.textContent = '';
                contactForm.reset();
                openSuccessModal();
            } catch (_) {
                status.textContent = 'Invio non riuscito. Riprova o scrivi a info@prolocotorrediruggiero.it';
            } finally {
                btn.disabled = false;
            }
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeHistoryModal();
            closeLightbox();
            closeSuccessModal();
            closeProgramModal();
        } else if (e.key === 'ArrowLeft' && lightbox && lightbox.classList.contains('active') && currentAlbumPhotos.length > 1) {
            currentPhotoIndex = (currentPhotoIndex - 1 + currentAlbumPhotos.length) % currentAlbumPhotos.length;
            updateLightboxPhoto();
        } else if (e.key === 'ArrowRight' && lightbox && lightbox.classList.contains('active') && currentAlbumPhotos.length > 1) {
            currentPhotoIndex = (currentPhotoIndex + 1) % currentAlbumPhotos.length;
            updateLightboxPhoto();
        }
    });

    // ===================================================
    // CONTATORE VISITE GLOBALE
    // ===================================================
    async function updateVisitCounter() {
        const counterEl = document.getElementById('visits-count');
        if (!counterEl) return;
        const googleScriptUrl = 'https://script.google.com/macros/s/AKfycbxyB5QLYAE6ye6TLtO3CmjDY8SzT7qTfx6uvEv_RdPlPuD3tVMrMW7PtfC55aOL0_w6ng/exec';
        try {
            const response = await fetch(googleScriptUrl);
            const data = response.ok ? await response.json() : null;
            if (data && typeof data.value !== 'undefined') {
                counterEl.textContent = Number(data.value).toLocaleString('it-IT');
                counterEl.closest('.footer-counter').hidden = false;
            }
        } catch (_) {}
    }
    updateVisitCounter();

    // ===================================================
    // TRADUZIONE ISTANTANEA IT / EN (SENZA RICORSIONE)
    // ===================================================
    const I18N_DICT = {
        en: {
            "Home": "Home",
            "Eventi": "Events",
            "Chi Siamo": "About Us",
            "Scopri Torre": "Explore Torre",
            "Galleria": "Gallery",
            "Tesseramento": "Membership",
            "Sponsor": "Sponsors",
            "Contatti": "Contact",
            "Torna alla Home": "Back to Home",

            "Riscopri le radici,": "Rediscover our roots,",
            "accendi il futuro.": "ignite the future.",
            "Un gruppo di giovani uniti dalla passione per Torre di Ruggiero. Rianimiamo la nostra storia, la cultura e le tradizioni nel cuore delle Serre Calabresi.": "A group of young people united by a passion for Torre di Ruggiero. We revive our history, culture, and traditions in the heart of the Calabrian Serre.",
            "Prossimo Evento": "Next Event",
            "Esplora Torre": "Explore Torre",
            "Resta sempre aggiornato": "Stay always updated",
            "sui nostri eventi.": "on our events.",
            "Scopri tutte le iniziative in programma a Torre di Ruggiero, consulta il calendario completo e sfoglia gli album fotografici dei momenti vissuti insieme.": "Discover all scheduled initiatives in Torre di Ruggiero, check the full calendar, and browse photo albums from our shared moments.",
            "Vai agli Eventi": "Go to Events",
            "Sfoglia Galleria": "Browse Gallery",
            "Hai un’idea o vuoi": "Have an idea or want to",
            "sostenere il borgo?": "support the village?",
            "Uno spazio sempre aggiornato per le comunicazioni della Pro Loco. Scrivici per proporre nuove iniziative o diventare partner ufficiale.": "An always-updated space for Pro Loco announcements. Write to us to propose new initiatives or become an official partner.",
            "Scrivici Ora": "Write Now",
            "Area Sponsor": "Sponsors Area",

            "Eventi Precedenti & Rassegne": "Past Events & Reviews",
            "I momenti condivisi insieme e le iniziative realizzate dalla Pro Loco.": "Shared moments and initiatives organized by the Pro Loco.",
            "Concluso": "Ended",
            "Orario d'Inizio": "Start Time",
            "Luogo": "Location",
            "Partecipazione": "Admission",
            "Programma Festività": "Holiday Program",
            "Programma Natale": "Christmas Program",
            "Condividi Evento": "Share Event",
            "In attesa dei prossimi eventi...": "Waiting for upcoming events...",

            "La Rinascita": "The Revival",
            "Una Pro Loco Giovane, Attiva e Inclusiva": "A Young, Active and Inclusive Pro Loco",
            "Abbiamo scelto di metterci la faccia e l'impegno per dare voce a Torre di Ruggiero, creando occasioni d'incontro e rilanciando la nostra comunità.": "We chose to step up and give voice to Torre di Ruggiero, creating gathering opportunities and revitalizing our community.",
            "Energia & Iniziative": "Energy & Initiatives",
            "Cinema in piazza, musica dal vivo, valorizzazione dei vicoli e spazi aperti alle proposte di tutti i ragazzi del territorio.": "Open-air cinema, live music, alleyways revitalization, and spaces open to ideas from local youth.",
            "Custodia delle Tradizioni": "Preserving Traditions",
            "Salvaguardare e valorizzare ciò che i nostri nonni ci hanno tramandato: devozione, usanze contadine e radici storiche.": "Safeguarding what our grandparents passed down: devotion, rural customs, and historical roots.",
            "Comunità al Centro": "Community First",
            "La Pro Loco appartiene a tutti: chi vive qui tutto l'anno, chi ritorna con orgoglio e chi desidera vedere Torre rifiorire.": "The Pro Loco belongs to everyone: year-round residents, proud returnees, and all who want Torre to thrive.",

            "Il Nostro Patrimonio": "Our Heritage",
            "Un Borgo da Scoprire": "A Village to Discover",
            "La storia millenaria dei Normanni, le leggende del borgo e i sapori tipici della nostra terra. Clicca su ciascuna card per leggerne la storia completa.": "Norman history, village legends, and local flavors. Click each card to read the full story.",
            "Scopri la storia": "Read the story",

            "I Nostri Ricordi": "Our Memories",
            "Galleria delle Serate": "Evening Gallery",
            "Rivivi le emozioni, i sorrisi e i momenti più belli condivisi insieme nel nostro paese. Clicca su un album per sfogliare gli scatti della serata.": "Relive the emotions, smiles, and best moments shared together. Click an album to view the photos.",
            "Sfoglia album": "Open album",
            "Album": "Album",

            "Tesseramento 2026 / 2027": "Membership 2026 / 2027",
            "Fai la tua parte. Diventa Socio.": "Play your part. Become a Member.",
            "Le iscrizioni per l’anno sociale in corso si sono chiuse il 31/08/2026. Scrivici per sapere quando riapriranno.": "Membership applications for the current year closed on 31/08/2026. Write to us to find out when they reopen.",
            "Info sulle iscrizioni": "Membership info",
            "Il messaggio viene inviato tramite il servizio FormSubmit.": "Your message is sent through the FormSubmit service.",

            "Insieme per Torre": "Together for Torre",
            "Sostieni le Nostre Iniziative": "Support Our Initiatives",
            "Diventa Sponsor Ufficiale della Pro Loco": "Become an Official Pro Loco Sponsor",
            "Presenza sul sito e social": "Website & social presence",
            "Logo sulle locandine ufficiali": "Logo on official posters",
            "Visibilità durante gli eventi dal vivo": "Visibility at live events",
            "Diventa Partner": "Become a Partner",

            "Contatti & Canali": "Contact & Channels",
            "Siamo a Tua Disposizione": "We Are at Your Disposal",
            "Vuoi proporre un'idea per un evento, chiedere info sul tesseramento o unirti al gruppo di lavoro? Scrivici subito!": "Want to propose an event, ask about membership, or join the team? Message us now!",
            "Sede": "Office",
            "Pagina Facebook": "Facebook Page",
            "Profilo Instagram": "Instagram Profile",
            "Nome e Cognome o Ragione Sociale": "Full Name or Company Name",
            "Email o Telefono": "Email or Phone",
            "Messaggio": "Message",
            "Invia Messaggio": "Send Message",
            "Visite al sito:": "Site visits:"
        }
    };

    const i18nOriginals = new Map();
    let isApplyingLanguage = false;

    function getCurrentLang() {
        try {
            return localStorage.getItem('siteLang') === 'en' ? 'en' : 'it';
        } catch (_) {
            return 'it';
        }
    }

    function collectI18nNodes() {
        const selectors = [
            '.nav-item', '.mobile-nav-item', '.btn-mobile-back',
            '.hero-title', '.accent-text', '.hero-desc', '.hero-buttons .btn',
            '.spotlight-tag', '.sub-heading', '.spotlight-title', '.spotlight-text',
            '.detail-item strong', '.spotlight-actions .btn', '.spotlight-empty h3', '.spotlight-empty p',
            '.past-events-title', '.past-events-desc', '.past-badge-closed',
            '.section-header .badge-section', '.section-header .section-title', '.section-header .section-desc',
            '.about-card h3', '.about-card p',
            '.territory-card h3', '.territory-card p', '.card-action-link span',
            '.album-details h3', '.album-details p', '.album-open-link span', '.album-folder-tag',
            '.cta-inner .badge-white', '.cta-inner h2', '.cta-inner p', '#btn-adesione',
            '.sponsor-cta-content h3', '.sponsor-badges-list span', '.sponsor-cta-btn-wrap a',
            '.contact-info .badge-section', '.contact-info h2', '.contact-info > p',
            '.c-item h4', '.form-note', '.form-group label', '#contact-submit-btn', '.footer-counter span:not(#visits-count)'
        ];

        document.querySelectorAll(selectors.join(',')).forEach(el => {
            if (el.closest('.notranslate')) return;
            Array.from(el.childNodes).forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const clean = node.textContent.replace(/\s+/g, ' ').trim();
                    if (clean && !i18nOriginals.has(node)) {
                        i18nOriginals.set(node, clean);
                    }
                }
            });
        });
    }

    function applySiteLanguage(lang) {
        if (isApplyingLanguage) return;
        isApplyingLanguage = true;

        try {
            const targetLang = lang === 'en' ? 'en' : 'it';
            document.documentElement.lang = targetLang;
            try { localStorage.setItem('siteLang', targetLang); } catch (_) {}

            document.querySelectorAll('.lang-switch').forEach(box => {
                box.setAttribute('data-active', targetLang);
                box.querySelectorAll('.lang-btn').forEach(btn => {
                    const active = btn.dataset.lang === targetLang;
                    btn.classList.toggle('active', active);
                    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
                });
            });

            collectI18nNodes();

            i18nOriginals.forEach((itText, node) => {
                if (!node.isConnected) return;
                const nextText = targetLang === 'it'
                    ? itText
                    : (I18N_DICT.en[itText] || itText);
                if (node.textContent !== nextText) {
                    node.textContent = nextText;
                }
            });

            renderGallery();
        } finally {
            isApplyingLanguage = false;
        }
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.lang-switch .lang-btn');
        if (!btn) return;
        e.preventDefault();
        applySiteLanguage(btn.dataset.lang);
    });

    // ===================================================
    // CARICAMENTO DINAMICO CONTENUTI DA SUPABASE
    // ===================================================
    // Neutralizza HTML e virgolette nei dati che arrivano dal database
    function cleanValue(v, key) {
        if (Array.isArray(v)) return v.map(x => cleanValue(x, key));
        if (typeof v !== 'string') return v;
        if (/url|photos/.test(key)) return v.replace(/["'<>\\]/g, ch => '%' + ch.charCodeAt(0).toString(16).toUpperCase());
        return v.replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”').replace(/'/g, '’');
    }

    async function loadSupabaseOverrides() {
        const SUPABASE_URL = 'https://ocrhkazesuojozyfyjge.supabase.co';
        const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jcmhrYXplc3Vvam96eWZ5amdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNzkzOTUsImV4cCI6MjExMzk1NTM5NX0.hBgjgWGmY-XVe46Te-yiyMycw-glv9gtElCoSmqqsl0';
        if (!SUPABASE_ANON_KEY.startsWith('eyJ')) return;

        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/site_items?select=*&order=created_at.desc`, {
                headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` }
            });
            if (!res.ok) return;
            const data = await res.json();
            if (!Array.isArray(data) || data.length === 0) return;
            const rows = data.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, cleanValue(v, k)])));

            const dbEvents = rows.filter(r => r.section === 'event').map(r => ({
                id: r.id,
                title: r.title,
                subtitle: r.subtitle || 'Evento',
                dateStr: r.date_str || '2099-01-01',
                dateDisplay: formatItalianDate(r.date_str, { includeWeekday: true, fallback: 'Prossimamente' }),
                time: r.time_text || 'Da definire',
                location: r.location || 'Torre di Ruggiero',
                audience: r.audience || 'Aperto a tutti',
                description: r.description || '',
                posterImage: r.image_url,
                posterFallback: r.image_url,
                createdAt: r.created_at || ''
            }));

            const dbHero = rows.filter(r => r.section === 'hero').map(r => ({
                badge: r.badge || 'In Evidenza',
                title: r.title,
                accentTitle: r.accent_title || '',
                description: r.description || '',
                bgImage: r.image_url,
                bgFit: r.bg_fit || 'cover',
                bgPosition: r.bg_position || 'center center',
                sideImage: '',
                textAlign: 'left',
                overlay: r.overlay || 'standard',
                primaryBtn: { text: 'Vai agli Eventi', href: '#cinema-evento', icon: 'fa-calendar-days' },
                secondaryBtn: { text: 'Sfoglia Galleria', href: '#galleria', icon: 'fa-images' },
                stats: []
            }));

            const dbGallery = rows.filter(r => r.section === 'gallery').map(r => ({
                id: r.id,
                title: r.title,
                folder: r.folder || null,
                folderLabel: r.folder_label || null,
                rawDate: r.date_str || '',
                date: formatItalianDate(r.date_str, { includeWeekday: false, fallback: '' }),
                desc: r.description || '',
                cover: r.image_url,
                photos: Array.isArray(r.photos) && r.photos.length ? r.photos : [r.image_url],
                createdAt: r.created_at || ''
            }));

            if (dbEvents.length) {
                const dbEventKeys = new Set(dbEvents.map(e => normalizeTitleKey(e.title)));
                const filteredStaticEvents = eventsList.filter(e => !dbEventKeys.has(normalizeTitleKey(e.title)));
                eventsList.length = 0;
                eventsList.push(...dbEvents, ...filteredStaticEvents);
                renderEvents();
            }
            if (dbHero.length) {
                heroSlides.unshift(...dbHero);
                renderHeroSlider();
                startHeroAutoplay();
            }
            if (dbGallery.length) {
                galleryAlbums.unshift(...dbGallery);
                renderGallery();
            }
        } catch (_) {}
    }

    applySiteLanguage(getCurrentLang());
    await loadSupabaseOverrides();
    applySiteLanguage(getCurrentLang());
});