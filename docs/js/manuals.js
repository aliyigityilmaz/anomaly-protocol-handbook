// Manuals page: filter the language table as you type.
(function () {
    var input = document.getElementById("langFilter");
    if (!input) return;
    var rows = document.querySelectorAll(".lang-table tbody tr");
    var count = document.getElementById("langCount");
    var none = document.getElementById("langNone");
    input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        var shown = 0;
        rows.forEach(function (r) {
            var hit = !q || r.getAttribute("data-search").indexOf(q) !== -1;
            r.classList.toggle("hidden", !hit);
            if (hit) shown++;
        });
        count.textContent = shown + (shown === 1 ? " row" : " rows");
        none.style.display = shown ? "none" : "block";
    });
})();
