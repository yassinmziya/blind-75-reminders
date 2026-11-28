const search = document.getElementById("search");
const availableOnly = document.getElementById("available-only");
const groups = document.getElementById("groups");
const results = document.getElementById("results");
const empty = document.getElementById("empty");
const problems = catalog.flatMap(group => group.problems);
document.getElementById("coverage-number").textContent =
  `${problems.filter(problem => problem.explainers.length).length} / ${problems.length}`;

function render() {
  const query = search.value.trim().toLowerCase();
  let matches = 0;
  groups.replaceChildren();

  for (const group of catalog) {
    const visible = group.problems.filter(problem => {
      const searchable = [group.topic, problem.title, ...problem.explainers.map(item => item.title)].join(" ").toLowerCase();
      return searchable.includes(query) && (!availableOnly.checked || problem.explainers.length > 0);
    });
    if (!visible.length) continue;
    matches += visible.length;

    const section = document.createElement("section");
    section.className = "group";
    const heading = document.createElement("div");
    heading.className = "group-heading";
    const title = document.createElement("h3");
    title.textContent = group.topic;
    const count = document.createElement("span");
    count.className = "group-count";
    count.textContent = `${visible.length} ${visible.length === 1 ? "problem" : "problems"}`;
    heading.append(title, count);
    const list = document.createElement("ul");
    list.className = "problem-list";

    for (const problem of visible) {
      const row = document.createElement("li");
      row.className = "problem";
      const content = document.createElement("div");
      const name = document.createElement("div");
      name.className = "problem-title";
      name.textContent = problem.title;
      content.append(name);
      if (problem.explainers.length) {
        const links = document.createElement("div");
        links.className = "reminders";
        for (const explainer of problem.explainers) {
          const link = document.createElement("a");
          link.href = explainer.path;
          link.textContent = explainer.title + " →";
          links.append(link);
        }
        content.append(links);
      }
      const badge = document.createElement("span");
      badge.className = "badge" + (problem.explainers.length ? " available" : "");
      badge.textContent = problem.explainers.length ? "Explainer available" : "No explainer yet";
      row.append(content, badge);
      list.append(row);
    }
    section.append(heading, list);
    groups.append(section);
  }
  results.textContent = `Showing ${matches} of ${problems.length} problems`;
  empty.hidden = matches !== 0;
}

search.addEventListener("input", render);
availableOnly.addEventListener("change", render);
render();
