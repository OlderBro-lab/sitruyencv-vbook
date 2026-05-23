load("common.js");
function execute(key, page) {
  var p = page ? parseInt(page) : 1;
  var q = encodeURIComponent(key);
  var urls = [
    BASE + "/search?keyword=" + q + "&page=" + p,
    BASE + "/search?q=" + q + "&page=" + p,
    BASE + "/tim-kiem?keyword=" + q + "&page=" + p
  ];
  var list = [];
  for (var i = 0; i < urls.length; i++) {
    try {
      var doc = fetch(urls[i]).html();
      list = parseStoryCards(doc);
      if (list.length > 0) break;
    } catch(e) {}
  }
  return Response.success(list, list.length > 0 ? String(p + 1) : null);
}
