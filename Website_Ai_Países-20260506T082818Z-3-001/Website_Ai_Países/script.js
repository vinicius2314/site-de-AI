const countries = [
    {
        name: "MOLDÁVIA",
        flag: "https://flagcdn.com/w160/md.png",
        capital: "Chisinau",
        region: "Europa de Leste",
        details: ["Moeda: Leu moldavo", "Idioma: Romeno", "População: ~2,5M"],
        image: "file:///C:/Users/black/.cursor/projects/c-Users-black-Downloads-Website-Ai-Pa-ses-20260506T082818Z-3-001/assets/c__Users_black_AppData_Roaming_Cursor_User_workspaceStorage_2b6e287bfd1093236ac933bef1d1a1f0_images_chisinau-9026fe3f-792f-41da-bbbe-51748867e288.png",
        fallbackImage: "https://images.unsplash.com/photo-1704015852693-86011a089500?q=80&w=1880&auto=format&fit=crop",
        sections: [
            {
                title: "Breve História",
                content: "A Moldávia tem origem no antigo Principado da Moldávia e atravessou períodos sob influência otomana, russa e soviética. Após o fim da URSS, declarou independência em 1991 e iniciou um percurso de consolidação institucional."
            },
            {
                title: "Justificação de Adesão à UE",
                content: "A adesão é entendida como um caminho para estabilidade política, fortalecimento democrático e modernização económica, reduzindo vulnerabilidades geopolíticas na fronteira leste europeia."
            },
            {
                title: "Mais-valias para a UE",
                content: "A Moldávia reforça o eixo agrícola europeu, especialmente com a tradição vitivinícola de Milestii Mici, e contribui para maior coesão e segurança regional."
            },
            {
                title: "Curiosidade",
                content: "Milestii Mici possui uma das maiores caves subterrâneas do mundo, com centenas de quilómetros de túneis dedicados ao vinho."
            }
        ]
    },
    {
        name: "TURQUIA",
        flag: "https://flagcdn.com/w160/tr.png",
        capital: "Ancara",
        region: "Ponte Europa-Ásia",
        details: ["Moeda: Lira turca", "Idioma: Turco", "População: ~85M"],
        image: "file:///C:/Users/black/.cursor/projects/c-Users-black-Downloads-Website-Ai-Pa-ses-20260506T082818Z-3-001/assets/c__Users_black_AppData_Roaming_Cursor_User_workspaceStorage_2b6e287bfd1093236ac933bef1d1a1f0_images_ancara-cfb8fede-7c41-4bbd-8038-3a78f53e0773.png",
        fallbackImage: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=1880&auto=format&fit=crop",
        sections: [
            {
                title: "Breve História",
                content: "A Turquia moderna surge em 1923 com a fundação da República por Mustafa Kemal Atatürk, após o período imperial otomano e uma ampla agenda de reformas institucionais."
            },
            {
                title: "Justificação de Adesão à UE",
                content: "A integração europeia é vista como alavanca de cooperação económica, convergência regulatória e aprofundamento de relações com os parceiros ocidentais."
            },
            {
                title: "Mais-valias para a UE",
                content: "Com posição estratégica no Bósforo, a Turquia oferece valor logístico, energético e comercial, além de uma economia ampla e conectada entre Europa e Ásia."
            },
            {
                title: "Curiosidade",
                content: "Istambul é uma das poucas metrópoles do mundo distribuídas em dois continentes, ligando fisicamente Europa e Ásia."
            }
        ]
    },
    {
        name: "UCRÂNIA",
        flag: "https://flagcdn.com/w160/ua.png",
        capital: "Kyiv",
        region: "Europa de Leste",
        details: ["Moeda: Hryvnia", "Idioma: Ucraniano", "População: ~36M"],
        image: "file:///C:/Users/black/.cursor/projects/c-Users-black-Downloads-Website-Ai-Pa-ses-20260506T082818Z-3-001/assets/c__Users_black_AppData_Roaming_Cursor_User_workspaceStorage_2b6e287bfd1093236ac933bef1d1a1f0_images_variant-ff114830-edaa-42e9-88fe-071965da446b.png",
        fallbackImage: "https://images.unsplash.com/photo-1561542326-6b6f6de2816f?q=80&w=1880&auto=format&fit=crop",
        sections: [
            {
                title: "Breve História",
                content: "Com raízes históricas na Rus de Kiev, a Ucrânia passou por diferentes domínios imperiais e tornou-se independente em 1991. Nos últimos anos, enfrentou forte pressão geopolítica e guerra."
            },
            {
                title: "Justificação de Adesão à UE",
                content: "A adesão representa uma estratégia de segurança, reconstrução e convergência institucional, com foco em estabilidade e integração de longo prazo."
            },
            {
                title: "Mais-valias para a UE",
                content: "A Ucrânia é central na segurança alimentar europeia pela sua capacidade agrícola e acrescenta peso geoestratégico à política externa e de defesa da UE."
            },
            {
                title: "Curiosidade",
                content: "Os Montes Cárpatos ucranianos formam uma das paisagens naturais mais emblemáticas da Europa de Leste, com biodiversidade rica e tradição cultural local."
            }
        ]
    }
];

const ui = {
    appWindow: document.querySelector(".app-window"),
    mainBg: document.getElementById("mainBg"),
    maskTransition: document.getElementById("maskTransition"),
    maskLeft: document.getElementById("maskLeft"),
    maskRight: document.getElementById("maskRight"),
    countryTitle: document.getElementById("countryTitle"),
    countryFlag: document.getElementById("countryFlag"),
    countryMeta: document.getElementById("countryMeta"),
    countryFacts: document.getElementById("countryFacts"),
    currentSlide: document.getElementById("currentSlide"),
    dots: Array.from(document.querySelectorAll(".dot")),
    nextBtn: document.getElementById("nextBtn"),
    quizBtn: document.getElementById("quizBtn"),
    prevBtn: document.getElementById("prevBtn"),
    exploreBtn: document.getElementById("exploreBtn"),
    infoPanel: document.getElementById("infoPanel"),
    panelCountry: document.getElementById("panelCountry"),
    panelFlag: document.getElementById("panelFlag"),
    panelSubtitle: document.getElementById("panelSubtitle"),
    panelContent: document.getElementById("panelContent"),
    closePanel: document.getElementById("closePanel"),
    quizPanel: document.getElementById("quizPanel"),
    closeQuizPanel: document.getElementById("closeQuizPanel"),
    quizQuestion: document.getElementById("quizQuestion"),
    quizOptions: document.getElementById("quizOptions"),
    quizFeedback: document.getElementById("quizFeedback"),
    quizMeta: document.getElementById("quizMeta"),
    quizScore: document.getElementById("quizScore"),
    quizNextBtn: document.getElementById("quizNextBtn"),
    titleArea: document.querySelector(".title-area"),
    introScreen: document.getElementById("introScreen"),
    enterSiteBtn: document.getElementById("enterSiteBtn")
};

let activeIndex = 0;
let isAnimating = false;
let touchStartY = 0;
let touchEndY = 0;
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizFinished = false;

const quizQuestions = [
    { question: "Qual é a capital da Moldávia?", options: ["Chisinau", "Kyiv", "Ancara"], answer: "Chisinau" },
    { question: "Que país liga Europa e Ásia?", options: ["Turquia", "Moldávia", "Ucrânia"], answer: "Turquia" },
    { question: "Qual é a moeda da Ucrânia?", options: ["Leu moldavo", "Lira turca", "Hryvnia"], answer: "Hryvnia" },
    { question: "A Moldávia é conhecida por qual setor?", options: ["Vitivinícola", "Petrolífero", "Aeroespacial"], answer: "Vitivinícola" },
    { question: "Qual é o idioma principal da Turquia?", options: ["Turco", "Romeno", "Ucraniano"], answer: "Turco" },
    { question: "Qual destes países utiliza a hryvnia?", options: ["Moldávia", "Ucrânia", "Turquia"], answer: "Ucrânia" },
    { question: "Qual é a capital da Turquia?", options: ["Istambul", "Ancara", "Esmirna"], answer: "Ancara" },
    { question: "A Moldávia localiza-se em que região?", options: ["Europa de Leste", "Balcãs Ocidentais", "Norte de África"], answer: "Europa de Leste" },
    { question: "Que país é frequentemente descrito como ponte entre continentes?", options: ["Turquia", "Ucrânia", "Moldávia"], answer: "Turquia" },
    { question: "Qual é a capital da Ucrânia?", options: ["Lviv", "Kharkiv", "Kyiv"], answer: "Kyiv" }
];

function preloadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(src);
        image.onerror = reject;
        image.src = src;
    });
}

async function resolveCountryImage(country) {
    try {
        await preloadImage(country.image);
        return country.image;
    } catch {
        if (country.fallbackImage) {
            try {
                await preloadImage(country.fallbackImage);
                return country.fallbackImage;
            } catch {
                return country.image;
            }
        }
        return country.image;
    }
}

async function paintState(index) {
    const country = countries[index];
    const validImage = await resolveCountryImage(country);
    ui.mainBg.style.backgroundImage = `url('${validImage}')`;
    ui.countryTitle.textContent = country.name;
    ui.countryFlag.src = country.flag;
    ui.countryFlag.alt = `Bandeira de ${country.name}`;
    ui.countryMeta.textContent = `Capital: ${country.capital} · ${country.region}`;
    ui.countryFacts.innerHTML = country.details
        .map((detail) => `<span class="fact-pill">${detail}</span>`)
        .join("");
    ui.currentSlide.textContent = String(index + 1);
    ui.dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
}

async function splitRevealTransition(nextIndex) {
    if (nextIndex === activeIndex || isAnimating) {
        return;
    }
    isAnimating = true;

    const currentImage = await resolveCountryImage(countries[activeIndex]);
    ui.maskLeft.style.backgroundImage = `url('${currentImage}')`;
    ui.maskRight.style.backgroundImage = `url('${currentImage}')`;
    ui.maskTransition.style.opacity = "1";
    gsap.set([ui.maskLeft, ui.maskRight], { x: 0, opacity: 1 });

    activeIndex = nextIndex;
    await paintState(activeIndex);
    closePanel();

    const timeline = gsap.timeline({
        defaults: { duration: 0.78, ease: "power3.inOut" },
        onComplete: () => {
            ui.maskTransition.style.opacity = "0";
            isAnimating = false;
        }
    });

    timeline.to(ui.countryTitle, { y: 34, opacity: 0, duration: 0.22, ease: "power2.in" });
    timeline.addLabel("split", ">-0.05");
    timeline.to(ui.maskLeft, { xPercent: -102 }, "split");
    timeline.to(ui.maskRight, { xPercent: 102 }, "split");
    timeline.fromTo(ui.countryTitle, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, ease: "power2.out" }, "split+=0.24");
}

function nextSlide() {
    const next = (activeIndex + 1) % countries.length;
    splitRevealTransition(next);
}

function prevSlide() {
    const next = (activeIndex - 1 + countries.length) % countries.length;
    splitRevealTransition(next);
}

function populatePanel(country) {
    ui.panelCountry.textContent = country.name;
    ui.panelFlag.src = country.flag;
    ui.panelFlag.alt = `Bandeira de ${country.name}`;
    ui.panelSubtitle.textContent = `Capital: ${country.capital} · ${country.region}`;
    ui.panelContent.innerHTML = country.sections
        .map(
            (section) => `
                <article class="content-block">
                    <h3>${section.title}</h3>
                    <p>${section.content}</p>
                </article>
            `
        )
        .join("");
}

function openPanel() {
    const country = countries[activeIndex];
    populatePanel(country);

    ui.appWindow.classList.add("panel-open");
    ui.infoPanel.setAttribute("aria-hidden", "false");
    ui.infoPanel.style.pointerEvents = "auto";

    gsap.to(ui.infoPanel, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" });
    gsap.to(".content-block", {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.08,
        delay: 0.1,
        ease: "power2.out"
    });
}

function closePanel() {
    ui.appWindow.classList.remove("panel-open");
    ui.infoPanel.setAttribute("aria-hidden", "true");
    gsap.to(ui.infoPanel, {
        scale: 0.92,
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
            ui.infoPanel.style.pointerEvents = "none";
        }
    });
}

function renderQuizQuestion() {
    const q = quizQuestions[quizIndex];
    quizAnswered = false;
    quizFinished = false;
    ui.quizQuestion.textContent = q.question;
    ui.quizOptions.innerHTML = q.options
        .map((option) => `<button class="quiz-option" type="button" data-option="${option}">${option}</button>`)
        .join("");
    ui.quizFeedback.textContent = "";
    ui.quizMeta.textContent = `Pergunta ${quizIndex + 1} de ${quizQuestions.length}`;
    ui.quizScore.textContent = `Pontuação: ${quizScore}`;
    ui.quizNextBtn.textContent = quizIndex === quizQuestions.length - 1 ? "Terminar" : "Seguinte";

    Array.from(ui.quizOptions.querySelectorAll(".quiz-option")).forEach((button) => {
        button.addEventListener("click", () => checkQuizAnswer(button.dataset.option, button));
    });
}

function checkQuizAnswer(option, clickedButton) {
    if (quizAnswered) return;
    quizAnswered = true;
    const q = quizQuestions[quizIndex];
    const buttons = Array.from(ui.quizOptions.querySelectorAll(".quiz-option"));
    buttons.forEach((button) => {
        if (button.dataset.option === q.answer) {
            button.classList.add("correct");
        }
        if (button === clickedButton && option !== q.answer) {
            button.classList.add("wrong");
        }
    });

    if (option === q.answer) {
        quizScore += 1;
        ui.quizFeedback.textContent = "Resposta certa!";
    } else {
        ui.quizFeedback.textContent = `Resposta errada. A resposta certa é: ${q.answer}`;
    }
    ui.quizScore.textContent = `Pontuação: ${quizScore}`;
}

function openQuizPanel() {
    closePanel();
    quizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
    ui.appWindow.classList.add("panel-open");
    ui.quizPanel.setAttribute("aria-hidden", "false");
    ui.quizPanel.style.pointerEvents = "auto";
    gsap.to(ui.quizPanel, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
}

function closeQuizPanel() {
    ui.quizPanel.setAttribute("aria-hidden", "true");
    gsap.to(ui.quizPanel, {
        scale: 0.92,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
            ui.quizPanel.style.pointerEvents = "none";
            ui.appWindow.classList.remove("panel-open");
        }
    });
}

ui.nextBtn.addEventListener("click", nextSlide);
ui.prevBtn.addEventListener("click", prevSlide);
ui.quizBtn.addEventListener("click", openQuizPanel);
ui.exploreBtn.addEventListener("click", openPanel);
ui.closePanel.addEventListener("click", closePanel);
ui.closeQuizPanel.addEventListener("click", closeQuizPanel);
ui.quizNextBtn.addEventListener("click", () => {
    if (quizFinished) {
        quizScore = 0;
        quizIndex = 0;
        renderQuizQuestion();
        return;
    }
    if (!quizAnswered) {
        ui.quizFeedback.textContent = "Escolhe uma resposta para continuar.";
        return;
    }
    if (quizIndex < quizQuestions.length - 1) {
        quizIndex += 1;
        renderQuizQuestion();
        return;
    }
    ui.quizQuestion.textContent = "Fim do jogo!";
    ui.quizOptions.innerHTML = "";
    ui.quizFeedback.textContent = `Obtiveste ${quizScore} em ${quizQuestions.length} pontos possíveis.`;
    ui.quizMeta.textContent = "Quiz finalizado";
    ui.quizNextBtn.textContent = "Jogar de novo";
    quizFinished = true;
});
ui.dots.forEach((dot) => {
    dot.addEventListener("click", () => {
        splitRevealTransition(Number(dot.dataset.index));
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") nextSlide();
    if (event.key === "ArrowUp") prevSlide();
    if (event.key === "Escape") closePanel();
    if (event.key === "Escape") closeQuizPanel();
});

document.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) < 18 || isAnimating) return;
    if (event.deltaY > 0) nextSlide();
    else prevSlide();
}, { passive: true });

document.addEventListener("touchstart", (event) => {
    touchStartY = event.changedTouches[0].screenY;
});

document.addEventListener("touchend", (event) => {
    touchEndY = event.changedTouches[0].screenY;
    if (touchStartY - touchEndY > 44) nextSlide();
    if (touchEndY - touchStartY > 44) prevSlide();
});

ui.enterSiteBtn.addEventListener("click", () => {
    gsap.to(ui.introScreen, {
        opacity: 0,
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
            ui.introScreen.style.display = "none";
            document.body.classList.remove("intro-active");
        }
    });
});

paintState(activeIndex);
