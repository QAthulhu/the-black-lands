// On phones the Backlinks box is just a heading: tap it to open the links in a scrollable popup.
const MOBILE = "(max-width: 800px)"

function closePopup() {
  document.getElementById("bl-popup")?.remove()
  document.body.classList.remove("bl-open")
}

function openPopup(box: HTMLElement) {
  closePopup()
  const list = box.querySelector("ul")
  if (!list) return
  const overlay = document.createElement("div")
  overlay.id = "bl-popup"
  overlay.className = "bl-overlay"
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePopup()
  })

  const dialog = document.createElement("div")
  dialog.className = "bl-dialog"
  dialog.setAttribute("role", "dialog")
  dialog.setAttribute("aria-label", "Backlinks")

  const header = document.createElement("div")
  header.className = "bl-header"
  const title = document.createElement("strong")
  title.textContent = "Backlinks"
  const close = document.createElement("button")
  close.className = "bl-close"
  close.type = "button"
  close.setAttribute("aria-label", "Close")
  close.textContent = "×"
  close.addEventListener("click", closePopup)
  header.append(title, close)

  const body = document.createElement("ul")
  body.className = "bl-list"
  list.querySelectorAll("li:not(.overflow-end)").forEach((li) => {
    const c = li.cloneNode(true) as HTMLElement
    c.querySelector("a")?.addEventListener("click", closePopup)
    body.append(c)
  })

  dialog.append(header, body)
  overlay.append(dialog)
  document.body.append(overlay)
  document.body.classList.add("bl-open")
}

function setup() {
  closePopup()
  document.querySelectorAll<HTMLElement>(".backlinks").forEach((box) => {
    if (box.dataset.acc) return
    const head = box.querySelector("h3")
    const list = box.querySelector("ul")
    if (!head || !list) return
    box.dataset.acc = "1"
    const count = list.querySelectorAll("li:not(.overflow-end)").length
    const label = document.createElement("span")
    label.className = "bl-count"
    label.textContent = ` (${count})`
    head.append(label)
    box.classList.add("bl-acc")
    head.setAttribute("role", "button")
    head.setAttribute("tabindex", "0")
    const open = () => {
      if (window.matchMedia(MOBILE).matches) openPopup(box)
    }
    head.addEventListener("click", open)
    head.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        open()
      }
    })
  })
}

setup()
document.addEventListener("nav", setup)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePopup()
})
