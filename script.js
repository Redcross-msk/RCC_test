// Конфигурация визитки
const businessCardConfig = {
    // Основная информация
    fullName: "ЛЮБОВЬ СМИРНОВА",
    // Для vCard (в шапке не показываются)
    jobTitle: "",
    companyName: "",
    
    // Контактная информация (блок на странице)
    residenceAddress: "г. Москва, ул. Новочерёмушкинский проезд, д. 5, кв. 301",
    omsPolicy: "55-301-344489",
    workplaceName: "Российский красный крест",
    birthDate: "07.10.2001",
    heightCm: "150",
    weightKg: "60",
    // Для кнопок «Позвонить» / WhatsApp, если появятся в вёрстке
    phone: "+7 (977) 709-78-57",
    email: "lubov.smirnova@center-kino.ru",
    website: "https://center-kino.ru",
    
    // О себе
    aboutText: "Здесь вы можете рассказать о себе, своем опыте, достижениях и профессиональных целях. Это поможет потенциальным клиентам или работодателям лучше понять, кто вы и что можете предложить.",
    
    // Навыки
    skills: [
        { name: "Навык 1", level: 90 },
        { name: "Навык 2", level: 85 },
        { name: "Навык 3", level: 80 }
    ],
    
    // Социальные сети
    social: {
        telegram: "https://t.me/Lubov_k_kino",
        whatsapp: "https://wa.me/79001234567",
        linkedin: "https://linkedin.com/in/username",
        instagram: "https://instagram.com/username"
    },
    
    // Фото профиля
    profilePhoto: "https://via.placeholder.com/150x150/4F46E5/FFFFFF?text=Фото"
};

// Медицинская карта (модальное окно): диагноз, шаги первой помощи, таблица аллергий
const medicalCardConfig = {
    eyebrow: "Внимание! Прочтите при каждом заходе на страницу",
    headline: "У МЕНЯ АСТМА",
    firstAidSubtitle: "Что сделать при приступе астмы",
    firstAidSteps: [
        { tag: "Дыхание", text: "Помогите мне освободить горло и дыхательные пути." },
        { tag: "Положение", text: "Посадите меня в безопасное положение." },
        { tag: "Ингалятор", text: "Подайте мой ингалятор из сумки." },
        { tag: "ПОДОЖДИТЕ", text: "Побудьте со мной, пока мне не станет лучше." }
    ],
    allergies: [
        { label: "Аллергия на лекарства", has: false },
        { label: "Аллергия на наркоз", has: true },
        { label: "Аллергия на животных", has: false },
        { label: "Аллергия на латекс", has: false },
        { label: "Аллергия на пищевые продукты (орехи, морепродукты и др.)", has: false },
        { label: "Аллергия на укусы насекомых", has: false },
        { label: "Аллергия на пыльцу (поллиноз)", has: false },
        { label: "Аллергия на йод и контрастные препараты (рентген / МРТ)", has: false }
    ]
};

/** Открытие медмодалки (кнопка + авто при загрузке) */
let openMedicalCardModalFn = null;

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

/** Только http(s) для ссылок из разметки (защита от javascript: и т.п.) */
function safeHttpUrl(url) {
    const s = String(url || "").trim();
    return /^https?:\/\//i.test(s) ? s : "#";
}

/** Нормализация номера для tel: (РФ: 8XXXXXXXXXX → +7…) */
function phoneDigitsToTelHref(raw) {
    const d = String(raw || "").replace(/\D/g, "");
    if (!d) return "#";
    if (d.startsWith("8") && d.length === 11) return "tel:+7" + d.slice(1);
    if (d.startsWith("7") && d.length === 11) return "tel:+" + d;
    return "tel:+" + d;
}

/** Отображение номера для экрана */
function formatPhoneRuDisplay(raw) {
    const d = String(raw || "").replace(/\D/g, "");
    let n = d;
    if (n.startsWith("8") && n.length === 11) n = "7" + n.slice(1);
    if (n.length === 11 && n.startsWith("7")) {
        return `+7 (${n.slice(1, 4)}) ${n.slice(4, 7)}-${n.slice(7, 9)}-${n.slice(9, 11)}`;
    }
    return d ? "+" + d : "";
}

// Контакты родственников (модальное окно)
const relativesContactsConfig = {
    title: "Контакты родственников",
    relatives: [
        { name: "ИВАН ИВАНОВ", relation: "ОТЕЦ", phone: "88000005552" },
        { name: "ИВАННА ИВАНОВА", relation: "МАТЬ", phone: "88000005552" }
    ]
};

/**
 * Памятки первой помощи: пошаговые алгоритмы по общепринятым рекомендациям для населения
 * (вызов 103/112, базовая первая помощь, СЛР 30:2 для взрослых).
 * Ссылки — для самопроверки; при расхождениях ориентируйтесь на актуальные инструкции врачей и Минздрава РФ.
 */
const firstAidMemosConfig = {
    ambulance: {
        title: "Вызов скорой медицинской помощи",
        lead: "В России действуют номера 103 (скорая помощь) и 112 (единый номер экстренных служб). Звонок бесплатный с мобильного и городского телефона.",
        steps: [
            "Наберите 103 или 112. Если линия занята, попробуйте второй номер.",
            "Сразу коротко назовите суть: что случилось и насколько срочно (например: нет сознания, сильное кровотечение, боль в груди, удушье).",
            "Назовите точный адрес: населённый пункт, улица, дом, подъезд, этаж, квартира; есть ли домофон и код; ориентиры у подъезда.",
            "Опишите состояние пострадавшего: есть ли сознание, дышит ли нормально, есть ли кровотечение, температура, известные болезни.",
            "Сообщите ФИО и возраст пострадавшего; если не знаете — пол и примерный возраст.",
            "Оставьте свой номер телефона; назовите, кем вы приходитесь пострадавшему или что вы случайный свидетель.",
            "Отвечайте на вопросы диспетчера чётко; не кладите трубку, пока вызов не принят и диспетчер не сказал, что можно завершить разговор.",
            "Выполняйте указания: подготовьте проход к квартире, встретьте бригаду, не перемещайте пострадавшего без крайней необходимости."
        ],
        references: [
            { label: "МЧС России — как правильно вызвать скорую", url: "https://mchs.gov.ru/deyatelnost/bezopasnost-grazhdan/kak-pravilno-vyzvat-skoruyu_5" },
            { label: "НТЛПП Красного Креста — вызов скорой", url: "https://redcross-mosuvao.ru/blog/detail/kak-pravilno-vyzyvat-skoruyu-meditsinskuyu-pomoshch/" }
        ]
    },
    unconscious: {
        title: "Помощь человеку без сознания",
        lead: "Для взрослого пострадавшего. Если есть подозрение на травму шеи — не запрокидывайте голову резко; при необходимости фиксируйте голову и шею до приезда помощи.",
        steps: [
            "Убедитесь, что вам и пострадавшему ничто не угрожает (трафик, ток, дым, агрессия).",
            "Проверьте сознание: громко окликните, осторожно встряхните за плечи.",
            "Если нет реакции — немедленно вызовите скорую (103 или 112).",
            "Запрокиньте голову и приподнимите подбородок, чтобы открыть дыхательные пути (если нет явной травмы шеи).",
            "Не дольше 10 секунд проверьте нормальное дыхание: движение грудной клетки, звук, ощущение выдоха на щеке.",
            "Если дыхание есть и оно нормальное — уложите в устойчивое боковое положение и следите за дыханием до приезда бригады.",
            "Если дыхания нет или оно ненормальное (редкие «вздохи») — немедленно начинайте сердечно-лёгочную реанимацию (памятка «СЛР»).",
            "При рвоте или слабости пульса продолжайте наблюдение; при ухудшении снова сообщите диспетчеру."
        ],
        references: [
            { label: "Минздрав РФ — универсальный алгоритм первой помощи", url: "https://minzdrav.gov.ru/documents/9801-universalnyy-algoritm-okazaniya-pervoy-pomoschi" }
        ]
    },
    bleeding: {
        title: "Помощь при наружном кровотечении",
        lead: "Защитите себя: перчатки, плёнка или пакет на руки. Сильное кровотечение — угроза жизни: вызывайте скорую.",
        steps: [
            "Оцените безопасность места и своё средство защиты.",
            "Вызовите 103/112 при сильном кровотечении, множественных ранах, бледности, слабости, спутанности пострадавшего.",
            "Остановите кровотечение прямым давлением на рану чистой салфеткой, бинтом или сложенной тканью; держите давление непрерывно 10–15 минут.",
            "Приподнимите повреждённую конечность выше уровня сердца, если нет перелома и это не усиливает боль.",
            "При сильном пульсирующем (артериальном) кровотечении дополнительно прижмите артерию проксимальнее раны к кости, затем наложите плотную давящую повязку.",
            "Жгут накладывайте только при жизнеугрожающем артериальном кровотечении на конечности, если прямое давление не останавливает кровь; под жгут обязательно подложите ткань; запишите время наложения и передайте врачам; не оставляйте более 1 часа (на холоде — меньше).",
            "Укройте пострадавшего, уберегите от переохлаждения.",
            "Контролируйте состояние до приезда помощи; при ослаблении давления и снова сильной кровопотере усильте прижатие и обновите вызов."
        ],
        references: [
            { label: "Минздрав РФ — материалы по первой помощи", url: "https://minzdrav.gov.ru/documents/9801-universalnyy-algoritm-okazaniya-pervoy-pomoschi" }
        ]
    },
    cpr: {
        title: "Сердечно-лёгочная реанимация (СЛР)",
        lead: "Для взрослого без сознания и без нормального дыхания. Базовый цикл обученных спасателей: 30 компрессий грудной клетки и 2 искусственных вдоха (30:2). Если не готовы к вдохам — делайте непрерывные компрессии.",
        steps: [
            "Убедитесь в безопасности; пострадавший на спине на твёрдой ровной поверхности.",
            "Проверьте реакцию: нет ответа на оклик и лёгкое воздействие на плечи.",
            "Попросите кого-то вызвать 103/112 и принести АВД. Если вы один — после проверки отсутствия дыхания начните с 30 компрессий, затем позвоните с громкой связи и продолжайте.",
            "До 10 секунд оцените нормальное дыхание; при отсутствии или только редких ненормальных вздохах начинайте СЛР.",
            "Кладите основание одной ладони на центр грудины (нижняя половина грудины), вторую ладонь сверху, руки прямые; нажимайте глубиной 5–6 см, частотой 100–120 в минуту, полностью отпуская грудную клетку между нажатиями.",
            "После 30 компрессий сделайте 2 вдоха «рот-рот» по 1 секунде каждый, если есть защита или это ваш близкий человек; иначе продолжайте только компрессии без длительных пауз.",
            "Повторяйте циклы 30:2; по возможности меняйтесь с напарником каждые 2 минуты из-за усталости.",
            "Как только доступен АВД — включите его, приклейте электроды и следуйте голосовым инструкциям.",
            "Не прекращайте реанимацию до приезда помощи, явного пробуждения или если физически не можете продолжать."
        ],
        references: [
            { label: "Международный консенсус по СЛР (обзор, PDF)", url: "https://cprguidelines.eu/" },
            { label: "MSD Manuals — СЛР взрослых (справочно)", url: "https://www.msdmanuals.com/ru-ru/professional/%D0%BC%D0%B5%D0%B4%D0%B8%D1%86%D0%B8%D0%BD%D0%B0-%D0%BA%D1%80%D0%B8%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D1%85-%D1%81%D0%BE%D1%81%D1%82%D0%BE%D1%8F%D0%BD%D0%B8%D0%B9/%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0-%D1%81%D0%B5%D1%80%D0%B4%D1%86%D0%B0-%D0%B8-%D1%81%D0%B5%D1%80%D0%B4%D0%B5%D1%87%D0%BD%D0%BE-%D0%BB%D0%B5%D0%B3%D0%BE%D1%87%D0%BD%D0%B0%D1%8F-%D1%80%D0%B5%D0%B0%D0%BD%D0%B8%D0%BC%D0%B0%D1%86%D0%B8%D1%8F-%D1%81%D0%BB%D1%80/%D1%81%D0%B5%D1%80%D0%B4%D0%B5%D1%87%D0%BD%D0%BE-%D0%BB%D0%B5%D0%B3%D0%BE%D1%87%D0%BD%D0%B0%D1%8F-%D1%80%D0%B5%D0%B0%D0%BD%D0%B8%D0%BC%D0%B0%D1%86%D0%B8%D1%8F-%D1%81%D0%BB%D1%80-%D0%B2%D0%B7%D1%80%D0%BE%D1%81%D0%BB%D1%8B%D1%85-%D0%BF%D0%B0%D1%86%D0%B8%D0%B5%D0%BD%D1%82%D0%BE%D0%B2" }
        ]
    }
};

function setupFirstAidMemoModal() {
    const modal = document.getElementById("first-aid-memo-modal");
    const closeBtn = document.getElementById("first-aid-memo-close");
    const titleEl = document.getElementById("first-aid-memo-title");
    const leadEl = document.getElementById("first-aid-memo-lead");
    const stepsEl = document.getElementById("first-aid-memo-steps");
    const sourceEl = document.getElementById("first-aid-memo-source");
    const triggers = document.querySelectorAll("[data-first-aid]");
    if (!modal || !closeBtn || !titleEl || !leadEl || !stepsEl || !sourceEl || triggers.length === 0) return;

    let lastFocus = null;

    function getFocusable() {
        return modal.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
    }

    function renderSource(refs) {
        if (!refs || refs.length === 0) {
            sourceEl.innerHTML = "";
            sourceEl.hidden = true;
            return;
        }
        const links = refs
            .map(
                (r) =>
                    `<a href="${safeHttpUrl(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)}</a>`
            )
            .join(" · ");
        sourceEl.innerHTML = `<span class="first-aid-memo-source-label">Проверить по материалам: </span>${links}`;
        sourceEl.hidden = false;
    }

    function openMemo(key) {
        const cfg = firstAidMemosConfig[key];
        if (!cfg) return;
        lastFocus = document.activeElement;
        titleEl.textContent = cfg.title || "";
        if (cfg.lead) {
            leadEl.textContent = cfg.lead;
            leadEl.hidden = false;
        } else {
            leadEl.textContent = "";
            leadEl.hidden = true;
        }
        stepsEl.innerHTML = (cfg.steps || [])
            .map((t) => `<li>${escapeHtml(String(t))}</li>`)
            .join("");
        renderSource(cfg.references);
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeBtn.focus();
    }

    function closeMemo() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (lastFocus && typeof lastFocus.focus === "function") {
            lastFocus.focus();
        }
    }

    triggers.forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-first-aid");
            if (key) openMemo(key);
        });
    });

    closeBtn.addEventListener("click", closeMemo);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeMemo();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
            e.preventDefault();
            closeMemo();
        }
    });

    modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || !modal.classList.contains("is-open")) return;
        const nodes = getFocusable();
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });
}

function setupRelativesModal() {
    const openBtn = document.getElementById("relatives-open-btn");
    const modal = document.getElementById("relatives-modal");
    const closeBtn = document.getElementById("relatives-modal-close");
    const titleEl = document.getElementById("relatives-modal-title");
    const listEl = document.getElementById("relatives-modal-list");
    if (!openBtn || !modal || !closeBtn || !titleEl || !listEl) return;

    titleEl.textContent = relativesContactsConfig.title;
    listEl.innerHTML = (relativesContactsConfig.relatives || [])
        .map((r) => {
            const tel = phoneDigitsToTelHref(r.phone);
            const display = formatPhoneRuDisplay(r.phone);
            return `<article class="relative-card">
                <div class="relative-card-text">
                    <h3 class="relative-name">${escapeHtml(r.name)}</h3>
                    <p class="relative-relation">${escapeHtml(r.relation)}</p>
                    <p class="relative-phone">${escapeHtml(display)}</p>
                </div>
                <a class="relative-call-btn" href="${tel}"><i class="fas fa-phone" aria-hidden="true"></i><span>Позвонить</span></a>
            </article>`;
        })
        .join("");

    let lastFocus = null;

    function getFocusable() {
        return modal.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
    }

    function openModal() {
        lastFocus = document.activeElement;
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (lastFocus && typeof lastFocus.focus === "function") {
            lastFocus.focus();
        }
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
            e.preventDefault();
            closeModal();
        }
    });

    modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || !modal.classList.contains("is-open")) return;
        const nodes = getFocusable();
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });
}

function setupMedicalCardModal() {
    const openBtn = document.getElementById("medical-card-btn");
    const modal = document.getElementById("medical-modal");
    const closeBtn = document.getElementById("medical-modal-close");
    const eyebrowEl = document.getElementById("medical-modal-eyebrow");
    const headline = document.getElementById("medical-modal-headline");
    const aidHeading = document.getElementById("medical-first-aid-heading");
    const list = document.getElementById("medical-first-aid-list");
    const allergiesList = document.getElementById("medical-allergies-list");
    const allergiesSection = document.getElementById("medical-allergies-section");
    if (!openBtn || !modal || !closeBtn || !headline || !aidHeading || !list || !allergiesList || !allergiesSection) return;

    modal.classList.remove("is-open");
    modal.setAttribute("hidden", "");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (eyebrowEl) {
        eyebrowEl.textContent = medicalCardConfig.eyebrow || "";
        eyebrowEl.hidden = !medicalCardConfig.eyebrow;
    }
    headline.textContent = medicalCardConfig.headline;
    aidHeading.textContent = medicalCardConfig.firstAidSubtitle;
    list.innerHTML = medicalCardConfig.firstAidSteps
        .map((step, i) => {
            const text = typeof step === "string" ? step : step.text;
            const tag = typeof step === "object" && step.tag
                ? `<span class="aid-tag">${escapeHtml(step.tag)}</span>`
                : "";
            return `<li class="medical-aid-step">
                <div class="aid-step-top">
                    <span class="aid-index" aria-hidden="true">${i + 1}</span>
                    ${tag}
                </div>
                <p class="aid-line">${escapeHtml(text)}</p>
            </li>`;
        })
        .join("");

    allergiesList.innerHTML = medicalCardConfig.allergies
        .map((row) => {
            const mark = row.has
                ? '<span class="allergy-mark allergy-mark--yes">есть</span>'
                : '<span class="allergy-mark allergy-mark--no">нету</span>';
            return `<div class="allergy-row">
                <span class="allergy-name">${escapeHtml(row.label)}</span>
                ${mark}
            </div>`;
        })
        .join("");

    let lastFocus = null;

    function getFocusable() {
        return modal.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
    }

    function openModal(opts = {}) {
        const showAllergies = opts.showAllergies !== false;
        allergiesSection.hidden = !showAllergies;
        allergiesSection.setAttribute("aria-hidden", showAllergies ? "false" : "true");
        lastFocus = document.activeElement;
        modal.removeAttribute("hidden");
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("hidden", "");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (lastFocus && typeof lastFocus.focus === "function") {
            lastFocus.focus();
        }
    }

    openMedicalCardModalFn = () => openModal({ showAllergies: false });

    openBtn.addEventListener("click", () => openModal({ showAllergies: true }));
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
            e.preventDefault();
            closeModal();
        }
    });

    modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || !modal.classList.contains("is-open")) return;
        const nodes = getFocusable();
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });
}

/** Возраст в полных годах по дате ДД.ММ.ГГГГ на указанную дату (по умолчанию сегодня). */
function ageFromDdMmYyyy(birthDateStr, refDate) {
    const ref = refDate instanceof Date ? refDate : new Date();
    const m = String(birthDateStr || "").trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (!m) return null;
    const day = parseInt(m[1], 10);
    const month = parseInt(m[2], 10) - 1;
    const year = parseInt(m[3], 10);
    const birth = new Date(year, month, day);
    if (birth.getFullYear() !== year || birth.getMonth() !== month || birth.getDate() !== day) return null;
    let age = ref.getFullYear() - birth.getFullYear();
    const moDiff = ref.getMonth() - birth.getMonth();
    if (moDiff < 0 || (moDiff === 0 && ref.getDate() < birth.getDate())) age--;
    return age;
}

function russianYearsWord(n) {
    const age = Math.floor(Math.abs(n));
    const m100 = age % 100;
    const m10 = age % 10;
    if (m100 >= 11 && m100 <= 14) return "лет";
    if (m10 === 1) return "год";
    if (m10 >= 2 && m10 <= 4) return "года";
    return "лет";
}

function formatNamePart(part) {
    const s = String(part || "").trim();
    if (!s) return "";
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function splitDisplayName(fullName) {
    const raw = String(fullName || "").trim();
    if (!raw) return { given: "", family: "" };
    const parts = raw.split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
        return { given: formatNamePart(parts[0]), family: "" };
    }
    const family = parts[parts.length - 1];
    const given = parts.slice(0, -1).join(" ");
    return { given: formatNamePart(given), family: formatNamePart(family) };
}

function formatBirthLineWithAge(birthDateStr) {
    const date = String(birthDateStr || "").trim();
    if (!date) return "";
    const age = ageFromDdMmYyyy(date);
    if (age === null || age < 0) return date;
    return `${date} (${age} ${russianYearsWord(age)})`;
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeBusinessCard();
    startLoadingAnimation();
});

// Инициализация визитки
function initializeBusinessCard() {
    // Имя и фамилия в шапке (две строки)
    const nameHeading = document.getElementById("full-name");
    const nameGiven = document.getElementById("name-given");
    const nameFamily = document.getElementById("name-family");
    const { given, family } = splitDisplayName(businessCardConfig.fullName);
    if (nameGiven) nameGiven.textContent = given;
    if (nameFamily) nameFamily.textContent = family;
    if (nameHeading) nameHeading.setAttribute("aria-label", businessCardConfig.fullName);
    
    // Контактная информация
    const resEl = document.getElementById('contact-residence');
    const omsEl = document.getElementById('contact-oms');
    const workEl = document.getElementById('contact-workplace');
    const birthLineEl = document.getElementById('contact-birth-line');
    const heightEl = document.getElementById('contact-height');
    const weightEl = document.getElementById('contact-weight');
    if (resEl) resEl.textContent = businessCardConfig.residenceAddress || '';
    if (omsEl) omsEl.textContent = businessCardConfig.omsPolicy || '';
    if (workEl) workEl.textContent = businessCardConfig.workplaceName || '';
    if (birthLineEl) birthLineEl.textContent = formatBirthLineWithAge(businessCardConfig.birthDate);
    if (heightEl) {
        const hc = businessCardConfig.heightCm;
        heightEl.textContent = hc !== undefined && hc !== '' ? `${hc} см`.replace(/\s+/g, ' ').trim() : '';
    }
    if (weightEl) {
        const wk = businessCardConfig.weightKg;
        weightEl.textContent = wk !== undefined && wk !== '' ? `${wk} кг`.replace(/\s+/g, ' ').trim() : '';
    }
    
    // Заполнение информации о себе (секция может быть удалена)
    const aboutEl = document.getElementById('about-text');
    if (aboutEl) {
        aboutEl.textContent = businessCardConfig.aboutText;
    }
    
    // Заполнение навыков (секция может быть удалена)
    const skillsContainerProbe = document.getElementById('skills-container');
    if (skillsContainerProbe) {
        populateSkills();
    }
    
    // Заполнение социальных сетей
    populateSocialLinks();
    
    // Заполнение фото профиля
    // Локальное фото профиля по умолчанию (если есть)
    const profilePhotoEl = document.getElementById('profile-photo');
    if (businessCardConfig.profilePhoto) {
        profilePhotoEl.src = businessCardConfig.profilePhoto;
    } else {
        profilePhotoEl.src = 'images/profile1.jpg';
    }
    
    // Настройка кнопок действий
    setupActionButtons();

    // Кликабельность элементов контактов
    enableInteractiveContacts();

    setupMedicalCardModal();
    setupRelativesModal();
    setupFirstAidMemoModal();
}

// Заполнение навыков
function populateSkills() {
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = '';
    
    businessCardConfig.skills.forEach(skill => {
        const skillElement = document.createElement('div');
        skillElement.className = 'skill-item';
        skillElement.innerHTML = `
            <span class="skill-name">${skill.name}</span>
            <div class="skill-level">
                <div class="skill-bar" style="width: ${skill.level}%"></div>
            </div>
        `;
        skillsContainer.appendChild(skillElement);
    });
}

// Заполнение социальных сетей
function populateSocialLinks() {
    const social = businessCardConfig.social;
    
    const tgEl = document.getElementById('telegram');
    if (tgEl && social.telegram) tgEl.href = social.telegram;
    const waEl = document.getElementById('whatsapp');
    if (waEl && social.whatsapp) waEl.href = social.whatsapp;
    const liEl = document.getElementById('linkedin');
    if (liEl && social.linkedin) liEl.href = social.linkedin;
    const igEl = document.getElementById('instagram');
    if (igEl && social.instagram) igEl.href = social.instagram;
}

function openYandexMapForText(text) {
    const addr = encodeURIComponent((text || '').trim());
    if (!addr) return;
    window.open(`https://yandex.ru/maps/?text=${addr}`, '_blank');
}

// Клики по блокам контактов: карта, копирование полиса
function enableInteractiveContacts() {
    const residenceRow = document.querySelector('.contact-item[data-action="map"]');
    const residenceText = document.getElementById('contact-residence');
    if (residenceRow && residenceText) {
        residenceRow.addEventListener('click', () => {
            openYandexMapForText(residenceText.textContent || businessCardConfig.residenceAddress);
        });
    }

    const workRow = document.querySelector('.contact-item[data-action="map-work"]');
    const workText = document.getElementById('contact-workplace');
    if (workRow && workText) {
        workRow.addEventListener('click', () => {
            openYandexMapForText(workText.textContent || businessCardConfig.workplaceName);
        });
    }

    const omsRow = document.querySelector('.contact-item[data-action="copy-oms"]');
    const omsText = document.getElementById('contact-oms');
    if (omsRow && omsText) {
        omsRow.addEventListener('click', () => {
            const v = (omsText.textContent || businessCardConfig.omsPolicy || '').trim();
            if (v) {
                copyToClipboard(v);
                showNotification('Номер полиса скопирован');
            }
        });
    }
}

// Настройка кнопок действий
function setupActionButtons() {
    const callBtn = document.getElementById('call-btn');
    const msgBtn = document.getElementById('message-btn');
    const shareBtn = document.getElementById('share-btn');

    if (callBtn) {
        callBtn.addEventListener('click', function() {
            window.location.href = `tel:${businessCardConfig.phone}`;
        });
    }
    if (msgBtn) {
        msgBtn.addEventListener('click', function() {
            const message = `Здравствуйте! Я заинтересован в ваших услугах.`;
            const whatsappUrl = `https://wa.me/${businessCardConfig.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                const subtitle = (businessCardConfig.jobTitle || "").trim();
                const title = subtitle
                    ? `${businessCardConfig.fullName} — ${subtitle}`
                    : businessCardConfig.fullName;
                navigator.share({
                    title,
                    text: `Посмотрите визитку ${businessCardConfig.fullName}`,
                    url: window.location.href
                });
            } else {
                copyToClipboard(window.location.href);
                showNotification('Ссылка скопирована в буфер обмена!');
            }
        });
    }
}

// Анимация загрузки (синхрон с CSS .loading-cross — ~1.85s)
function startLoadingAnimation() {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    const body = document.body;
    if (!loadingScreen || !mainContent) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mainDelayMs = reduceMotion ? 450 : 1950;
    const hardCapMs = 6000;

    let revealed = false;
    const reveal = () => {
        if (revealed) return;
        revealed = true;
        loadingScreen.setAttribute('aria-busy', 'false');
        if (!loadingScreen.classList.contains('hidden')) loadingScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        body.classList.remove('lock-scroll');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
        animateSections();
        const medicalOpenDelayMs = reduceMotion ? 250 : 450;
        setTimeout(() => {
            if (typeof openMedicalCardModalFn === 'function') {
                openMedicalCardModalFn();
            }
        }, medicalOpenDelayMs);
    };

    setTimeout(reveal, mainDelayMs);
    setTimeout(reveal, hardCapMs);
}

// Анимация появления секций
function animateSections() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
}

// Копирование в буфер обмена
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback для старых браузеров
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// Показ уведомлений
function showNotification(message) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-size: 14px;
    `;
    
    document.body.appendChild(notification);
    
    // Показываем уведомление
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Скрываем через 3 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Обработка касаний для мобильных устройств
function setupTouchHandlers() {
    // Добавляем класс для активного состояния при касании
    const touchElements = document.querySelectorAll('.contact-item, .social-item, .action-btn');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Адаптация под размер экрана
function handleResize() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// Обработчики событий
window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);

// Инициализация обработчиков касаний
setupTouchHandlers();

// Обработка ошибок загрузки изображений
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('Ошибка загрузки изображения:', e.target.src);
        if (e.target.id === 'profile-photo') {
            // Локальный фолбэк для фото профиля
            e.target.src = 'images/profile1.jpg';
        }
    }
}, true);

// Логирование успешной загрузки изображений
document.addEventListener('load', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('Изображение успешно загружено:', e.target.src);
    }
}, true);

// Добавление поддержки PWA (Progressive Web App)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Здесь можно зарегистрировать Service Worker для офлайн работы
        console.log('PWA support available');
    });
}

// Анимация прогресс-бара загрузки
// Прогресс-бар удалён вместе с оверлеем

// Добавление эффекта параллакса для фона
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.backgroundPosition = `center ${speed}px`;
    }
});

// Улучшенная поддержка мобильных устройств
function enhanceMobileExperience() {
    // Предотвращение масштабирования при двойном касании
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Улучшение скролла на iOS
    document.body.style.webkitOverflowScrolling = 'touch';
}

// Инициализация улучшений для мобильных устройств
enhanceMobileExperience();
