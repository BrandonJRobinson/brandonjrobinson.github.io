(() => {
  const form = document.getElementById("filters");
  const search = document.getElementById("query");
  const type = document.getElementById("category");
  const count = document.getElementById("matches");
  const empty = document.getElementById("no-hits");
  const groups = Array.from(document.querySelectorAll(".pub-year"));
  const normalize = text => text.toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "")
    .replace(/φ/g, "phi").replace(/[^a-z0-9]+/g, " ").trim();
  const rows = Array.from(document.querySelectorAll(".work"), node => ({
    node, text: normalize(node.textContent + " " + node.dataset.search)
  }));
  function filter() {
    const terms = normalize(search.value).split(/\s+/);
    let matches = 0;
    for (const {node, text} of rows) {
      const keep = (!type.value || type.value === node.dataset.type) &&
        terms.every(term => text.includes(term));
      node.hidden = !keep;
      if (keep) matches++;
    }
    for (const section of groups) {
      section.hidden = !section.querySelector(".work:not([hidden])");
    }
    count.textContent = matches === rows.length ? rows.length + " records" :
      matches + " of " + rows.length + " records";
    empty.hidden = matches !== 0;
  }
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", e => {
    e.preventDefault();
    search.value = "";
    type.value = "";
    filter();
    search.focus();
  });
  search.addEventListener("input", filter);
  type.addEventListener("change", filter);
  window.addEventListener("pageshow", filter);
  form.hidden = false;
  filter();
})();
