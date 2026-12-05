/* Runs in <head>: show the power-on intro once per session, only on the home page. */
(function () {
  var d = document.documentElement;
  try {
    if (sessionStorage.getItem("seen") || !/(^\/$|index\.html$)/.test(location.pathname)) d.className += " no-intro";
    sessionStorage.setItem("seen", "1");
  } catch (e) { d.className += " no-intro"; }
})();
