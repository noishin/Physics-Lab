
/* =================================
   1. Experiment Data
================================= */

const experiments = [

    {
        id: 1,
        title: "آشنایی با وسایل اندازه‌گیری",
        category: "measurement",
        categoryName: "اندازه‌گیری",
        icon: "📏",
        page: 19,
        description: "آشنایی با ابزارها و روش‌های اندازه‌گیری کمیت‌های فیزیکی.",
        details: [
            "عنوان آزمایش مطابق دستورکار: آشنایی با وسایل اندازه‌گیری",
            "بررسی وسایل اندازه‌گیری مورد استفاده در آزمایشگاه",
            "ثبت اندازه‌گیری‌ها با توجه به دقت وسیله"
        ]
    },

    {
        id: 2,
        title: "آونگ ساده",
        category: "motion",
        categoryName: "حرکت و نوسان",
        icon: "〰️",
        page: 27,
        description: "بررسی حرکت نوسانی آونگ ساده و عوامل مؤثر بر دوره نوسان.",
        details: [
            "بررسی تأثیر دامنه نوسان بر حرکت",
            "بررسی تأثیر جرم و جنس آونگ",
            "بررسی رابطه دوره نوسان با طول آونگ",
            "بررسی ارتباط دوره نوسان و شتاب گرانش"
        ]
    },

    {
        id: 3,
        title: "قانون هوک و حرکت نوسانی ساده",
        category: "motion",
        categoryName: "حرکت و نوسان",
        icon: "🌀",
        page: 34,
        description: "مطالعه قانون هوک و حرکت نوسانی ساده.",
        details: [
            "عنوان آزمایش مطابق دستورکار: قانون هوک ـ حرکت نوسانی ساده",
            "برای مطالعه بخش نظری و روش انجام آزمایش به صفحه مربوط در دستورکار مراجعه کنید."
        ]
    },

    {
        id: 4,
        title: "اندازه‌گیری ضریب اصطکاک",
        category: "force",
        categoryName: "نیرو و مکانیک",
        icon: "⚙️",
        page: 40,
        description: "آشنایی با آزمایش اندازه‌گیری ضریب اصطکاک.",
        details: [
            "عنوان آزمایش مطابق دستورکار: اندازه‌گیری ضریب اصطکاک",
            "برای بررسی روابط و روش آزمایش به صفحه مربوط در دستورکار مراجعه کنید."
        ]
    },

    {
        id: 5,
        title: "آونگ کاتر",
        category: "motion",
        categoryName: "حرکت و نوسان",
        icon: "⏱️",
        page: 49,
        description: "تعیین شتاب ثقل با استفاده از آونگ کاتر.",
        details: [
            "تعیین شتاب ثقل با استفاده از آونگ کاتر",
            "وسایل ذکرشده: آونگ کاتر، پایه سنگین، کرونومتر و خط‌کش"
        ]
    },

    {
        id: 6,
        title: "ترکیب نیروها و کار با قرقره‌ها",
        category: "force",
        categoryName: "نیرو و مکانیک",
        icon: "🔩",
        page: 54,
        description: "مطالعه ترکیب نیروها و کار با قرقره‌ها.",
        details: [
            "عنوان آزمایش مطابق دستورکار: ترکیب نیروها ـ کار با قرقره‌ها",
            "برای جزئیات تئوری و مراحل اجرا به صفحه مربوط در دستورکار مراجعه کنید."
        ]
    },

    {
        id: 7,
        title: "اندازه‌گیری لختی دورانی",
        category: "motion",
        categoryName: "حرکت و نوسان",
        icon: "🔄",
        page: 64,
        description: "اندازه‌گیری لختی دورانی و گشتاور لختی.",
        details: [
            "عنوان آزمایش: اندازه‌گیری لختی دورانی (گشتاور لختی)",
            "در این آزمایش دوره تناوب نوسانات پیچشی برای اجرام مختلف اندازه‌گیری می‌شود."
        ]
    },

    {
        id: 8,
        title: "حرکت پرتابی و سقوط آزاد",
        category: "motion",
        categoryName: "حرکت و نوسان",
        icon: "🚀",
        page: 70,
        description: "بررسی تجربی حرکت پرتابی و حرکت سقوط آزاد.",
        details: [
            "بخش الف: حرکت پرتابی",
            "بخش ب: حرکت سقوط آزاد",
            "برای روابط و روش اجرای هر بخش به دستورکار مراجعه کنید."
        ]
    },

    {
        id: 9,
        title: "اندازه‌گیری ضریب انبساط طولی",
        category: "thermal",
        categoryName: "حرارت",
        icon: "🌡️",
        page: 76,
        description: "مطالعه آزمایش اندازه‌گیری ضریب انبساط طولی.",
        details: [
            "عنوان آزمایش مطابق دستورکار: اندازه‌گیری ضریب انبساط طولی",
            "برای مبانی نظری و روش اجرای آزمایش به صفحه مربوط در دستورکار مراجعه کنید."
        ]
    }

];


/* =================================
   2. Render Experiment Cards
================================= */

const experimentGrid =
    document.getElementById("experimentGrid");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const emptyMessage =
    document.getElementById("emptyMessage");


function renderExperiments(data) {

    experimentGrid.innerHTML = "";

    emptyMessage.style.display =
        data.length === 0 ? "block" : "none";

    data.forEach(experiment => {

        const card = document.createElement("article");

        card.className = "experiment-card";

        const top = document.createElement("div");
        top.className = "experiment-top";

        const icon = document.createElement("span");
        icon.className = "experiment-icon";
        icon.textContent = experiment.icon;

        const number = document.createElement("span");
        number.className = "experiment-number";
        number.textContent =
            `EXPERIMENT ${String(experiment.id).padStart(2, "0")}`;

        top.append(icon, number);

        const title = document.createElement("h3");
        title.textContent = experiment.title;

        const description = document.createElement("p");
        description.textContent = experiment.description;

        const category = document.createElement("span");
        category.className = "experiment-category";
        category.textContent = experiment.categoryName;

        const button = document.createElement("button");
        button.textContent = "مشاهده جزئیات ←";

        button.addEventListener("click", () => {
            openExperiment(experiment.id);
        });

        card.append(
            top,
            title,
            description,
            category,
            button
        );

        experimentGrid.appendChild(card);

    });

}


/* =================================
   3. Search and Filter
================================= */

function filterExperiments() {

    const searchValue =
        searchInput.value.trim().toLowerCase();

    const categoryValue =
        categoryFilter.value;

    const filtered = experiments.filter(item => {

        const matchesSearch =
            item.title.toLowerCase().includes(searchValue) ||
            item.description.toLowerCase().includes(searchValue) ||
            item.categoryName.includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            item.category === categoryValue;

        return matchesSearch && matchesCategory;

    });

    renderExperiments(filtered);
}

searchInput.addEventListener(
    "input",
    filterExperiments
);

categoryFilter.addEventListener(
    "change",
    filterExperiments
);


/* =================================
   4. Modal Elements
================================= */

const modal =
    document.getElementById("detailModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalBody =
    document.getElementById("modalBody");

const modalLabel =
    document.getElementById("modalLabel");

const modalClose =
    document.getElementById("modalClose");


function openModal(title, label, content) {

    modalTitle.textContent = title;
    modalLabel.textContent = label;

    modalBody.replaceChildren();

    modalBody.appendChild(content);

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


function closeModal() {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* =================================
   5. Experiment Details
================================= */

function openExperiment(id) {

    const experiment =
        experiments.find(item => item.id === id);

    if (!experiment) return;

    const content = document.createElement("div");

    const description = document.createElement("p");
    description.textContent = experiment.description;

    const list = document.createElement("ul");

    experiment.details.forEach(detail => {

        const li = document.createElement("li");

        li.textContent = detail;

        list.appendChild(li);

    });

    const page = document.createElement("p");

    page.className = "page-reference";

    page.textContent =
        `محل مراجعه در دستورکار: صفحه ${experiment.page}`;

    const note = document.createElement("p");

    note.textContent =
        "توضیحات این قسمت بر اساس اطلاعات قابل استناد از دستورکار تنظیم شده است. برای متن کامل تئوری، روابط و مراحل آزمایش، به صفحه معرفی‌شده در فایل اصلی مراجعه کنید.";

    content.append(
        description,
        list,
        page,
        note
    );

    openModal(
        experiment.title,
        `EXPERIMENT ${experiment.id}`,
        content
    );

}


/* =================================
   6. Concepts Data
================================= */

const concepts = {

    errors: {
        title: "خطا و خطای اندازه‌گیری",
        paragraphs: [
            "اندازه‌گیری دقیق یک کمیت به صورت کامل امکان‌پذیر نیست؛ زیرا عواملی مانند وسایل اندازه‌گیری، شخص آزمایشگر و شرایط محیطی بر نتیجه تأثیر می‌گذارند.",
            "خطای تخمینی نشان می‌دهد تا چه اندازه می‌توان به مقدار اندازه‌گیری‌شده اعتماد کرد.",
            "در دستورکار، خطای نسبی و درصد خطای نسبی نیز معرفی شده‌اند.",
            "خطاهای تصادفی (کاتوره‌ای) و خطاهای سیستماتیک (ذاتی) از انواع خطاهای بررسی‌شده هستند."
        ]
    },

    quantities: {
        title: "انواع کمیت‌ها",
        paragraphs: [
            "کمیت‌های اولیه مستقیماً با ابزار اندازه‌گیری می‌شوند؛ مانند طول با خط‌کش، جرم با ترازو و دما با دماسنج.",
            "کمیت‌های ثانویه مستقیماً با ابزار اندازه‌گیری نمی‌شوند و تابعی از چند کمیت دیگر هستند؛ مانند چگالی و شتاب گرانش.",
            "در دستورکار، روش تخمین خطای کمیت‌های ثانویه با استفاده از تغییرات کمیت‌های مستقل نیز توضیح داده شده است."
        ]
    },

    graphs: {
        title: "نمودار",
        paragraphs: [
            "نمودار به مشاهده تغییرات یک متغیر بر حسب متغیر دیگر کمک می‌کند.",
            "از نمودار می‌توان برای بررسی ارتباط متغیرها و تعیین پارامترهای مجهول استفاده کرد.",
            "در دستورکار، کاغذهای میلی‌متری، لگاریتمی و نیمه‌لگاریتمی معرفی شده‌اند."
        ]
    },

    excel: {
        title: "کار با نرم‌افزار Excel",
        paragraphs: [
            "بخش چهارم از مباحث مقدماتی دستورکار به کار با نرم‌افزار Excel اختصاص دارد.",
            "این بخش در صفحه ۱۴ دستورکار آغاز می‌شود. برای مشاهده آموزش‌ها و جزئیات، به متن اصلی مراجعه کنید."
        ]
    },

    reports: {
        title: "قواعد نوشتن گزارش‌کار",
        paragraphs: [
            "هر آزمایش برای ثبت منظم و ماندگار نتایج به یک گزارش مکتوب نیاز دارد.",
            "در گزارش باید عنوان و هدف آزمایش و وسایل مورد نیاز مشخص شوند.",
            "توضیح مختصر اما کافی درباره نحوه انجام آزمایش و نکات اندازه‌گیری ارائه شود.",
            "جدول‌های اندازه‌گیری باید با عنوان و واحد هر کمیت درج شوند."
        ]
    }

};


/* =================================
   7. Open Concept Details
================================= */

document.querySelectorAll("[data-concept]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const key = button.dataset.concept;

            const concept = concepts[key];

            if (!concept) return;

            const content = document.createElement("div");

            concept.paragraphs.forEach(paragraph => {

                const p = document.createElement("p");

                p.textContent = paragraph;

                content.appendChild(p);

            });

            openModal(
                concept.title,
                "BASIC PHYSICS",
                content
            );

        });

    });


/* =================================
   8. Dark / Light Mode
================================= */

const themeToggle =
    document.getElementById("themeToggle");

function updateThemeButton() {

    themeToggle.textContent =
        document.body.classList.contains("light")
            ? "☀"
            : "☾";

}

const savedTheme =
    localStorage.getItem("physicsLabTheme");

if (savedTheme === "light") {
    document.body.classList.add("light");
}

updateThemeButton();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const currentTheme =
        document.body.classList.contains("light")
            ? "light"
            : "dark";

    localStorage.setItem(
        "physicsLabTheme",
        currentTheme
    );

    updateThemeButton();

});


/* =================================
   9. Mobile Navigation
================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =================================
   10. Back to Top
================================= */

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.style.display =
        window.scrollY > 400 ? "block" : "none";

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =================================
   11. Initial Render
================================= */

renderExperiments(experiments);

