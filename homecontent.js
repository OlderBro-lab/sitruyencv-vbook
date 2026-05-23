load("common.js");
function execute(url, page) {
  var p = page ? parseInt(page) : 1;
  var target = url;
  if (p > 1) target = url.replace(/\/$/, "") + "?page=" + p;
  var doc = fetch(target).html();
  var list = parseStoryCards(doc);
  var next = list.length > 0 ? String(p + 1) : null;
  return Response.success(list, next);
}
