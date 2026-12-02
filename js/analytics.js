/* Google Analytics 4 (G-DSG7D1GJSC). Runs only on the live domain, so visits to test.vzurita.com or a local copy are not counted. */
(function () {
  var host = location.hostname;
  if (host !== "vzurita.com" && host !== "www.vzurita.com") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=G-DSG7D1GJSC";
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "G-DSG7D1GJSC");
})();
