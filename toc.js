load("common.js");
function execute(url) {
  var m = url.match(/\/story\/(\d+)/);
  var id = m ? m[1] : "";
  var doc = fetch(url).html();
  var list = [];
  var links = doc.select("a[href^=/read/" + id + "/], a[href*='/read/" + id + "/']");
  var seen = {};
  for (var i = 0; i < links.size(); i++) {
    var a = links.get(i);
    var href = absUrl(a.attr("href"));
    if (seen[href]) continue;
    seen[href] = true;
    var name = a.text().trim();
    if (!name) name = "Chương " + (list.length + 1);
    list.push({ name: name, url: href, host: BASE });
  }
  if (list.length == 0 && id) {
    for (var c = 1; c <= 3000; c++) {
      list.push({ name: "Chương " + c, url: BASE + "/read/" + id + "/" + c, host: BASE });
    }
  }
  return Response.success(list);
}
