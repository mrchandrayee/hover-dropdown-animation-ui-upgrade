(() => {
  const dropdowns = [...document.querySelectorAll("[data-dropdown]")];
  const status = document.querySelector(".selection-status");

  function setOpen(dropdown, open) {
    dropdown.classList.toggle("open", open);
    dropdown.querySelector(".dropdown-trigger").setAttribute("aria-expanded", String(open));
  }

  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector(".dropdown-trigger");

    dropdown.addEventListener("mouseenter", () => setOpen(dropdown, true));
    dropdown.addEventListener("mouseleave", () => setOpen(dropdown, false));

    trigger.addEventListener("click", () => {
      setOpen(dropdown, !dropdown.classList.contains("open"));
    });

    trigger.addEventListener("keydown", event => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setOpen(dropdown, true);
        dropdown.querySelector(".dropdown-menu button")?.focus();
      }
    });

    dropdown.querySelectorAll("[data-action]").forEach(item => {
      item.addEventListener("click", () => {
        status.textContent = `${item.dataset.action} selected in ${dropdown.classList.contains("premium-dropdown") ? "Premium" : "Basic"} workspace menu.`;
        setOpen(dropdown, false);
        trigger.focus();
      });
    });
  });

  document.addEventListener("click", event => {
    dropdowns.forEach(dropdown => {
      if (!dropdown.contains(event.target)) setOpen(dropdown, false);
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      dropdowns.forEach(dropdown => {
        setOpen(dropdown, false);
        dropdown.querySelector(".dropdown-trigger").focus();
      });
    }
  });
})();