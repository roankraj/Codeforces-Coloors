chrome.storage.onChanged.addListener(function (changes, storageArea) {
  if (storageArea === "local" && changes.theme) {
    let newValue = changes.theme.newValue || "dark";

    if (newValue === "device") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      newValue = isDark ? "dark" : "light";
    }

    document.documentElement.setAttribute("data-theme", newValue);
  }

  if (storageArea === "local" && changes.focus) {
    const newValue = changes.focus.newValue || "false";

    document.documentElement.setAttribute("data-focus-mode", newValue);
  }

  if (storageArea === "local" && changes.shadow) {
    const newValue = changes.shadow.newValue || "false";

    document.documentElement.setAttribute("data-shadow-mode", newValue);
  }
});

chrome.storage.local.get(["theme", "focus", "shadow"], function (result) {
  let theme = result.theme || "dark";
  const focus = result.focus || "false";
  const shadow = result.shadow || "false";

  if (theme === "device") {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    theme = isDark ? "dark" : "light";
  }

  document.documentElement.setAttribute("data-focus-mode", focus);
  document.documentElement.setAttribute("data-shadow-mode", shadow);
  document.documentElement.setAttribute("data-theme", theme);
});
