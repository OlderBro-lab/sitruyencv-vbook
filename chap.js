load("common.js");
function execute(url) {
  var doc = fetch(url).html();
  var content = pickFirst(doc, [
    "#chapter-content", ".chapter-content", ".reading-content", ".content",
    "article", ".prose", ".chapter"
  ]);
  if (!content) return Response.error("Không tìm thấy nội dung chương. Gửi ảnh lỗi cho em sửa selector.");
  content.select("script,style,ins,iframe,button,.ads,.advertisement,.comment,.breadcrumb").remove();
  return Response.success(cleanContent(content.html()));
}
