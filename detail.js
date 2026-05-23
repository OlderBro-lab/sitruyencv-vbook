load("common.js");
function execute(url) {
  var doc = fetch(url).html();
  var name = textOf(pickFirst(doc, ["h1", ".story-title", ".novel-title", ".title"]));
  if (!name) name = textOf(doc.select("title").first()).replace(" - Si Truyện CV", "");
  var cover = attrOf(pickFirst(doc, ["img[src*='cover']", ".cover img", ".book img", "img"]), "src");
  var author = textOf(pickFirst(doc, ["a[href*='author']", ".author", ".tac-gia"]));
  var descEl = pickFirst(doc, [".description", ".desc", ".summary", "#description", ".content"]);
  var description = descEl ? cleanContent(descEl.html()) : "";
  var detail = textOf(pickFirst(doc, [".info", ".meta", ".book-info"]));
  return Response.success({
    name: name,
    cover: absUrl(cover),
    host: BASE,
    author: author,
    description: description,
    detail: detail,
    ongoing: true
  });
}
