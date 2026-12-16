// The bottom menu, shared by all main pages
(function () {
  // Which page are we on? e.g. "topics.html"
  const here = window.location.pathname.split("/").pop() || "index.html";

  const items = [
    ["index.html",    "🏠", "Home"],
    ["topics.html",   "📚", "Topics"],
    ["progress.html", "📊", "Progress"],
    ["me.html",       "👤", "Me"]
  ];

  const nav = document.createElement("nav");
  nav.className = "bottom-nav";

  items.forEach(function (item) {
    const link = document.createElement("a");
    link.href = item[0];
    link.className = "nav-item" + (here === item[0] ? " active" : "");
    link.innerHTML = '<span class="nav-icon">' + item[1] + '</span><span>' + item[2] + '</span>';
    nav.appendChild(link);
  });

  document.body.appendChild(nav);
  document.body.classList.add("has-nav");
})();