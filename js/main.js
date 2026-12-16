// Mobile nav: show on scroll
(function () {
  const nav = document.querySelector(".site-nav")
  if (!nav) return
  function update() {
    nav.classList.toggle("nav--scrolled", window.scrollY > 60)
  }
  window.addEventListener("scroll", update, { passive: true })
  update()
})()

document.addEventListener("DOMContentLoaded", () => {
  // 1. Date-gated CTA state machine (supports ?preview_date=YYYY-MM-DD for pre-launch testing)
  const params = new URLSearchParams(window.location.search)
  const previewDate = params.get("preview_date")
  const todayISO =
    previewDate && /^\d{4}-\d{2}-\d{2}$/.test(previewDate)
      ? previewDate
      : new Date().toISOString().slice(0, 10)

  document.querySelectorAll("[data-cta-role]").forEach((btn) => {
    const openDate = btn.dataset.open
    const closeDate = btn.dataset.close
    if (openDate && todayISO < openDate) {
      if (btn.dataset.preLabel) btn.textContent = btn.dataset.preLabel
      btn.setAttribute("aria-disabled", "true")
      btn.classList.add("is-cta-inactive")
      btn.addEventListener("click", (e) => {
        if (btn.getAttribute("aria-disabled") === "true") e.preventDefault()
      })
    } else if (closeDate && todayISO > closeDate) {
      if (btn.dataset.closedLabel) btn.textContent = btn.dataset.closedLabel
      if (btn.dataset.closedUrl) {
        btn.setAttribute("href", btn.dataset.closedUrl)
      } else {
        btn.setAttribute("aria-disabled", "true")
        btn.classList.add("is-cta-inactive")
        btn.addEventListener("click", (e) => {
          if (btn.getAttribute("aria-disabled") === "true") e.preventDefault()
        })
      }
    }
  })

  // 2. Accessible schedule tabs (ARIA roving tabindex + ArrowLeft/ArrowRight/Home/End + hidden="until-found" beforematch)
  const tabs = Array.from(document.querySelectorAll('.schedule-tab[role="tab"]'))
  const panels = Array.from(document.querySelectorAll('.schedule-day[role="tabpanel"]'))

  function selectTab(nextTab, moveFocus = false) {
    if (!nextTab) return
    const targetDay = nextTab.dataset.day
    tabs.forEach((tab) => {
      const isSelected = tab === nextTab
      tab.setAttribute("aria-selected", isSelected ? "true" : "false")
      tab.setAttribute("tabindex", isSelected ? "0" : "-1")
    })
    panels.forEach((panel) => {
      const isMatch = panel.dataset.day === targetDay
      if (isMatch) {
        panel.removeAttribute("hidden")
        panel.setAttribute("tabindex", "0")
      } else {
        panel.setAttribute("hidden", "until-found")
        panel.removeAttribute("tabindex")
      }
    })
    if (moveFocus) {
      nextTab.focus()
    }
    nextTab.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTab(tab, false))
    tab.addEventListener("keydown", (e) => {
      let nextIdx = null
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length
      else if (e.key === "Home") nextIdx = 0
      else if (e.key === "End") nextIdx = tabs.length - 1
      if (nextIdx !== null) {
        e.preventDefault()
        selectTab(tabs[nextIdx], true)
      }
    })
  })

  panels.forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const matchingTab = tabs.find((t) => t.dataset.day === panel.dataset.day)
      selectTab(matchingTab, false)
    })
  })

  // 3. Smooth scroll for in-page anchor links (respecting prefers-reduced-motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href")
      if (!href || href === "#") return
      const target = document.querySelector(href)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
      history.replaceState(null, "", href)
    })
  })
})
