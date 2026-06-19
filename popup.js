var CATS = {
  all: "全部",
  db: "db",
  query: "query",
  entry: "entry",
  subtable: "子表格",
  param: "param",
  response: "response",
  mailer: "mailer",
  util: "util",
  log: "log",
  user: "user",
  approval: "approval",
  account: "account",
  patterns: "Patterns"
};

var builtinSnippets = [];
var customSnippets = [];
var currentCat = "all";
var expandedId = null;
var editingId = null;
var showCustom = false;

function loadBuiltin() {
  var url = chrome.runtime.getURL("snippets.json");
  return fetch(url)
    .then(function(r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function(data) {
      builtinSnippets = data;
    })
    .catch(function(err) {
      document.getElementById("list").innerHTML =
        "<div class='empty'>載入失敗：" + err.message + "</div>";
      throw err;
    });
}

function loadCustom() {
  return new Promise(function(resolve) {
    chrome.storage.local.get("customSnippets", function(result) {
      customSnippets = result.customSnippets || [];
      resolve();
    });
  });
}

function saveCustom() {
  chrome.storage.local.set({ customSnippets: customSnippets });
}

function esc(str) {
  return String(str || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function highlight(text, q) {
  if (!q) return esc(text);
  var re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + ")", "gi");
  return esc(text).replace(re, "<mark class='highlight'>$1</mark>");
}

function renderTabs() {
  var el = document.getElementById("tabs");
  var cats = Object.keys(CATS);
  el.innerHTML = cats.map(function(c) {
    return "<span class='tab" + (currentCat === c ? " active" : "") + "' data-cat='" + c + "'>" + CATS[c] + "</span>";
  }).join("");
  el.querySelectorAll(".tab").forEach(function(t) {
    t.addEventListener("click", function() {
      currentCat = this.dataset.cat;
      expandedId = null;
      renderTabs();
      renderList();
    });
  });
}

function getFiltered() {
  var q = document.getElementById("search").value.trim().toLowerCase();
  var all = builtinSnippets;
  return all.filter(function(s) {
    var catOk = currentCat === "all" || s.category === currentCat;
    if (!catOk) return false;
    if (!q) return true;
    return s.title.toLowerCase().indexOf(q) >= 0 ||
           s.code.toLowerCase().indexOf(q) >= 0 ||
           (s.tags || []).some(function(t) { return t.toLowerCase().indexOf(q) >= 0; });
  });
}

function renderList() {
  var q = document.getElementById("search").value.trim().toLowerCase();
  var items = getFiltered();
  var el = document.getElementById("list");
  document.getElementById("resultCount").textContent = items.length + " 個片段";

  if (!items.length) {
    el.innerHTML = "<div class='empty'>沒有符合的片段</div>";
    return;
  }

  // Group by category when showing "all"
  var html = "";
  if (currentCat === "all" && !q) {
    var groups = {};
    items.forEach(function(s) {
      if (!groups[s.category]) groups[s.category] = [];
      groups[s.category].push(s);
    });
    Object.keys(groups).forEach(function(cat) {
      html += "<div class='section-label'>" + (CATS[cat] || cat) + "</div>";
      groups[cat].forEach(function(s) { html += renderItem(s, q); });
    });
  } else {
    items.forEach(function(s) { html += renderItem(s, q); });
  }

  el.innerHTML = html;
  bindItemEvents(el, false);
}

function renderItem(s, q) {
  var isExp = expandedId === s.id;
  return "<div class='item" + (isExp ? " expanded" : "") + "' data-id='" + s.id + "'>" +
    "<div class='item-info'>" +
    "<div class='item-title'>" + highlight(s.title, q) + "</div>" +
    "<div class='item-cat'>" + (CATS[s.category] || s.category) + "</div>" +
    "</div>" +
    "<button class='item-copy' data-id='" + s.id + "'>複製</button>" +
    "</div>" +
    (isExp ? "<div class='code-block visible'>" + esc(s.code) + "</div>" : "");
}

function bindItemEvents(container, isCustom) {
  var snippetsRef = isCustom ? customSnippets : builtinSnippets;
  container.querySelectorAll(".item").forEach(function(el) {
    el.addEventListener("click", function(e) {
      if (e.target.classList.contains("item-copy") || e.target.classList.contains("item-del")) return;
      var id = this.dataset.id;
      expandedId = expandedId === id ? null : id;
      if (isCustom) renderCustomList(); else renderList();
    });
  });
  container.querySelectorAll(".item-copy").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      var id = this.dataset.id;
      var snippet = snippetsRef.filter(function(s) { return s.id === id; })[0];
      if (!snippet) return;
      navigator.clipboard.writeText(snippet.code).then(function() {
        btn.textContent = "✓ 已複製";
        btn.classList.add("copied");
        setTimeout(function() {
          btn.textContent = "複製";
          btn.classList.remove("copied");
        }, 1500);
      });
    });
  });
  if (isCustom) {
    container.querySelectorAll(".item-del").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        var id = this.dataset.id;
        customSnippets = customSnippets.filter(function(s) { return s.id !== id; });
        saveCustom();
        renderCustomList();
      });
    });
  }
}

function renderCustomList() {
  var el = document.getElementById("customList");
  if (!customSnippets.length) {
    el.innerHTML = "<div class='empty'>尚無自訂片段<br>點上方「新增片段」加入</div>";
    return;
  }
  var html = customSnippets.map(function(s) {
    var isExp = expandedId === s.id;
    return "<div class='item" + (isExp ? " expanded" : "") + "' data-id='" + s.id + "'>" +
      "<div class='item-info'>" +
      "<div class='item-title'>" + esc(s.title) + "</div>" +
      "<div class='item-cat'>" + (CATS[s.category] || s.category) + "</div>" +
      "</div>" +
      "<button class='item-copy' data-id='" + s.id + "'>複製</button>" +
      "<button class='item-del' data-id='" + s.id + "'>✕</button>" +
      "</div>" +
      (isExp ? "<div class='code-block visible'>" + esc(s.code) + "</div>" : "");
  }).join("");
  el.innerHTML = html;
  bindItemEvents(el, true);
}

function toggleView(custom) {
  showCustom = custom;
  expandedId = null;
  document.getElementById("mainPanel").classList.toggle("hidden", custom);
  document.getElementById("customPanel").classList.toggle("visible", custom);
  document.getElementById("navCustom").textContent = custom ? "← 回 API 查詢" : "自訂片段 →";
  if (custom) renderCustomList();
}

document.getElementById("navCustom").addEventListener("click", function() {
  toggleView(!showCustom);
});

document.getElementById("btnAdd").addEventListener("click", function() {
  editingId = null;
  document.getElementById("efTitle").value = "";
  document.getElementById("efCode").value = "";
  document.getElementById("efCat").value = "custom";
  document.getElementById("editForm").classList.add("visible");
  document.getElementById("efTitle").focus();
});

document.getElementById("btnCancelEdit").addEventListener("click", function() {
  document.getElementById("editForm").classList.remove("visible");
  editingId = null;
});

document.getElementById("btnSaveEdit").addEventListener("click", function() {
  var title = document.getElementById("efTitle").value.trim();
  var code = document.getElementById("efCode").value.trim();
  if (!title || !code) { alert("名稱和程式碼為必填"); return; }
  var cat = document.getElementById("efCat").value;
  if (editingId) {
    var idx = customSnippets.findIndex(function(s) { return s.id === editingId; });
    if (idx >= 0) customSnippets[idx] = { id: editingId, title: title, category: cat, code: code };
  } else {
    customSnippets.unshift({ id: "c_" + Date.now(), title: title, category: cat, code: code });
  }
  saveCustom();
  document.getElementById("editForm").classList.remove("visible");
  editingId = null;
  renderCustomList();
});

document.getElementById("btnExport").addEventListener("click", function() {
  var blob = new Blob([JSON.stringify(customSnippets, null, 2)], { type: "application/json" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "ragic-custom-snippets.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importFile").addEventListener("change", function(e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(ev) {
    try {
      var data = JSON.parse(ev.target.result);
      if (Array.isArray(data)) {
        customSnippets = data;
        saveCustom();
        renderCustomList();
        alert("匯入成功！共 " + data.length + " 個片段");
      }
    } catch(err) { alert("JSON 格式錯誤"); }
  };
  reader.readAsText(file);
  e.target.value = "";
});

document.getElementById("search").addEventListener("input", function() {
  expandedId = null;
  renderList();
});

// Init
Promise.all([loadBuiltin(), loadCustom()]).then(function() {
  renderTabs();
  renderList();
});
