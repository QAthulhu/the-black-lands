// "Suggest an edit": adds a button to every note that opens a small Markdown editor preloaded
// with the published source of the page. Saving opens a prefilled GitHub issue containing a diff,
// so the author can apply the change to the vault. No server is involved: the visitor submits
// the issue from their own GitHub account.

const REPO = "QAthulhu/the-black-lands"
const BRANCH = "v5"
const CONTENT_DIR = "content"
const LABEL = "edit-suggestion"
const MAX_URL = 7000
// URL of the Cloudflare Worker in /worker (see worker/README.md). While empty, the editor falls
// back to opening a prefilled GitHub issue page.
const WORKER_URL = "https://the-black-lands-edits.jtoplis512.workers.dev/"

function rawUrl(filePath: string): string {
  return `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${CONTENT_DIR}/${encodeURI(filePath)}`
}

const BTN_ID = "edit-suggest-btn"
const MODAL_ID = "edit-suggest-modal"

type Entry = { filePath?: string; title?: string }

// ---------------------------------------------------------------- diff

function lineDiff(a: string[], b: string[]): string {
  const n = a.length
  const m = b.length
  const w = m + 1
  const lcs = new Uint32Array((n + 1) * w)
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i * w + j] =
        a[i] === b[j]
          ? lcs[(i + 1) * w + j + 1] + 1
          : Math.max(lcs[(i + 1) * w + j], lcs[i * w + j + 1])
    }
  }
  const ops: { t: " " | "-" | "+"; s: string }[] = []
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      ops.push({ t: " ", s: a[i] })
      i++
      j++
    } else if (lcs[(i + 1) * w + j] >= lcs[i * w + j + 1]) {
      ops.push({ t: "-", s: a[i++] })
    } else {
      ops.push({ t: "+", s: b[j++] })
    }
  }
  while (i < n) ops.push({ t: "-", s: a[i++] })
  while (j < m) ops.push({ t: "+", s: b[j++] })

  const ctx = 3
  const keep = new Array(ops.length).fill(false)
  ops.forEach((o, k) => {
    if (o.t === " ") return
    for (let x = Math.max(0, k - ctx); x <= Math.min(ops.length - 1, k + ctx); x++) keep[x] = true
  })
  const out: string[] = []
  let gap = false
  ops.forEach((o, k) => {
    if (keep[k]) {
      if (gap) out.push("@@")
      out.push(o.t + o.s)
      gap = false
    } else {
      gap = true
    }
  })
  return out.join("\n")
}

// ---------------------------------------------------------------- preview

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function inline(s: string): string {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t, u) =>
      /^(https?:|\/|#|\.)/i.test(u) ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t,
    )
}

function preview(md: string): string {
  const lines = md.replace(/^---\n[\s\S]*?\n---\n?/, "").split("\n")
  const out: string[] = []
  let list = ""
  let code = false
  let para: string[] = []
  const flushPara = () => {
    if (para.length) out.push("<p>" + para.map(inline).join("<br>") + "</p>")
    para = []
  }
  const closeList = () => {
    if (list) out.push(`</${list}>`)
    list = ""
  }
  for (const raw of lines) {
    if (/^```/.test(raw)) {
      flushPara()
      closeList()
      out.push(code ? "</pre>" : "<pre>")
      code = !code
      continue
    }
    if (code) {
      out.push(esc(raw) + "\n")
      continue
    }
    const h = raw.match(/^(#{1,6})\s+(.*)$/)
    const li = raw.match(/^\s*([-*]|\d+\.)\s+(.*)$/)
    const bq = raw.match(/^\s*>\s?(.*)$/)
    if (h) {
      flushPara()
      closeList()
      out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`)
    } else if (li) {
      flushPara()
      const kind = /\d/.test(li[1]) ? "ol" : "ul"
      if (list !== kind) {
        closeList()
        out.push(`<${kind}>`)
        list = kind
      }
      out.push(`<li>${inline(li[2])}</li>`)
    } else if (/^\s*(-{3,}|\*{3,})\s*$/.test(raw)) {
      flushPara()
      closeList()
      out.push("<hr>")
    } else if (bq) {
      flushPara()
      closeList()
      out.push(`<blockquote>${inline(bq[1])}</blockquote>`)
    } else if (/^\s*\|/.test(raw)) {
      flushPara()
      closeList()
      out.push(`<pre class="es-table">${esc(raw)}</pre>`)
    } else if (raw.trim() === "") {
      flushPara()
      closeList()
    } else {
      closeList()
      para.push(raw)
    }
  }
  flushPara()
  closeList()
  if (code) out.push("</pre>")
  return out.join("\n")
}

// ---------------------------------------------------------------- editor

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> & { class?: string } = {},
  children: (Node | string)[] = [],
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag)
  const { class: cls, ...rest } = props as any
  if (cls) e.className = cls
  Object.assign(e, rest)
  for (const c of children) e.append(c)
  return e
}

function wrapSelection(ta: HTMLTextAreaElement, before: string, after = before, placeholder = "") {
  const { selectionStart: s, selectionEnd: e, value } = ta
  const sel = value.slice(s, e) || placeholder
  ta.value = value.slice(0, s) + before + sel + after + value.slice(e)
  ta.focus()
  ta.setSelectionRange(s + before.length, s + before.length + sel.length)
  ta.dispatchEvent(new Event("input"))
}

function prefixLines(ta: HTMLTextAreaElement, prefix: string) {
  const { selectionStart: s, selectionEnd: e, value } = ta
  const start = value.lastIndexOf("\n", s - 1) + 1
  let end = value.indexOf("\n", e)
  if (end === -1) end = value.length
  const block = value
    .slice(start, end)
    .split("\n")
    .map((l) => prefix + l)
    .join("\n")
  ta.value = value.slice(0, start) + block + value.slice(end)
  ta.focus()
  ta.setSelectionRange(start, start + block.length)
  ta.dispatchEvent(new Event("input"))
}

function closeModal() {
  document.getElementById(MODAL_ID)?.remove()
  document.body.classList.remove("es-open")
}

async function submitViaWorker(
  original: string,
  edited: string,
  entry: Entry,
  note: string,
): Promise<string> {
  const path = `${CONTENT_DIR}/${entry.filePath}`
  const diff = lineDiff(original.split("\n"), edited.split("\n"))
  const body =
    `**Page:** ${location.href.split("#")[0]}\n**Source:** \`${path}\` (published version)\n` +
    (note.trim() ? `\n**Note from the editor:**\n${note.trim()}\n` : "") +
    "\n<details open><summary>Changes</summary>\n\n```diff\n" +
    diff +
    "\n```\n\n</details>\n\n<details><summary>Full edited Markdown</summary>\n\n````markdown\n" +
    edited +
    "\n````\n\n</details>\n"
  const res = await fetch(WORKER_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      title: `Edit suggestion: ${entry.title ?? entry.filePath}`,
      body,
      website: "",
    }),
  })
  if (!res.ok) throw new Error("HTTP " + res.status)
  return "sent"
}

function submit(original: string, edited: string, entry: Entry, note: string) {
  const path = `${CONTENT_DIR}/${entry.filePath}`
  const diff = lineDiff(original.split("\n"), edited.split("\n"))
  const head =
    `**Page:** ${location.href.split("#")[0]}\n` +
    `**Source:** \`${path}\` (published version)\n` +
    (note.trim() ? `\n**Note from the editor:**\n${note.trim()}\n` : "") +
    `\n`
  const mk = (d: string, extra = "") =>
    head +
    "<details open><summary>Changes</summary>\n\n```diff\n" +
    d +
    "\n```\n\n</details>\n" +
    extra
  const title = `Edit suggestion: ${entry.title ?? entry.filePath}`
  const url = (body: string) =>
    `https://github.com/${REPO}/issues/new?labels=${LABEL}&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`

  let body = mk(diff)
  let copied = false
  if (url(body).length > MAX_URL) {
    // Too long for a link: put the full edited text on the clipboard instead.
    copied = true
    body =
      head +
      "_The edit was too long for a link. The full edited Markdown was copied to the clipboard: paste it below, inside a code block._\n\n"
    try {
      navigator.clipboard.writeText(edited)
    } catch {
      copied = false
    }
  }
  window.open(url(body), "_blank", "noopener")
  return copied
}

async function openEditor(entry: Entry) {
  closeModal()
  const status = el("p", {
    class: "es-status",
    textContent: "Loading the page source…",
  })
  const ta = el("textarea", {
    class: "es-text",
    spellcheck: true,
    disabled: true,
  })
  const prev = el("div", { class: "es-preview" })
  const note = el("input", {
    class: "es-note",
    type: "text",
    placeholder: "Optional note to the author",
  })
  const save = el("button", {
    class: "es-btn es-primary",
    textContent: WORKER_URL ? "Send suggestion" : "Save & open GitHub issue",
  })
  const cancel = el("button", { class: "es-btn", textContent: "Cancel" })
  const tabEdit = el("button", {
    class: "es-tab es-active",
    textContent: "Edit",
  })
  const tabPrev = el("button", { class: "es-tab", textContent: "Preview" })
  save.disabled = true

  const tools: [string, string, () => void][] = [
    ["B", "Bold", () => wrapSelection(ta, "**", "**", "bold")],
    ["I", "Italic", () => wrapSelection(ta, "*", "*", "italic")],
    ["H", "Heading", () => prefixLines(ta, "## ")],
    ["•", "Bulleted list", () => prefixLines(ta, "- ")],
    ["❝", "Quote", () => prefixLines(ta, "> ")],
    ["</>", "Code", () => wrapSelection(ta, "`", "`", "code")],
    ["🔗", "Link", () => wrapSelection(ta, "[", "](https://)", "text")],
  ]
  const bar = el(
    "div",
    { class: "es-toolbar" },
    tools.map(([label, title, fn]) =>
      el("button", {
        class: "es-tool",
        title,
        type: "button",
        textContent: label,
        onclick: (ev: Event) => {
          ev.preventDefault()
          fn()
        },
      }),
    ),
  )

  const setTab = (p: boolean) => {
    tabEdit.classList.toggle("es-active", !p)
    tabPrev.classList.toggle("es-active", p)
    ta.style.display = p ? "none" : ""
    bar.style.display = p ? "none" : ""
    prev.style.display = p ? "block" : "none"
    if (p) prev.innerHTML = preview(ta.value)
  }
  tabEdit.onclick = () => setTab(false)
  tabPrev.onclick = () => setTab(true)
  prev.style.display = "none"

  const modal = el("div", { id: MODAL_ID, class: "es-overlay" }, [
    el("div", { class: "es-dialog", role: "dialog" } as any, [
      el("div", { class: "es-head" }, [
        el("h2", { textContent: `Suggest an edit: ${entry.title ?? ""}` }),
        el("button", {
          class: "es-x",
          title: "Close",
          textContent: "×",
          onclick: closeModal,
        }),
      ]),
      el("p", {
        class: "es-help",
        textContent: WORKER_URL
          ? "Edit the text below, then send it. Your changes go to the author to review."
          : "Edit the text below, then save. This opens a GitHub issue with your changes for the author to review. You need a GitHub account to submit it.",
      }),
      el("div", { class: "es-tabs" }, [tabEdit, tabPrev]),
      status,
      bar,
      ta,
      prev,
      note,
      el("div", { class: "es-actions" }, [cancel, save]),
    ]),
  ])
  document.body.append(modal)
  document.body.classList.add("es-open")
  cancel.onclick = closeModal
  modal.addEventListener("mousedown", (e) => {
    if (e.target === modal) closeModal()
  })

  let original = ""
  try {
    const res = await fetch(rawUrl(entry.filePath!))
    if (!res.ok) throw new Error("HTTP " + res.status)
    original = (await res.text()).replace(/\r\n/g, "\n")
    ta.value = original
    ta.disabled = false
    save.disabled = false
    status.remove()
    ta.focus({ preventScroll: true })
    ta.setSelectionRange(0, 0)
    ta.scrollTop = 0
  } catch (err) {
    status.textContent = "Could not load the page source (" + (err as Error).message + ")."
    return
  }

  save.onclick = () => {
    const edited = ta.value.replace(/\r\n/g, "\n")
    if (edited === original) {
      alert("You haven't changed anything yet.")
      return
    }
    if (WORKER_URL) {
      save.disabled = true
      save.textContent = "Sending…"
      submitViaWorker(original, edited, entry, note.value)
        .then(() => {
          closeModal()
          alert("Thanks! Your suggestion was sent.")
        })
        .catch((err) => {
          save.disabled = false
          save.textContent = "Send suggestion"
          alert(
            "Could not send your suggestion (" + (err as Error).message + "). Please try again.",
          )
        })
      return
    }
    const copied = submit(original, edited, entry, note.value)
    closeModal()
    if (copied) alert("Your full edit was copied to the clipboard. Paste it into the issue.")
  }
}

// ---------------------------------------------------------------- button

async function mount() {
  document.getElementById(BTN_ID)?.remove()
  const slug = document.body.getAttribute("data-slug")
  if (!slug || slug === "404" || typeof fetchData === "undefined") return
  let index: Record<string, Entry> = {}
  try {
    index = (await fetchData) ?? {}
  } catch {
    return
  }
  const entry = index[slug]
  if (!entry?.filePath || !/\.md$/i.test(entry.filePath)) return
  entry.filePath = entry.filePath.replace(new RegExp("^" + CONTENT_DIR + "/"), "")
  // Folder and tag pages are listed in the index but have no source note on GitHub: no button.
  try {
    const head = await fetch(rawUrl(entry.filePath), { method: "HEAD" })
    if (!head.ok) return
  } catch {
    return
  }
  if (document.body.getAttribute("data-slug") !== slug) return // navigated away meanwhile
  const btn = el("button", {
    id: BTN_ID,
    class: "es-fab",
    title: "Suggest an edit to this page",
    ariaLabel: "Suggest an edit to this page",
    innerHTML:
      '<span aria-hidden="true">✏️</span><span class="es-fab-label"> Suggest an edit</span>',
    onclick: () => openEditor(entry),
  })
  document.body.append(btn)
}

document.addEventListener("nav", () => {
  closeModal()
  void mount()
})
