// Opens Mintlify's built-in search from any element with [data-open-search]
// (the hero search box on the home page).
(function () {
  function openSearch() {
    var entry = document.getElementById("search-bar-entry");
    if (entry) {
      entry.click();
      return;
    }
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: isMac, ctrlKey: !isMac, bubbles: true })
    );
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest && event.target.closest("[data-open-search]");
    if (!trigger) return;
    event.preventDefault();
    openSearch();
  });
})();
