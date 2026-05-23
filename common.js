
var BASE = "https://sitruyencv.com";

function absUrl(u) {
  if (!u) return "";
  if (u.startsWith("http")) return u;
  if (u.startsWith("/")) return BASE + u;
  return BASE + "/" + u;
}

function textOf(e) {
  return e ? e.text().trim() : "";
}

function attrOf(e, a) {
  return e ? e.attr(a) : "";
}

function cleanContent(html) {
  return Html.clean(html, ["p", "br", "div", "h1", "h2", "h3"]);
}

function pickFirst(doc, selectors) {
  for (var i = 0; i < selectors.length; i++) {
    var e = doc.select(selectors[i]).first();
    if (e) return e;
  }
  return null;
}

function parseStoryCards(doc) {
  var list = [];
  var items = doc.select("a[href^=/story/], a[href*='/story/']");
  var seen = {};
  for (var i = 0; i < items.size(); i++) {
    var a = items.get(i);
    var href = absUrl(a.attr("href"));
    var name = a.text().trim();
    if (!href || !name || seen[href]) continue;
    if (name.length < 2) continue;
    seen[href] = true;
    var parent = a.parent();
    var cover = "";
    for (var j = 0; j < 4 && parent; j++) {
      var img = parent.select("img").first();
      if (img) { cover = absUrl(img.attr("src") || img.attr("data-src")); break; }
      parent = parent.parent();
    }
    list.push({ name: name, link: href, cover: cover, host: BASE, description: "" });
  }
  return list;
}
