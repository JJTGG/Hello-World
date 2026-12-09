(() => {
  const storageKey = "hello-world-completed-lessons";
  const buttons = Array.from(document.querySelectorAll("[data-lesson]"));
  const meter = document.querySelector(".progress-meter");
  const fill = document.getElementById("progress-fill");
  const count = document.getElementById("progress-count");
  const copy = document.getElementById("progress-copy");

  function pointLessonsToThisCopy() {
    const hostname = window.location.hostname;
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    if (!hostname.endsWith(".github.io") || pathParts.length === 0) return;

    const owner = hostname.slice(0, -".github.io".length);
    const repository = pathParts[0];
    document.querySelectorAll('a[href*="/blob/main/docs/"], a[href*="/blob/main/exercises/"]').forEach((link) => {
      const sourcePath = new URL(link.href).pathname.split("/blob/main/")[1];
      if (sourcePath) link.href = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/blob/main/${sourcePath}`;
    });
  }

  function readProgress() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
      return new Set(Array.isArray(saved) ? saved.filter((id) => /^0[1-7]$/.test(id)) : []);
    } catch {
      return new Set();
    }
  }

  const completed = readProgress();

  function render() {
    buttons.forEach((button) => {
      const isComplete = completed.has(button.dataset.lesson);
      button.setAttribute("aria-pressed", String(isComplete));
      button.textContent = isComplete ? "✓" : "○";
      button.setAttribute("aria-label", `Mark lesson ${Number(button.dataset.lesson)} ${isComplete ? "incomplete" : "complete"}`);
    });

    const total = completed.size;
    if (meter) meter.setAttribute("aria-valuenow", String(total));
    if (fill) fill.style.width = `${(total / buttons.length) * 100}%`;
    if (count) count.innerHTML = `${total} <span>/ ${buttons.length}</span>`;
    if (copy) copy.textContent = total === buttons.length
      ? "All seven lessons complete. Nice work!"
      : total === 0
        ? "Mark lessons as complete as you go."
        : `${total} of ${buttons.length} lessons complete. Keep going at your pace.`;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.lesson;
      if (completed.has(id)) completed.delete(id);
      else completed.add(id);

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(Array.from(completed).sort()));
      } catch {
        // Progress still works for this visit when browser storage is unavailable.
      }
      render();
    });
  });

  pointLessonsToThisCopy();
  render();
})();
