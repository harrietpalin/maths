function renderHeader(active) {
  const links = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "practice.html", label: "Practice", key: "practice" },
    { href: "exam.html", label: "Exam Mode", key: "exam" }
  ];
  return `
    <header class="site-header">
      <a class="brand" href="index.html">🧮 Bright Sparks Maths</a>
      <nav class="main-nav">
        ${links.map(l => `<a href="${l.href}"${active === l.key ? ' style="text-decoration:underline"' : ""}>${l.label}</a>`).join("")}
      </nav>
    </header>`;
}

function renderFooter() {
  return `<footer class="site-footer">Bright Sparks Maths &mdash; practice makes progress. Built for confident, curious learners.</footer>`;
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function injectChrome(active) {
  document.getElementById("site-header").innerHTML = renderHeader(active);
  document.getElementById("site-footer").innerHTML = renderFooter();
}
