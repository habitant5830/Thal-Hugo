(() => {
  const themeToggle = document.getElementById("theme-toggle");
  const paletteSelect = document.getElementById("theme-palette");

  const themes = window.THAL_THEMES || [];

  if (!themeToggle || !paletteSelect || !themes.length) return;
  if (!window.THAL_THEME_STATE || !window.THAL_APPLY_THEME) return;

  let currentMode = window.THAL_THEME_STATE.mode;

  let activeTheme =
    themes.find((theme) => theme.id === window.THAL_THEME_STATE.themeId) ||
    themes[0];

  function updatePaletteOptions() {
    paletteSelect.innerHTML = "";

    themes.forEach((theme) => {
      const option = document.createElement("option");

      option.value = theme.id;
      option.textContent =
        currentMode === "light" ? theme.lightName : theme.darkName;

      paletteSelect.appendChild(option);
    });

    paletteSelect.value = activeTheme.id;
  }

  function updateThemeControls() {
    themeToggle.textContent = currentMode === "light" ? "☀" : "☾";

    themeToggle.setAttribute(
      "aria-label",
      currentMode === "light" ? "Switch to dark mode" : "Switch to light mode",
    );

    updatePaletteOptions();
  }

  themeToggle.addEventListener("click", () => {
    currentMode = currentMode === "light" ? "dark" : "light";

    window.THAL_APPLY_THEME(activeTheme.id, currentMode);

    updateThemeControls();
  });

  paletteSelect.addEventListener("change", () => {
    const selectedTheme = themes.find(
      (theme) => theme.id === paletteSelect.value,
    );

    if (!selectedTheme) return;

    activeTheme = selectedTheme;

    window.THAL_APPLY_THEME(activeTheme.id, currentMode);

    updateThemeControls();
  });

  updateThemeControls();
})();
