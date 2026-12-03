(function () {
  "use strict";

  /* ---------- top navigation, same behaviour as the home page ---------- */
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("stuck", window.scrollY > 22); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  function setMenu(open) {
    drawer.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { setMenu(!drawer.classList.contains("open")); });
  drawer.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var year = document.getElementById("yr");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- tabs: the highlight glides from the page you came from ---------- */
  var tabs = document.querySelector(".tabs");
  var links = Array.prototype.slice.call(tabs.querySelectorAll("a"));
  var on = tabs.querySelector(".pill-on");
  var hover = tabs.querySelector(".pill-hover");
  var current = links.findIndex(function (a) { return a.hasAttribute("aria-current"); });

  function place(pill, link) {
    pill.style.width = link.offsetWidth + "px";
    pill.style.transform = "translateX(" + link.offsetLeft + "px)";
  }
  var last = Number(sessionStorage.getItem("tab") || current);
  place(on, links[last] || links[current]);
  tabs.classList.add("placed");
  void on.offsetWidth;
  tabs.classList.add("ready");
  place(on, links[current]);
  sessionStorage.setItem("tab", String(current));
  window.addEventListener("resize", function () { place(on, links[current]); });
  if (document.fonts) document.fonts.ready.then(function () { place(on, links[current]); });

  links.forEach(function (link, i) {
    function show() { if (i !== current) { place(hover, link); hover.style.opacity = "1"; } else { hover.style.opacity = "0"; } }
    link.addEventListener("mouseenter", show);
    link.addEventListener("focus", show);
    link.addEventListener("blur", function () { hover.style.opacity = "0"; });
  });
  tabs.addEventListener("mouseleave", function () { hover.style.opacity = "0"; });

  /* ---------- delete account ---------- */
  var form = document.getElementById("del");
  if (!form) return;

  // The same server the app talks to. A local preview never reaches the real one.
  var local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  var API = local ? "http://localhost:5055" : "https://dawa-lens.vercel.app";

  var email = document.getElementById("del-email");
  var pass = document.getElementById("del-pass");
  var agree = document.getElementById("del-ok");
  var go = document.getElementById("del-go");
  var error = document.getElementById("del-error");
  var done = document.getElementById("del-done");
  var busy = false;

  function check() { go.disabled = busy || !email.value.trim() || !pass.value || !agree.checked; }
  form.addEventListener("input", check);
  form.addEventListener("change", check);

  function call(path, options) {
    return fetch(API + path, options).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) { var e = new Error(data.error || "Something went wrong. Please try again."); e.fromServer = true; throw e; }
        return data;
      });
    });
  }

  // Signs in to prove the account is theirs, then deletes it. Nothing is saved.
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    check();
    if (go.disabled) return;
    busy = true; check();
    go.textContent = "Deleting your account";
    error.hidden = true;
    call("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.value.trim(), password: pass.value })
    }).then(function (session) {
      return call("/api/auth/me", { method: "DELETE", headers: { Authorization: "Bearer " + session.token } });
    }).then(function () {
      form.reset();
      form.hidden = true;
      done.hidden = false;
      document.getElementById("delete-form").scrollIntoView({ block: "center" });
    }).catch(function (err) {
      error.textContent = err.fromServer ? err.message : "We could not reach the server. Check your connection and try again.";
      error.hidden = false;
      busy = false;
      go.textContent = "Delete my account";
      check();
    });
  });
})();
