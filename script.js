const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const navPanel = document.querySelector("[data-nav-panel]");

const closeMenu = () => {
  navMenu?.classList.remove("is-open");
  navPanel?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navPanel?.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

const scrollTopButton = document.querySelector("[data-scroll-top]");

if (scrollTopButton) {
  const toggleScrollTop = () => {
    scrollTopButton.classList.toggle("is-visible", window.scrollY > 520);
  };

  window.addEventListener("scroll", toggleScrollTop, { passive: true });
  toggleScrollTop();

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const bookingForm = document.querySelector("[data-booking-form]");

if (bookingForm) {
  const params = new URLSearchParams(window.location.search);
  const serviceSelect = bookingForm.querySelector("[data-service-select]");
  const planSelect = bookingForm.querySelector("[data-plan-select]");
  const dateInput = bookingForm.querySelector("[data-date-input]");
  const successMessage = bookingForm.querySelector(".form-success");
  const toastMessage = document.querySelector(".toast-message");

  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  const setSelectValue = (select, value) => {
    if (!select || !value) return;

    const hasOption = Array.from(select.options).some((option) => option.value === value);
    if (hasOption) {
      select.value = value;
    }
  };

  setSelectValue(serviceSelect, params.get("service"));
  setSelectValue(planSelect, params.get("plan"));

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    successMessage?.classList.add("is-visible");
    toastMessage?.classList.add("is-visible");
    bookingForm.reset();
    setSelectValue(serviceSelect, params.get("service") || "home");
    setSelectValue(planSelect, params.get("plan") || "basic");

    setTimeout(() => {
      toastMessage?.classList.remove("is-visible");
    }, 4200);
  });
}
