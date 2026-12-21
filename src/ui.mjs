const byId = id => document.getElementById(id);
const form = byId("options");
const area = byId("output");
const help = byId("help");
const scopes = {
  plan: "Get a feasibility review and an implementation brief.",
  build: "Build and test locally. Publication is a separate step.",
  test: "Check an existing build and report issues without editing code."
};
let promptText = "";
let lastTask;
let noticeTimer;

function showNotice(text) {
  const box = byId("message");
  box.textContent = text;
  box.classList.add("active");
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => box.classList.remove("active"), 3000);
}

function preview(text) {
  const content = document.createDocumentFragment();
  for (const part of text.split(/(^#{1,2} .+$)/gm)) {
    if (part.startsWith("# ") || part.startsWith("## ")) {
      const heading = document.createElement("strong");
      if (part.startsWith("# ")) heading.className = "first";
      heading.textContent = part;
      content.append(heading);
    } else {
      content.append(document.createTextNode(part));
    }
  }
  area.replaceChildren(content);
}

function render() {
  const fields = Object.fromEntries(new FormData(form));
  const { task } = fields;
  const name = tasks[task].file;
  byId("title").setCustomValidity("");
  byId("filename").textContent = name;
  byId("saved-path").textContent = "docs/" + name;
  byId("goal").textContent = fileGoal(task);
  byId("source").placeholder = task === "test" ? "Available reference files in the project" : "original/";
  if (task !== lastTask) {
    area.scrollTop = 0;
    byId("scope").textContent = scopes[task];
    lastTask = task;
  }
  promptText = compose(rules, { ...fields, desktop: fields.targets === "all" });
  preview(promptText);
  byId("count").textContent = promptText.split(/\s+/).length.toLocaleString("en") + " words";
}

function checkTitle() {
  const title = byId("title");
  if (!title.value.trim()) title.setCustomValidity("Enter the game title or try an example.");
  return form.reportValidity();
}

async function copyText(text, button, visibleElement) {
  const label = button.lastChild;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Offline files and some webviews can restrict clipboard access.
    const range = document.createRange();
    range.selectNodeContents(visibleElement);
    visibleElement.focus();
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = "Selection ready";
    if (!help.open) showNotice("Use Copy on the selected text, or download the .txt file.");
    return;
  }
  label.textContent = "Copied!";
  if (!help.open) showNotice("Prompt copied. Paste it into your coding agent.");
}

function attachCopy(button, getText, element) {
  const normal = button.lastChild.textContent;
  let timer;
  button.addEventListener("click", async () => {
    if (element === area && !checkTitle()) return;
    await copyText(getText(), button, element);
    clearTimeout(timer);
    timer = setTimeout(() => button.lastChild.textContent = normal, 2300);
  });
}

attachCopy(byId("copy"), () => promptText, area);
attachCopy(byId("copy-goal"), () => byId("goal").textContent, byId("goal"));

byId("download").addEventListener("click", () => {
  if (!checkTitle()) return;
  const file = new Blob([promptText, "\n"], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = byId("filename").textContent;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});

byId("sample").addEventListener("click", () => {
  const sample = examples[form.elements.task.value];
  for (const name of ["title", "source", "folder", "graphics", "notes"]) {
    byId(name).value = sample[name];
  }
  byId("targets").value = sample.desktop ? "all" : "web";
  area.scrollTop = 0;
  render();
});
byId("guide").addEventListener("click", () => help.showModal());
byId("close").addEventListener("click", () => help.close());
form.addEventListener("input", render);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => queueMicrotask(() => {
  area.scrollTop = 0;
  render();
}));
window.addEventListener("pageshow", render);
render();
