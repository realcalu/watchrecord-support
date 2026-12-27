(function () {
  var search = document.getElementById("faq-search");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-faq]"));
  var empty = document.getElementById("faq-empty");
  var copyBtn = document.getElementById("copy-template");
  var template = document.getElementById("feedback-template");
  var copyStatus = document.getElementById("copy-status");

  function normalize(value) {
    return (value || "").toLowerCase().replace(/\s+/g, "");
  }

  function filterFaq() {
    if (!search) return;
    var query = normalize(search.value);
    var visible = 0;
    items.forEach(function (item) {
      var haystack = normalize(item.textContent);
      var match = !query || haystack.indexOf(query) !== -1;
      item.hidden = !match;
      if (match) visible += 1;
      if (query && match) item.open = true;
    });
    if (empty) empty.classList.toggle("show", visible === 0);
  }

  if (search) {
    search.addEventListener("input", filterFaq);
  }

  function setStatus(text) {
    if (copyStatus) copyStatus.textContent = text;
  }

  function fallbackCopy(text) {
    template.focus();
    template.select();
    try {
      return document.execCommand("copy");
    } catch (err) {
      return false;
    }
  }

  if (copyBtn && template) {
    copyBtn.addEventListener("click", function () {
      var text = template.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          setStatus("模板已复制。请先删掉示例说明，再自行粘贴到 GitHub Issue。");
        }).catch(function () {
          setStatus(fallbackCopy(text) ? "模板已复制。请先删掉示例说明，再自行粘贴到 GitHub Issue。" : "复制失败，请手动全选模板后复制。");
        });
      } else {
        setStatus(fallbackCopy(text) ? "模板已复制。请先删掉示例说明，再自行粘贴到 GitHub Issue。" : "复制失败，请手动全选模板后复制。");
      }
    });
  }
})();
