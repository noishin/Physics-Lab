
// ========================================
// PHYSICS LAB - JAVASCRIPT
// ========================================


// ========================================
// 1. MOBILE MENU
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}


// ========================================
// 2. DARK / LIGHT THEME
// ========================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {

  document.body.classList.toggle(
    "light-mode",
    theme === "light"
  );

  if (themeIcon) {
    themeIcon.textContent = theme === "light" ? "☀" : "☾";
  }

  localStorage.setItem("physicsTheme", theme);

}

const savedTheme = localStorage.getItem("physicsTheme");

setTheme(savedTheme === "light" ? "light" : "dark");

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    const isLight =
      document.body.classList.contains("light-mode");

    setTheme(isLight ? "dark" : "light");

  });

}


// ========================================
// 3. HEADER SCROLL EFFECT
// ========================================

const header = document.getElementById("header");
const backToTop = document.getElementById("backToTop");

function handleScroll() {

  const scrollPosition = window.scrollY;

  if (header) {
    header.classList.toggle("scrolled", scrollPosition > 30);
  }

  if (backToTop) {
    backToTop.classList.toggle("show", scrollPosition > 450);
  }

}

window.addEventListener("scroll", handleScroll);

handleScroll();


// ========================================
// 4. BACK TO TOP
// ========================================

if (backToTop) {

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


// ========================================
// 5. EXPERIMENT SEARCH AND FILTER
// ========================================

const searchInput =
  document.getElementById("experimentSearch");

const experimentCards =
  document.querySelectorAll(".experiment-card");

const filterButtons =
  document.querySelectorAll(".filter-btn");

const noResults =
  document.getElementById("noResults");

let currentFilter = "all";

function filterExperiments() {

  const searchText = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  let visibleCount = 0;

  experimentCards.forEach(card => {

    const category = card.dataset.category || "";

    const searchableText = (
      (card.dataset.search || "") +
      " " +
      card.textContent
    ).toLowerCase();

    const matchesCategory =
      currentFilter === "all" ||
      category === currentFilter;

    const matchesSearch =
      searchableText.includes(searchText);

    const isVisible =
      matchesCategory && matchesSearch;

    card.classList.toggle("hidden", !isVisible);

    if (isVisible) {
      visibleCount++;
    }

  });

  if (noResults) {
    noResults.classList.toggle("show", visibleCount === 0);
  }

}

if (searchInput) {

  searchInput.addEventListener("input", filterExperiments);

}

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterExperiments();

  });

});


// ========================================
// 6. LABORATORY CALCULATOR
// ========================================

const calculateBtn =
  document.getElementById("calculateBtn");

const clearCalculator =
  document.getElementById("clearCalculator");

const dataValues =
  document.getElementById("dataValues");

const referenceValue =
  document.getElementById("referenceValue");

const calculatorResult =
  document.getElementById("calculatorResult");


function calculateResults() {

  const rawData = dataValues.value.trim();

  if (!rawData) {

    calculatorResult.classList.add("error");

    calculatorResult.textContent =
      "لطفاً ابتدا مقادیر اندازه‌گیری را وارد کنید.";

    return;

  }

  // Convert entered values into numbers

  const values = rawData
    .split(/[,،;\s]+/)
    .filter(value => value !== "")
    .map(value => Number(value));

  // Validate data

  if (
    values.length === 0 ||
    values.some(value => !Number.isFinite(value))
  ) {

    calculatorResult.classList.add("error");

    calculatorResult.textContent =
      "ورودی نامعتبر است. لطفاً فقط اعداد معتبر وارد کنید.";

    return;

  }

  // Calculate count

  const count = values.length;

  // Calculate sum

  const sum = values.reduce(
    (total, value) => total + value,
    0
  );

  // Calculate average

  const average = sum / count;

  // Calculate variance and standard deviation
  // Using population standard deviation

  const variance = values.reduce(
    (total, value) =>
      total + Math.pow(value - average, 2),
    0
  ) / count;

  const standardDeviation = Math.sqrt(variance);

  // Calculate minimum and maximum

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);

  // Build result

  let resultHTML = `
    <div><strong>تعداد داده‌ها:</strong> ${count}</div>

    <div><strong>مجموع داده‌ها:</strong> ${sum.toFixed(5)}</div>

    <div><strong>میانگین:</strong> ${average.toFixed(5)}</div>

    <div><strong>انحراف معیار جامعه:</strong>
    ${standardDeviation.toFixed(5)}</div>

    <div><strong>واریانس جامعه:</strong>
    ${variance.toFixed(5)}</div>

    <div><strong>کمترین مقدار:</strong> ${minimum}</div>

    <div><strong>بیشترین مقدار:</strong> ${maximum}</div>
  `;

  // Calculate percentage error if reference exists

  const reference = referenceValue.value.trim();

  if (reference !== "") {

    const referenceNumber = Number(reference);

    if (
      !Number.isFinite(referenceNumber) ||
      referenceNumber === 0
    ) {

      calculatorResult.classList.add("error");

      calculatorResult.textContent =
        "مقدار مرجع باید عددی معتبر و غیرصفر باشد.";

      return;

    }

    const absoluteError =
      Math.abs(average - referenceNumber);

    const percentageError =
      (absoluteError / Math.abs(referenceNumber)) * 100;

    resultHTML += `
      <hr style="border-color:var(--border);margin:15px 0;">

      <div><strong>مقدار مرجع:</strong>
      ${referenceNumber}</div>

      <div><strong>خطای مطلق میانگین:</strong>
      ${absoluteError.toFixed(5)}</div>

      <div><strong>درصد خطا:</strong>
      ${percentageError.toFixed(3)} %</div>
    `;

  }

  calculatorResult.classList.remove("error");

  calculatorResult.innerHTML = resultHTML;

}


// Calculate button

if (calculateBtn) {

  calculateBtn.addEventListener("click", calculateResults);

}


// Clear calculator

if (clearCalculator) {

  clearCalculator.addEventListener("click", () => {

    dataValues.value = "";
    referenceValue.value = "";

    calculatorResult.classList.remove("error");

    calculatorResult.textContent =
      "نتایج محاسبات در این قسمت نمایش داده می‌شوند.";

  });

}


// ========================================
// 7. REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(
  ".quick-card, .about-content, .about-visual, " +
  ".experiment-card, .tool-card, .concept-card, " +
  ".process-item, .cta-content"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observerInstance.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


// ========================================
// 8. ACTIVE NAVIGATION ON SCROLL
// ========================================

const sections = document.querySelectorAll(
  "main section[id]"
);

const navLinks = document.querySelectorAll(
  ".nav-link"
);

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navLinks.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") ===
              "#" + entry.target.id
            );

          });

        }

      });

    },
    {
      rootMargin: "-25% 0px -65% 0px"
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

}


// ========================================
// 9. CURRENT YEAR
// ========================================

const currentYear =
  document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// ========================================
// 10. CONSOLE MESSAGE
// ========================================

console.log(
  "%c PHYSICS LAB ",
  "background:#123d60;color:#55dced;font-size:18px;padding:10px;"
);

console.log("Welcome to Physics Laboratory!");

/* =====================================
   SCROLL ANIMATION AND VISUAL EFFECTS
===================================== */

// نوار پیشرفت
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

// به‌روزرسانی نوار هنگام اسکرول
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = totalHeight > 0
        ? (scrollTop / totalHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

    const header = document.querySelector(".header");

    if (header) {
        header.classList.toggle("scrolled", scrollTop > 30);
    }
}

window.addEventListener("scroll", updateScrollProgress);
updateScrollProgress();


// ظاهر شدن تدریجی عناصر
const revealElements = document.querySelectorAll(
    ".section-head, .exp-card, .basic-grid article, " +
    ".tool-card, .quiz-card, .report-form, .manual-banner, .stats"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// بستن منوی موبایل بعد از انتخاب لینک
const navLinks = document.querySelectorAll("#nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        const nav = document.getElementById("nav");

        if (nav) {
            nav.classList.remove("open");
        }
    });
});
