/*
 * Cookie consent + Google Analytics (GDPR / ePrivacy).
 * Analytics is loaded ONLY after the visitor accepts. The choice is kept in localStorage
 * ("kic-consent" = "granted" | "denied") and can be changed with any element that has
 * the data-cookie-settings attribute (footer link "Cookie Settings").
 * Manual downloads are counted with data-manual="<Language>" on the link (only with consent).
 */
(function () {
    var GA_ID = "G-PV276VM1C3";
    var KEY = "kic-consent";

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };

    var loaded = false;
    function loadAnalytics() {
        if (loaded) return;
        loaded = true;
        gtag("js", new Date());
        gtag("config", GA_ID, { anonymize_ip: true });
        var s = document.createElement("script");
        s.async = true;
        s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
        document.head.appendChild(s);
    }

    function getChoice() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function setChoice(value) {
        try { localStorage.setItem(KEY, value); } catch (e) { /* private mode: ask again next time */ }
    }

    function removeGaCookies() {
        document.cookie.split(";").forEach(function (c) {
            var name = c.split("=")[0].trim();
            if (name.indexOf("_ga") === 0) {
                var host = location.hostname;
                document.cookie = name + "=; Max-Age=0; path=/";
                document.cookie = name + "=; Max-Age=0; path=/; domain=" + host;
                document.cookie = name + "=; Max-Age=0; path=/; domain=." + host.replace(/^www\./, "");
            }
        });
    }

    function hideBanner() {
        var b = document.getElementById("cookieBanner");
        if (b) b.remove();
    }

    function showBanner() {
        if (document.getElementById("cookieBanner")) return;
        var b = document.createElement("div");
        b.id = "cookieBanner";
        b.className = "cookie-banner";
        b.setAttribute("role", "dialog");
        b.setAttribute("aria-live", "polite");
        b.setAttribute("aria-label", "Cookie consent");
        b.innerHTML =
            '<p>We use Google Analytics cookies to see how many people visit the site and download the manuals. ' +
            'Nothing is tracked unless you accept. <a href="/privacy.html">Privacy Policy</a></p>' +
            '<div class="cookie-actions">' +
            '<button type="button" class="cookie-btn" data-consent="denied">Decline</button>' +
            '<button type="button" class="cookie-btn accept" data-consent="granted">Accept</button>' +
            "</div>";
        b.addEventListener("click", function (e) {
            var v = e.target.getAttribute("data-consent");
            if (!v) return;
            setChoice(v);
            hideBanner();
            if (v === "granted") {
                loadAnalytics();
            } else if (loaded) {
                // consent withdrawn after Analytics was running: clear its cookies and start clean
                removeGaCookies();
                location.reload();
            } else {
                removeGaCookies();
            }
        });
        document.body.appendChild(b);
    }

    function init() {
        var choice = getChoice();
        if (choice === "granted") loadAnalytics();
        else if (choice !== "denied") showBanner();

        document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
            el.addEventListener("click", function (e) {
                e.preventDefault();
                showBanner();
            });
        });

        document.querySelectorAll("[data-manual]").forEach(function (el) {
            el.addEventListener("click", function () {
                if (loaded) gtag("event", "manual_download", { language: el.getAttribute("data-manual") });
            });
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
