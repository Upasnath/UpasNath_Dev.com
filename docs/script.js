(function () {
  var b = document.getElementById("menu"), n = document.getElementById("nav");
  if (!b || !n) return;
  b.addEventListener("click", function () {
    var o = n.classList.toggle("open");
    b.setAttribute("aria-expanded", o ? "true" : "false");
  });
  n.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { n.classList.remove("open"); b.setAttribute("aria-expanded", "false"); });
  });
})();
