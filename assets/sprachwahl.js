// Holzwerkstatt – Sprachwahl für Leseseiten (plattformen/corporate.md § 6.1, H-023).
// Eine Adresse, alle Sprachen im Dokument: Blöcke .hw-sprache[lang][id] mit Ankerpräfix data-anker ("" oder "en-").
// Gezeigt wird eine Sprache: ?lang=de|en, sonst der Anker (#en, #en-intervals), sonst data-standard an <html>.
// Kein Speicher, keine Cookies – die Wahl wandert nur in Links mit. Ohne Skript sind alle Sprachen sichtbar.
(() => {
  const html = document.documentElement
  const bloecke = [...document.querySelectorAll('.hw-sprache[lang]')]
  if (bloecke.length < 2) return
  const sprachen = bloecke.map((b) => b.lang)
  const standard = html.dataset.standard ?? sprachen[0]
  const url = new URL(location.href)
  const hash = decodeURIComponent(location.hash.slice(1))

  // Anker → Grundname und Sprache (#en-intervals → intervals/en, #intervals → intervals/de, #en → /en)
  const zerlegen = (id) => {
    for (const b of bloecke) {
      if (id === b.id) return { basis: '', sprache: b.lang }
      const p = b.dataset.anker ?? ''
      if (id.startsWith(p) && b.querySelector(`[id="${CSS.escape(id)}"]`)) return { basis: id.slice(p.length), sprache: b.lang }
    }
    return null
  }
  const ankerIn = (basis, sprache) => {
    const b = bloecke[sprachen.indexOf(sprache)]
    const id = basis ? (b.dataset.anker ?? '') + basis : b.id
    return b.querySelector(`[id="${CSS.escape(id)}"]`) || b.id === id ? id : b.id
  }

  const ziel = hash ? zerlegen(hash) : null
  const param = url.searchParams.get('lang')
  const sprache = sprachen.includes(param) ? param : ziel && hash === ziel.sprache ? ziel.sprache : standard
  html.lang = sprache
  html.dataset.sprache = sprache
  for (const b of bloecke) b.hidden = b.lang !== sprache
  // Kurze Texte außerhalb der Blöcke (Fuß): <span class="hw-sprachtext" lang="de">
  for (const e of document.querySelectorAll('.hw-sprachtext[lang]')) e.hidden = e.lang !== sprache

  // Zum Abschnitt in der gewählten Sprache springen
  if (ziel && ziel.basis) document.getElementById(ankerIn(ziel.basis, sprache))?.scrollIntoView()
  else if (ziel) window.scrollTo(0, 0)

  // Umschalter: aktuelle Sprache markieren, Ziel behält den Abschnitt
  for (const a of document.querySelectorAll('.hw-sprachwahl a[hreflang]')) {
    const l = a.hreflang
    if (l === sprache) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current')
    const u = new URL(location.href)
    if (l === standard) u.searchParams.delete('lang'); else u.searchParams.set('lang', l)
    u.hash = ziel && ziel.basis ? ankerIn(ziel.basis, l) : ''
    a.href = u.pathname + u.search + u.hash
  }

  // Interne Links behalten die Sprache
  if (sprache !== standard) {
    for (const a of document.querySelectorAll('a[href]')) {
      if (a.closest('.hw-sprachwahl')) continue
      const u = new URL(a.getAttribute('href'), location.href)
      if (u.origin !== location.origin || u.pathname === location.pathname && !a.getAttribute('href').split('#')[0]) continue
      u.searchParams.set('lang', sprache)
      a.href = u.pathname + u.search + u.hash
    }
  }
})()
