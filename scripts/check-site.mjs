import assert from "node:assert/strict"

// Run against an existing dev or production server. No browser packages required.
const base = process.env.SITE_URL || "http://localhost:3000"

const routes = [
  ["/", ["One Partner for Business", "/services/business-banking-support", "independent financing broker"]],
  ["/about", ["Our Story", "Our companies &amp; licences"]],
  ["/free-consultation", ["Request a call back", "Book My Free Consultation"]],
  ["/contact", ["Google Maps", "mailto:info@alaidygroup.com"]],
  ["/uae-55", ["UAE 55", "/services/mortgage-solutions"]],
  ["/services/mortgage-solutions", ["Mortgage Solutions", "eligibility criteria"]],
  ["/services/accounting-services", ["Accounting Services", "Bookkeeping"]],
]

for (const [route, expected] of routes) {
  const response = await fetch(new URL(route, base))
  assert.equal(response.status, 200, `${route}: page failed`)
  const html = await response.text()
  assert.ok(!html.includes("Edit Content"), `${route}: captured Framer editor is still present`)
  for (const text of expected) assert.ok(html.includes(text), `${route}: missing expected content ${text}`)

  const stylesheets = [...html.matchAll(/<link\b[^>]*href="([^"]+\.css[^\"]*)"[^>]*>/g)]
    .map(match => match[1].replaceAll("&amp;", "&"))
  assert.ok(stylesheets.length > 0, `${route}: no CSS linked`)
  const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*>/g)]
    .map(match => match[1].replaceAll("&amp;", "&"))
  const assets = new Set([...stylesheets, ...scripts])
  for (const asset of assets) {
    const url = new URL(asset, base)
    if (url.origin !== new URL(base).origin) continue
    const result = await fetch(url)
    assert.equal(result.status, 200, `${route}: missing asset ${url.pathname}`)
    if (stylesheets.includes(asset)) {
      assert.match(result.headers.get("content-type") || "", /text\/css/, `${asset}: wrong CSS response`)
      assert.ok((await result.text()).length > 100, `${asset}: empty CSS`)
    }
  }

  if (route === "/") {
    assert.ok(html.includes("/images/brand/logo-blue.png"), "Original brand logo is missing")
    assert.ok(!html.includes("Mohamed Mady"), "Unverified static review is present")
  }
  console.log(`${route}: page, ${assets.size} CSS/JS assets, expected content, and editor removal passed`)
}

const arabic = await fetch(new URL("/", base), { headers: { cookie: "site-language=ar" } })
assert.equal(arabic.status, 200, "Arabic homepage failed")
assert.ok(new URL(arabic.url).pathname === "/ar", "Arabic language prefix was not preserved")
assert.ok((await arabic.text()).includes('<html lang="ar" dir="rtl">'), "Arabic language or RTL direction is missing")
const englishPrefix = await fetch(new URL("/en/services/business-finance", base))
assert.equal(englishPrefix.status, 200, "English-prefixed service route failed")
assert.ok((await englishPrefix.text()).includes('<html lang="en" dir="ltr">'), "English-prefixed service route has incorrect document language")
const invalidContact = await fetch(new URL("/api/contact", base), {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ email: "not-an-email" }),
})
assert.equal(invalidContact.status, 400, "Invalid contact details were accepted")
console.log("Locale-prefixed pages, RTL direction, and contact validation passed")
