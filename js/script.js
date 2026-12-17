function isMobileDevice() {
    return window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

const PAGE_COUNTS = {
    1: { mobile: 32, desktop: 20 },
    2: { mobile: 31, desktop: 19 },
    3: { mobile: 9, desktop: 9 }
};

const CONTACT_EMAIL = "renatakhmerov@yahoo.com";

const CHAPTER_CONFIG = {
    1: {
        names: {
            ru: ["Обложка", "Глава 1: Больше!", "Глава 2: Парафин", "Глава 3: К черту", "Глава 4: Флинт и старец", "Глава 5: Круговерть"],
            en: ["Cover", "Ch. 1: More!", "Ch. 2: Paraffin", "Ch. 3: To Hell", "Ch. 4: Flint", "Ch. 5: Whirlwind"],
            de: ["Cover", "Kap. 1: Mehr!", "Kap. 2: Paraffin", "Kap. 3: Zur Hölle", "Kap. 4: Flint", "Kap. 5: Wirbel"]
        },
        mobile: [{ s: 0, e: 2 }, { s: 3, e: 5 }, { s: 6, e: 10 }, { s: 11, e: 16 }, { s: 17, e: 21 }, { s: 22, e: 31 }],
        desktop: [{ s: 0, e: 1 }, { s: 2, e: 3 }, { s: 4, e: 6 }, { s: 7, e: 10 }, { s: 11, e: 13 }, { s: 14, e: 17 }]
    },
    2: {
        names: {
            ru: ["Обложка", "Глава 1: Пророк", "Глава 2: Кирпич", "Глава 3: Ассасин", "Глава 4: Следы", "Глава 5: Татьяна"],
            en: ["Cover", "Ch. 1: Prophet", "Ch. 2: Brick", "Ch. 3: Assassin", "Ch. 4: Traces", "Ch. 5: Tatiana"],
            de: ["Cover", "Kap. 1: Prophet", "Kap. 2: Ziegel", "Kap. 3: Assassine", "Kap. 4: Spuren", "Kap. 5: Tatjana"]
        },
        mobile: [{ s: 0, e: 2 }, { s: 3, e: 7 }, { s: 8, e: 12 }, { s: 13, e: 17 }, { s: 18, e: 22 }, { s: 23, e: 30 }],
        desktop: [{ s: 0, e: 1 }, { s: 2, e: 4 }, { s: 5, e: 7 }, { s: 8, e: 10 }, { s: 11, e: 13 }, { s: 14, e: 18 }]
    },
    3: {
        names: {
            ru: ["Брошюра №1", "Брошюра №2", "Брошюра №3"],
            en: ["Brochure No. 1", "Brochure No. 2", "Brochure No. 3"],
            de: ["Broschüre Nr. 1", "Broschüre Nr. 2", "Broschüre Nr. 3"]
        },
        mobile: [{ s: 0, e: 2 }, { s: 3, e: 5 }, { s: 6, e: 8 }],
        desktop: [{ s: 0, e: 2 }, { s: 3, e: 5 }, { s: 6, e: 8 }]
    }
};

const issues = {
    1: { name: { ru: "Выпуск 1", en: "Issue 1", de: "Ausgabe 1" }, available: true },
    2: { name: { ru: "Выпуск 2", en: "Issue 2", de: "Ausgabe 2" }, available: true },
    3: { name: { ru: "Инфузия плазмы", en: "Plasma Infusion", de: "Plasmainfusion" }, available: true }
};

const t = {
    ru: {
        footer: "© Хроники пластической хирургии Эжена Знаменского. Все права защищены.",
        footerMenu: "Меню",
        menuFooter: "© 2026 Хроники пластической хирургии Эжена Знаменского",
        selChap: "Главы",
        soon: "Скоро",
        news: "Новости",
        n1: "Первый выпуск доступен",
        d1: "Все страницы первого выпуска уже на сайте. Нажмите, чтобы открыть выпуск.",
        d1Date: "15 марта 2026",
        nIssue2: "Второй выпуск доступен",
        dIssue2: "Все страницы второго выпуска уже на сайте. Нажмите, чтобы открыть выпуск.",
        dIssue2Date: "30 сентября 2026",
        n2: "Идёт перевод комикса на другие языки",
        d2: "Готовятся локализованные версии на английском и немецком языках.",
        d2More1: "Наши переводчики вовсю трудятся над переводом комикса.",
        d2More2: "После завершения перевода переключение между языковыми версиями будет доступно через меню сайта.",
        d2Date: "10 апреля 2026",
        contacts: "Наши контакты",
        cDesc: "Вопросы, предложения, отзывы — напишите нам!",
        home: "На главную",
        newsT: "Новости",
        contactsT: "Контакты",
        footerBrand: "Хроники пластической хирургии",
        footerDesc: "Комикс о медицине, людях и странных историях из практики.",
        footerContactLabel: "Контакты",
        dark: "Темная тема",
        light: "Светлая тема",
        system: "Системная тема",
        stt: "В начало"
    },
    en: {
        footer: "© Eugene Znamensky. All rights reserved.",
        footerMenu: "Menu",
        menuFooter: "© 2026 Eugene Znamensky",
        selChap: "Chapters",
        soon: "Soon",
        news: "News",
        n1: "Issue 1 Is Available",
        d1: "All pages of the first issue are already on the site. Click to open the issue.",
        d1Date: "March 15, 2026",
        nIssue2: "Issue 2 Is Available",
        dIssue2: "All pages of the second issue are already on the site. Click to open the issue.",
        dIssue2Date: "September 30, 2026",
        n2: "Comic Translation Is in Progress",
        d2: "Localized English and German versions are currently being prepared.",
        d2More1: "Our translators are working hard on the comic translation.",
        d2More2: "Once the translation is complete, switching between language versions will be available through the site menu.",
        d2Date: "April 10, 2026",
        contacts: "Contact the Author",
        cDesc: "Questions, suggestions, or feedback — write to us!",
        home: "Home",
        newsT: "News",
        contactsT: "Contacts",
        footerBrand: "Plastic Surgery Chronicles",
        footerDesc: "A comic about medicine, people, and the strange stories that happen in practice.",
        footerContactLabel: "Contact",
        dark: "Dark theme",
        light: "Light theme",
        system: "System theme",
        stt: "Back to top"
    },
    de: {
        footer: "© Eugen Znamenski. Alle Rechte vorbehalten.",
        footerMenu: "Menü",
        menuFooter: "© 2026 Eugen Znamenski",
        selChap: "Kapitel",
        soon: "Demnächst",
        news: "News",
        n1: "Ausgabe 1 ist verfügbar",
        d1: "Alle Seiten der ersten Ausgabe sind bereits auf der Website. Klicke, um die Ausgabe zu öffnen.",
        d1Date: "15. März 2026",
        nIssue2: "Ausgabe 2 ist verfügbar",
        dIssue2: "Alle Seiten der zweiten Ausgabe sind bereits auf der Website. Klicke, um die Ausgabe zu öffnen.",
        dIssue2Date: "30. September 2026",
        n2: "Die Übersetzung des Comics läuft",
        d2: "Lokalisierte englische und deutsche Versionen werden derzeit vorbereitet.",
        d2More1: "Unsere Übersetzer arbeiten mit Hochdruck an der Übersetzung des Comics.",
        d2More2: "Nach Abschluss der Übersetzung wird der Wechsel zwischen den Sprachversionen über das Website-Menü verfügbar sein.",
        d2Date: "10. April 2026",
        contacts: "Kontakt mit dem Autor",
        cDesc: "Fragen, Vorschläge oder Feedback — schreiben Sie uns!",
        home: "Startseite",
        newsT: "News",
        contactsT: "Kontakte",
        footerBrand: "Chroniken der plastischen Chirurgie",
        footerDesc: "Ein Comic über Medizin, Menschen und seltsame Geschichten aus der Praxis.",
        footerContactLabel: "Kontakt",
        dark: "Dunkles Thema",
        light: "Helles Thema",
        system: "Systemthema",
        stt: "Nach oben"
    }
};

let isMobile = isMobileDevice();
let currentIssue = 1;
let totalPages = isMobile ? PAGE_COUNTS[currentIssue].mobile : PAGE_COUNTS[currentIssue].desktop;
let allPages = [];
let chapters = [];
let currentLang = localStorage.getItem("comic-lang") || "ru";
if (!t[currentLang]) currentLang = "ru";
let currentSwiper = null;
let resizeTimer = null;

const els = {
    html: document.documentElement,
    body: document.body,
    footerText: document.getElementById("footerText"),
    footerBrandText: document.getElementById("footerBrandText"),
    footerDescText: document.getElementById("footerDescText"),
    footerMenuLabel: document.getElementById("footerMenuLabel"),
    footerContactLabel: document.getElementById("footerContactLabel"),
    footerHomeLink: document.getElementById("footerHomeLink"),
    footerNewsLink: document.getElementById("footerNewsLink"),
    footerContactsLink: document.getElementById("footerContactsLink"),
    footerEmailLink: document.getElementById("footerEmailLink"),
    contactEmailLink: document.getElementById("contactEmailLink"),
    menuFooterText: document.getElementById("menuFooterText"),
    newsTitle: document.getElementById("newsTitle"),
    news1Title: document.getElementById("news1Title"),
    news1Desc: document.getElementById("news1Desc"),
    news1Date: document.getElementById("news1Date"),
    newsIssue2Title: document.getElementById("newsIssue2Title"),
    newsIssue2Desc: document.getElementById("newsIssue2Desc"),
    newsIssue2Date: document.getElementById("newsIssue2Date"),
    news2Title: document.getElementById("news2Title"),
    news2Desc: document.getElementById("news2Desc"),
    news2More1: document.getElementById("news2More1"),
    news2More2: document.getElementById("news2More2"),
    news2Date: document.getElementById("news2Date"),
    newsIssue1Link: document.getElementById("newsIssue1Link"),
    newsIssue2Link: document.getElementById("newsIssue2Link"),
    newsLangEntry: document.getElementById("newsLangEntry"),
    newsLangToggle: document.getElementById("newsLangToggle"),
    newsLangDetailsWrap: document.getElementById("newsLangDetailsWrap"),
    contactsTitle: document.getElementById("contactsTitle"),
    contactsDesc: document.getElementById("contactsDesc"),
    scrollToTopBtn: document.getElementById("scrollToTopBtn"),
    homeMenuText: document.getElementById("homeMenuText"),
    newsMenuText: document.getElementById("newsMenuText"),
    contactsMenuText: document.getElementById("contactsMenuText"),
    themeText: document.getElementById("themeText"),
    themeIconImg: document.getElementById("themeIconImg"),
    selectedIssue: document.getElementById("selectedIssue"),
    selectedChapter: document.getElementById("selectedChapter"),
    headerThemeToggle: document.getElementById("headerThemeToggle"),
    issueSelector: document.getElementById("issueSelector"),
    chapterSelector: document.getElementById("chapterSelector"),
    issueDropdown: document.getElementById("issueDropdown"),
    chapterDropdown: document.getElementById("chapterDropdown"),
    swiperWrapper: document.getElementById("swiperWrapper"),
    sideMenu: document.getElementById("sideMenu"),
    menuOverlay: document.getElementById("menuOverlay"),
    mainPage: document.getElementById("mainPage")
};

const systemDarkMedia = window.matchMedia("(prefers-color-scheme: dark)");

// Comic page paths: separate folders for each issue and screen size.
const getPagePath = (pageNumber) => {
    if (currentIssue === 3) {
        const brochure = Math.floor((pageNumber - 1) / 3) + 1;
        const page = (pageNumber - 1) % 3 + 1;
        return `images/brochures/brochure-${brochure}-${page}.webp`;
    }
    const folder = `images/comics${currentIssue}/${isMobile ? "mobile" : "pc"}`;
    const filename = isMobile
        ? `Комикс Выпуск №${currentIssue} стр ${pageNumber}.jpg`
        : `Комикс Выпуск №${currentIssue}_стр${pageNumber}.jpg`;

    return `${folder}/${filename}`;
};

function setText(element, value) {
    if (element) element.textContent = value;
}

function syncContactEmail() {
    const mailto = `mailto:${CONTACT_EMAIL}`;

    if (els.contactEmailLink) {
        els.contactEmailLink.href = mailto;
    }

    if (els.footerEmailLink) {
        els.footerEmailLink.href = mailto;
        els.footerEmailLink.textContent = CONTACT_EMAIL;
    }
}


function syncTranslationNewsHeight() {
    if (!els.newsLangDetailsWrap) return;

    if (els.newsLangEntry?.classList.contains("is-open")) {
        els.newsLangDetailsWrap.style.maxHeight = `${els.newsLangDetailsWrap.scrollHeight}px`;
    } else {
        els.newsLangDetailsWrap.style.maxHeight = "0px";
    }
}

function updateAllPages() {
    allPages = Array.from({ length: totalPages }, (_, index) => getPagePath(index + 1));
}

function updateChapters() {
    const config = CHAPTER_CONFIG[currentIssue];
    const ranges = isMobile ? config.mobile : config.desktop;

    chapters = ranges.map((range, index) => ({
        ...range,
        name: {
            ru: config.names.ru[index],
            en: config.names.en[index],
            de: config.names.de[index]
        }
    }));
}

function getCurrentChapter() {
    if (!currentSwiper || !chapters.length) return null;
    const index = currentSwiper.activeIndex;
    return chapters.find((chapter) => index >= chapter.s && index <= chapter.e) || null;
}

function updateCurrentChapterLabel() {
    const chapter = getCurrentChapter();
    setText(els.selectedChapter, chapter ? chapter.name[currentLang] : t[currentLang].selChap);
}

function updateHeaderThemeToggle() {
    if (!els.headerThemeToggle) return;
    const savedTheme = localStorage.getItem("comic-theme") || "system";
    els.headerThemeToggle.setAttribute("data-theme-mode", savedTheme);
}

function renderIssueDropdown() {
    if (!els.issueDropdown) return;

    els.issueDropdown.innerHTML = "";

    Object.entries(issues).forEach(([id, issue]) => {
        const option = document.createElement("div");
        option.className = "select-option";
        option.textContent = issue.name[currentLang] + (issue.available ? "" : ` (${t[currentLang].soon})`);

        if (!issue.available) {
            option.classList.add("disabled");
        } else {
            option.addEventListener("click", () => {
                const nextIssue = Number(id);

                if (nextIssue === currentIssue) {
                    els.issueSelector?.classList.remove("open");
                    return;
                }

                currentIssue = nextIssue;
                setText(els.selectedIssue, issue.name[currentLang]);
                loadComic(false);
                renderChapterDropdown();
                els.issueSelector?.classList.remove("open");
            });
        }

        els.issueDropdown.appendChild(option);
    });
}

function renderChapterDropdown() {
    if (!els.chapterDropdown) return;

    els.chapterDropdown.innerHTML = "";

    chapters.forEach((chapter) => {
        const option = document.createElement("div");
        option.className = "select-option";
        option.textContent = chapter.name[currentLang];

        option.addEventListener("click", () => {
            currentSwiper?.slideTo(chapter.s, 400);
            els.chapterSelector?.classList.remove("open");
        });

        els.chapterDropdown.appendChild(option);
    });
}

function updateLang() {
    const langPack = t[currentLang];

    els.html.lang = currentLang;

    setText(els.footerText, langPack.footer);
    setText(els.footerMenuLabel, langPack.footerMenu);
    setText(els.footerContactLabel, langPack.footerContactLabel);
    setText(els.footerHomeLink, langPack.home);
    setText(els.footerNewsLink, langPack.newsT);
    setText(els.footerContactsLink, langPack.contactsT);
    setText(els.menuFooterText, langPack.menuFooter);
    setText(els.newsTitle, langPack.news);
    setText(els.news1Title, langPack.n1);
    setText(els.news1Desc, langPack.d1);
    setText(els.news1Date, langPack.d1Date);
    setText(els.newsIssue2Title, langPack.nIssue2);
    setText(els.newsIssue2Desc, langPack.dIssue2);
    setText(els.newsIssue2Date, langPack.dIssue2Date);
    setText(els.news2Title, langPack.n2);
    setText(els.news2Desc, langPack.d2);
    setText(els.news2More1, langPack.d2More1);
    setText(els.news2More2, langPack.d2More2);
    setText(els.news2Date, langPack.d2Date);
    setText(els.contactsTitle, langPack.contacts);
    setText(els.contactsDesc, langPack.cDesc);
    setText(els.scrollToTopBtn, langPack.stt);
    setText(els.homeMenuText, langPack.home);
    setText(els.newsMenuText, langPack.newsT);
    setText(els.contactsMenuText, langPack.contactsT);
    setText(els.selectedIssue, issues[currentIssue].name[currentLang]);

    const savedTheme = localStorage.getItem("comic-theme") || "system";
    const isDarkTheme = els.body.classList.contains("dark-theme");
    setText(els.themeText, savedTheme === "system" ? langPack.system : (isDarkTheme ? langPack.dark : langPack.light));

    document.querySelectorAll(".menu-lang-option").forEach((option) => {
        option.classList.toggle("active", option.dataset.lang === currentLang);
    });

    renderIssueDropdown();
    renderChapterDropdown();
    updateCurrentChapterLabel();
    updateHeaderThemeToggle();
    syncTranslationNewsHeight();
    updateViewerLanguage();
}

function setTheme(theme) {
    const langPack = t[currentLang];
    localStorage.setItem("comic-theme", theme);

    if (theme === "dark") {
        els.body.classList.add("dark-theme");
        setText(els.themeText, langPack.dark);
        if (els.themeIconImg) els.themeIconImg.src = "images/icons/Луна.svg";
    } else if (theme === "light") {
        els.body.classList.remove("dark-theme");
        setText(els.themeText, langPack.light);
        if (els.themeIconImg) els.themeIconImg.src = "images/icons/Солнце.svg";
    } else {
        els.body.classList.toggle("dark-theme", systemDarkMedia.matches);
        setText(els.themeText, langPack.system);
        if (els.themeIconImg) els.themeIconImg.src = "images/icons/Системная тема.svg";
    }

    updateHeaderThemeToggle();
    refreshSwiper(50);
}

function toggleTheme() {
    const savedTheme = localStorage.getItem("comic-theme") || "system";
    const nextTheme = savedTheme === "light" ? "dark" : savedTheme === "dark" ? "system" : "light";
    setTheme(nextTheme);
}

function detectTheme() {
    setTheme(localStorage.getItem("comic-theme") || "system");
}

function destroySwiper() {
    if (!currentSwiper) return;
    currentSwiper.destroy(true, true);
    currentSwiper = null;
}

function buildSlides() {
    if (!els.swiperWrapper) return;

    els.swiperWrapper.innerHTML = "";

    allPages.forEach((path, index) => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide comic-slide";

        const zoomContainer = document.createElement("div");
        zoomContainer.className = "swiper-zoom-container";

        const image = document.createElement("img");
        image.src = path;
        const spread = currentIssue === 3 && index % 3 === 1;
        image.alt = currentIssue === 3
            ? `Брошюра №${Math.floor(index / 3) + 1}, страница ${index % 3 + 1}`
            : `Страница ${index + 1}`;
        if (currentIssue === 3) {
            image.width = spread ? 3200 : 2263;
            image.height = spread ? (index === 1 ? 2276 : 2275) : 3200;
        }
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-haspopup", "dialog");
        image.dataset.spread = String(spread);
        if (spread) slide.classList.add("brochure-spread");
        image.loading = index < 2 ? "eager" : "lazy";
        image.decoding = "async";
        image.draggable = false;

        zoomContainer.appendChild(image);
        slide.appendChild(zoomContainer);
        if (spread) {
            const hint = document.createElement("button");
            hint.type = "button";
            hint.className = "spread-hint";
            hint.textContent = viewerText[currentLang].hint;
            hint.addEventListener("click", () => openViewer(image));
            slide.appendChild(hint);
        }
        els.swiperWrapper.appendChild(slide);
    });
}

function checkScroll() {
    if (!els.scrollToTopBtn || !currentSwiper) return;
    els.scrollToTopBtn.classList.toggle("show", currentSwiper.activeIndex >= totalPages - 1);
}

function refreshSwiper(delay = 0) {
    if (!currentSwiper) return;

    window.setTimeout(() => {
        if (!currentSwiper) return;
        currentSwiper.update();
        attachCustomMobileZoom();
        checkScroll();
        updateCurrentChapterLabel();
    }, delay);
}

/* ========= FULLSCREEN IMAGE VIEWER ========= */
const viewerText = {
    ru: { hint: "Разворот · нажмите для увеличения", close: "Закрыть", minus: "Уменьшить", plus: "Увеличить", fit: "Целиком", left: "Левая", right: "Правая", dialog: "Просмотр страницы", instructions: "Колёсико или два пальца — масштаб; перетаскивание — перемещение" },
    en: { hint: "Spread · tap to enlarge", close: "Close", minus: "Zoom out", plus: "Zoom in", fit: "Fit", left: "Left", right: "Right", dialog: "Page viewer", instructions: "Wheel or pinch to zoom; drag to pan" },
    de: { hint: "Doppelseite · zum Vergrößern antippen", close: "Schließen", minus: "Verkleinern", plus: "Vergrößern", fit: "Ganz", left: "Links", right: "Rechts", dialog: "Seitenansicht", instructions: "Mausrad oder zwei Finger zum Zoomen; ziehen zum Verschieben" }
};
const viewer = document.getElementById("pageViewer");
const stage = document.getElementById("viewerStage");
const viewerImage = document.getElementById("viewerImage");
const viewerScale = document.getElementById("viewerScale");
const viewerHalves = document.getElementById("viewerHalves");
const zoom = { scale: 1, x: 0, y: 0, w: 0, h: 0, source: null, gesture: null, mouse: null };
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const MAX_ZOOM = 4;

function updateViewerLanguage() {
    const copy = viewerText[currentLang] || viewerText.ru;
    viewer.setAttribute("aria-label", copy.dialog);
    viewer.querySelectorAll("[data-viewer-label]").forEach(button => {
        const label = copy[button.dataset.viewerLabel];
        button.setAttribute("aria-label", label);
        button.title = label;
        if (button.dataset.viewerText === "true") button.textContent = label;
    });
    document.getElementById("viewerInstructions").textContent = copy.instructions;
    document.querySelectorAll(".spread-hint").forEach(button => button.textContent = copy.hint);
}

function renderViewer() {
    const maxX = Math.max(0, (zoom.w * zoom.scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (zoom.h * zoom.scale - stage.clientHeight) / 2);
    zoom.x = clamp(zoom.x, -maxX, maxX);
    zoom.y = clamp(zoom.y, -maxY, maxY);
    viewerImage.style.transform = `translate(-50%, -50%) translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`;
    viewer.style.setProperty("--viewer-shade", (0.38 + 0.58 * (zoom.scale - 1) / (MAX_ZOOM - 1)).toFixed(3));
    viewerScale.textContent = `${Math.round(zoom.scale * 100)}%`;
    document.getElementById("viewerMinus").disabled = zoom.scale <= 1.001;
    document.getElementById("viewerPlus").disabled = zoom.scale >= MAX_ZOOM - 0.001;
}

function fitViewer() {
    if (viewer.hidden || !viewerImage.naturalWidth) return;
    const factor = Math.min(stage.clientWidth / viewerImage.naturalWidth, stage.clientHeight / viewerImage.naturalHeight);
    zoom.w = viewerImage.naturalWidth * factor;
    zoom.h = viewerImage.naturalHeight * factor;
    viewerImage.style.width = `${zoom.w}px`;
    viewerImage.style.height = `${zoom.h}px`;
    renderViewer();
}

function changeZoom(value, clientX, clientY) {
    const next = clamp(value, 1, MAX_ZOOM);
    const rect = stage.getBoundingClientRect();
    const px = (clientX ?? rect.left + rect.width / 2) - rect.left - rect.width / 2;
    const py = (clientY ?? rect.top + rect.height / 2) - rect.top - rect.height / 2;
    const ratio = next / zoom.scale;
    zoom.x = px - (px - zoom.x) * ratio;
    zoom.y = py - (py - zoom.y) * ratio;
    zoom.scale = next;
    renderViewer();
}

function openViewer(image, initialScale = 1) {
    if (!image || !viewer.hidden) return;
    zoom.source = image;
    zoom.scale = initialScale;
    zoom.x = zoom.y = 0;
    zoom.gesture = zoom.mouse = null;
    zoom.w = zoom.h = 0;
    viewerImage.alt = image.alt;
    viewerImage.src = image.currentSrc || image.src;
    viewerHalves.hidden = image.dataset.spread !== "true";
    viewer.hidden = false;
    els.body.classList.add("stop-scrolling");
    if (currentSwiper) currentSwiper.allowTouchMove = false;
    fitViewer();
    renderViewer();
    document.getElementById("viewerClose").focus({ preventScroll: true });
}

function closeViewer() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    zoom.gesture = zoom.mouse = null;
    els.body.classList.remove("stop-scrolling");
    if (currentSwiper) currentSwiper.allowTouchMove = true;
    if (zoom.source?.isConnected) zoom.source.focus({ preventScroll: true });
    zoom.source = null;
}

function resetAllCustomZooms() { closeViewer(); }

function touchGeometry(touches) {
    const a = touches[0], b = touches[1];
    return b ? { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2, d: Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY) }
             : { x: a.clientX, y: a.clientY, d: 0 };
}
function startGesture(touches) {
    if (!touches.length) { zoom.gesture = null; return; }
    const p = touchGeometry(touches);
    zoom.gesture = { ...p, count: Math.min(touches.length, 2), scale: zoom.scale, tx: zoom.x, ty: zoom.y };
}
function attachCustomMobileZoom() {
    document.querySelectorAll(".swiper-zoom-container img").forEach(image => {
        if (image.dataset.customZoomReady) return;
        image.dataset.customZoomReady = "1";
        image.addEventListener("click", () => {
            if (currentSwiper && !currentSwiper.allowClick) return;
            openViewer(image, image.dataset.spread === "true" ? 1 : 1.25);
        });
        image.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openViewer(image, image.dataset.spread === "true" ? 1 : 1.25); }
        });
        image.parentElement.addEventListener("touchstart", e => {
            if (e.touches.length !== 2 || !viewer.hidden) return;
            e.preventDefault();
            e.stopPropagation();
            openViewer(image);
            startGesture(e.touches);
        }, { passive: false });
    });
}

viewerImage.addEventListener("load", fitViewer);
window.addEventListener("resize", fitViewer);
viewer.addEventListener("click", e => { if (e.target === stage) closeViewer(); });
document.getElementById("viewerClose").addEventListener("click", closeViewer);
document.getElementById("viewerMinus").addEventListener("click", () => changeZoom(zoom.scale / 1.4));
document.getElementById("viewerPlus").addEventListener("click", () => changeZoom(zoom.scale * 1.4));
document.getElementById("viewerFit").addEventListener("click", () => changeZoom(1));
function showHalf(side) {
    zoom.scale = clamp(Math.max(2, 2 * stage.clientWidth / Math.max(1, zoom.w)), 1, MAX_ZOOM);
    zoom.x = side * zoom.w * zoom.scale / 4;
    zoom.y = 0;
    renderViewer();
}
document.getElementById("viewerLeft").addEventListener("click", () => showHalf(1));
document.getElementById("viewerRight").addEventListener("click", () => showHalf(-1));
stage.addEventListener("wheel", e => {
    e.preventDefault();
    changeZoom(zoom.scale * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
}, { passive: false });
stage.addEventListener("dblclick", e => { if (e.target === viewerImage) changeZoom(zoom.scale > 1.1 ? 1 : 2, e.clientX, e.clientY); });
stage.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target !== viewerImage) return;
    zoom.mouse = { x: e.clientX - zoom.x, y: e.clientY - zoom.y };
    viewerImage.setPointerCapture(e.pointerId);
});
stage.addEventListener("pointermove", e => {
    if (!zoom.mouse || e.pointerType !== "mouse") return;
    zoom.x = e.clientX - zoom.mouse.x;
    zoom.y = e.clientY - zoom.mouse.y;
    renderViewer();
});
["pointerup", "pointercancel", "lostpointercapture"].forEach(name => stage.addEventListener(name, () => zoom.mouse = null));
stage.addEventListener("touchstart", e => { e.preventDefault(); startGesture(e.touches); }, { passive: false });
// Document listeners also receive the original pinch that began on a carousel image.
document.addEventListener("touchmove", e => {
    if (viewer.hidden || !zoom.gesture || !e.touches.length) return;
    e.preventDefault();
    e.stopPropagation();
    const count = Math.min(e.touches.length, 2);
    if (count !== zoom.gesture.count) { startGesture(e.touches); return; }
    const p = touchGeometry(e.touches), g = zoom.gesture;
    const rect = stage.getBoundingClientRect();
    if (count === 2 && g.d > 0) {
        zoom.scale = clamp(g.scale * p.d / g.d, 1, MAX_ZOOM);
        const ratio = zoom.scale / g.scale;
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
        zoom.x = p.x - cx - (g.x - cx - g.tx) * ratio;
        zoom.y = p.y - cy - (g.y - cy - g.ty) * ratio;
    } else {
        zoom.x = g.tx + p.x - g.x;
        zoom.y = g.ty + p.y - g.y;
    }
    renderViewer();
}, { capture: true, passive: false });
document.addEventListener("touchend", e => {
    if (viewer.hidden || !zoom.gesture) return;
    startGesture(e.touches);
}, { capture: true, passive: true });
document.addEventListener("touchcancel", () => zoom.gesture = null, { passive: true });
document.addEventListener("keydown", e => {
    if (viewer.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeViewer(); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); changeZoom(zoom.scale * 1.4); }
    else if (e.key === "-") { e.preventDefault(); changeZoom(zoom.scale / 1.4); }
    else if (e.key === "Tab") {
        const controls = [...viewer.querySelectorAll("button:not(:disabled)")].filter(b => b.getClientRects().length);
        if (e.shiftKey && document.activeElement === controls[0]) { e.preventDefault(); controls.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === controls.at(-1)) { e.preventDefault(); controls[0].focus(); }
    }
});
/* ========= END FULLSCREEN IMAGE VIEWER ========= */

function initSwiper(initialSlide = 0) {
    destroySwiper();

    currentSwiper = new Swiper(".comic-swiper", {
        slidesPerView: 1,
        centeredSlides: true,
        spaceBetween: 0,
        grabCursor: !isMobile,
        autoHeight: false,
        initialSlide,
        preloadImages: false,
        updateOnWindowResize: true,
        resistanceRatio: 0.85,
        touchStartPreventDefault: false,
        observer: false,
        observeParents: false,
        observeSlideChildren: false,
        watchSlidesProgress: false,
        maxBackfaceHiddenSlides: 2,

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },

        pagination: {
            el: ".swiper-pagination",
            type: "fraction"
        },

        on: {
            init() {
                attachCustomMobileZoom();
                checkScroll();
                updateCurrentChapterLabel();
            },
            slideChange() {
                resetAllCustomZooms();
                checkScroll();
                updateCurrentChapterLabel();
            },
            transitionEnd() {
                checkScroll();
                updateCurrentChapterLabel();
            }
        }
    });

    refreshSwiper(120);
}

function loadComic(preserveSlide = false) {
    totalPages = isMobile ? PAGE_COUNTS[currentIssue].mobile : PAGE_COUNTS[currentIssue].desktop;
    updateChapters();
    updateAllPages();

    const initialSlide = preserveSlide && currentSwiper ? currentSwiper.activeIndex : 0;

    closeViewer();
    destroySwiper();
    buildSlides();
    initSwiper(Math.min(initialSlide, totalPages - 1));
    updateCurrentChapterLabel();
}

function openMenu() {
    els.sideMenu?.classList.add("open");
    els.menuOverlay?.classList.add("active");
    els.body.style.overflow = "hidden";
}

function closeMenu() {
    els.sideMenu?.classList.remove("open");
    els.menuOverlay?.classList.remove("active");
    els.body.style.overflow = "";
}

function showPage(pageId) {
    resetAllCustomZooms();

    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
    document.getElementById(pageId)?.classList.add("active");
    closeMenu();

    if (pageId === "mainPage") {
        [80, 220].forEach(refreshSwiper);
    }
}

function setLang(lang) {
    currentLang = lang;
    localStorage.setItem("comic-lang", lang);
    updateLang();
}

function scrollToStart() {
    resetAllCustomZooms();
    currentSwiper?.slideTo(0, 400);
}


function toggleTranslationNews(forceState) {
    if (!els.newsLangEntry || !els.newsLangToggle) return;

    const shouldOpen = typeof forceState === "boolean"
        ? forceState
        : !els.newsLangEntry.classList.contains("is-open");

    els.newsLangEntry.classList.toggle("is-open", shouldOpen);
    els.newsLangToggle.setAttribute("aria-expanded", String(shouldOpen));
    syncTranslationNewsHeight();
}


function openIssueFromNews(issueId) {
    currentIssue = issueId;
    setText(els.selectedIssue, issues[currentIssue].name[currentLang]);
    showPage("mainPage");

    window.setTimeout(() => {
        loadComic(false);
        renderIssueDropdown();
        renderChapterDropdown();
        currentSwiper?.slideTo(0, 0);
        updateCurrentChapterLabel();
    }, 100);
}

function handleResize() {
    clearTimeout(resizeTimer);

    resizeTimer = window.setTimeout(() => {
        const nextIsMobile = isMobileDevice();

        if (nextIsMobile !== isMobile) {
            isMobile = nextIsMobile;
            totalPages = isMobile ? PAGE_COUNTS[currentIssue].mobile : PAGE_COUNTS[currentIssue].desktop;
            loadComic(true);
            renderChapterDropdown();
            return;
        }

        if (currentSwiper && els.mainPage?.classList.contains("active")) {
            refreshSwiper();
        }

        syncTranslationNewsHeight();
    }, 180);
}

function init() {
    updateChapters();
    updateAllPages();
    detectTheme();
    updateLang();
    syncContactEmail();
    loadComic();
    syncTranslationNewsHeight();

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", () => window.setTimeout(handleResize, 150));
    window.addEventListener("load", () => [120, 400].forEach(refreshSwiper));

    systemDarkMedia.addEventListener("change", () => {
        if ((localStorage.getItem("comic-theme") || "system") === "system") {
            setTheme("system");
        }
    });

    els.scrollToTopBtn?.addEventListener("click", scrollToStart);

    els.headerThemeToggle?.querySelectorAll(".theme-toggle-segment").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.stopPropagation();
            const theme = button.dataset.theme;
            if (theme) setTheme(theme);
        });
    });

    document.getElementById("burgerBtn")?.addEventListener("click", openMenu);
    document.getElementById("menuCloseBtn")?.addEventListener("click", closeMenu);
    els.menuOverlay?.addEventListener("click", closeMenu);
    document.getElementById("homeMenuItem")?.addEventListener("click", () => showPage("mainPage"));
    document.getElementById("newsMenuItem")?.addEventListener("click", () => showPage("newsPage"));
    document.getElementById("contactsMenuItem")?.addEventListener("click", () => showPage("contactsPage"));
    document.getElementById("homeLogo")?.addEventListener("click", () => showPage("mainPage"));
    els.footerHomeLink?.addEventListener("click", (event) => {
        event.preventDefault();
        showPage("mainPage");
    });
    els.footerNewsLink?.addEventListener("click", (event) => {
        event.preventDefault();
        showPage("newsPage");
    });
    els.footerContactsLink?.addEventListener("click", (event) => {
        event.preventDefault();
        showPage("contactsPage");
    });
    document.getElementById("menuThemeItem")?.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleTheme();
    });

    els.issueSelector?.querySelector(".select-btn")?.addEventListener("click", (event) => {
        event.stopPropagation();
        els.issueSelector?.classList.toggle("open");
        els.chapterSelector?.classList.remove("open");
    });

    els.chapterSelector?.querySelector(".select-btn")?.addEventListener("click", (event) => {
        event.stopPropagation();
        els.chapterSelector?.classList.toggle("open");
        els.issueSelector?.classList.remove("open");
    });

    els.newsIssue1Link?.addEventListener("click", (event) => {
        event.preventDefault();
        openIssueFromNews(1);
    });

    els.newsIssue2Link?.addEventListener("click", (event) => {
        event.preventDefault();
        openIssueFromNews(2);
    });

    els.newsLangEntry?.addEventListener("click", (event) => {
        event.preventDefault();
        toggleTranslationNews();
    });

    document.addEventListener("click", () => {
        els.issueSelector?.classList.remove("open");
        els.chapterSelector?.classList.remove("open");
    });

    document.querySelectorAll(".menu-lang-option").forEach((option) => {
        option.addEventListener("click", (event) => {
            event.stopPropagation();
            setLang(option.dataset.lang);
            closeMenu();
        });
    });
}

init();
