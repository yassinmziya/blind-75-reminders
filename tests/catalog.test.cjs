const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const catalog = require("../assets/catalog.js");

class Element {
  constructor() {
    this.children = [];
    this.listeners = {};
    this.textContent = "";
    this.value = "";
    this.checked = false;
    this.disabled = false;
    this.hidden = false;
  }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  setAttribute(name, value) { this[name] = value; }
  addEventListener(name, listener) { this.listeners[name] = listener; }
}

function documentFor(ids) {
  const elements = Object.fromEntries(ids.map(id => [id, new Element()]));
  return {
    elements,
    document: {
      getElementById: id => elements[id],
      createElement: () => new Element(),
      createTextNode: text => ({ textContent: text }),
    },
  };
}

test("catalog contains 75 distinct problems with valid local explainer links", () => {
  const problems = catalog.flatMap(group => group.problems);
  assert.equal(catalog.length, 18);
  assert.equal(problems.length, 75);
  assert.equal(new Set(problems.map(problem => problem.slug)).size, 75);
  assert.equal(new Set(catalog.map(group => group.topic)).size, 18);
  for (const problem of problems) {
    for (const explainer of problem.explainers) {
      assert.match(explainer.path, /^explainers\/[a-z0-9-]+\.html$/);
      assert.ok(explainer.title);
      assert.ok(fs.existsSync(path.join(root, explainer.path)), explainer.path);
    }
  }
  assert.ok(problems.find(problem => problem.slug === "top-k-frequent-elements").explainers.length);
});

test("search and availability filter work together", () => {
  const { elements, document } = documentFor(["search", "available-only", "groups", "results", "empty", "coverage-number"]);
  const script = fs.readFileSync(path.join(root, "assets/index.js"), "utf8");
  vm.runInNewContext(script, { document, catalog });
  assert.equal(elements.results.textContent, "Showing 75 of 75 problems");
  assert.equal(elements.groups.children.length, 18);
  elements.search.value = "bucket sort";
  elements.search.listeners.input();
  assert.equal(elements.results.textContent, "Showing 1 of 75 problems");
  assert.equal(elements.groups.children[0].children[1].children[0].children[0].children[0].textContent, "Top K Frequent Elements");
  elements["available-only"].checked = true;
  elements["available-only"].listeners.change();
  assert.equal(elements.results.textContent, "Showing 1 of 75 problems");
  elements.search.value = "valid palindrome";
  elements.search.listeners.input();
  assert.equal(elements.results.textContent, "Showing 0 of 75 problems");
  assert.equal(elements.empty.hidden, false);
  elements["available-only"].checked = false;
  elements["available-only"].listeners.change();
  assert.equal(elements.results.textContent, "Showing 1 of 75 problems");
  assert.equal(elements.empty.hidden, true);
  elements.search.value = "two pointers";
  elements.search.listeners.input();
  assert.equal(elements.results.textContent, "Showing 3 of 75 problems");
});

test("bucket walkthrough scans from high to low, stops at k, and resets", () => {
  const html = fs.readFileSync(path.join(root, "explainers/bucket-sort.html"), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const { elements, document } = documentFor(["buckets", "status", "next", "reset"]);
  vm.runInNewContext(script, { document });
  assert.equal(elements.buckets.children.length, 6);
  for (const frequency of [6, 5, 4, 3, 2]) {
    elements.next.listeners.click();
    assert.match(elements.buckets.children[frequency - 1].children[1].className, /active/);
  }
  assert.equal(elements.status.children[0].textContent, "Top 2 found:");
  assert.deepEqual(elements.status.children[1].children.map(chip => chip.textContent), [1, 2]);
  assert.equal(elements.next.disabled, true);
  elements.reset.listeners.click();
  assert.equal(elements.next.disabled, false);
  assert.equal(elements.next.textContent, "Start scan");
  assert.equal(elements.status.children[0].textContent, "Start at frequency 6. Stop when you have 2 values.");
});

test("BST reminder shows inherited bounds and the ancestor violation", () => {
  const html = fs.readFileSync(path.join(root, "explainers/validate-bst.html"), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const { elements, document } = documentFor([
    "node-10", "node-5", "node-15", "node-2", "node-12", "detail-label", "detail-bound", "detail-text",
  ]);
  vm.runInNewContext(script, { document });
  elements["node-5"].listeners.click();
  assert.equal(elements["detail-bound"].textContent, "−∞ < 5 < 10");
  assert.equal(elements["node-5"]["aria-pressed"], "true");
  assert.equal(elements["node-12"]["aria-pressed"], "false");
  elements["node-12"].listeners.click();
  assert.equal(elements["detail-bound"].textContent, "5 < 12 < 10");
  assert.equal(elements["detail-text"].children[0].textContent, "Invalid. ");
  assert.match(elements["detail-text"].children[1].textContent, /10's left subtree/);
});

test("level-order walkthrough snapshots each queue and resets", () => {
  const html = fs.readFileSync(path.join(root, "explainers/level-order.html"), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const { elements, document } = documentFor([
    "queue", "snapshot", "result", "status", "next", "reset",
    "node-3", "node-9", "node-20", "node-15", "node-7",
  ]);
  vm.runInNewContext(script, { document });
  assert.match(elements.snapshot.textContent, /levelSize = 1/);
  elements.next.listeners.click();
  assert.equal(elements.result.textContent, "[[3]]");
  assert.deepEqual(elements.queue.children.map(chip => chip.textContent), [9, 20]);
  assert.equal(elements.queue["aria-label"], "Queue, front to back: 9, 20");
  assert.match(elements.snapshot.textContent, /levelSize = 2/);
  elements.next.listeners.click();
  assert.equal(elements.result.textContent, "[[3],[9,20]]");
  assert.deepEqual(elements.queue.children.map(chip => chip.textContent), [15, 7]);
  elements.next.listeners.click();
  assert.equal(elements.result.textContent, "[[3],[9,20],[15,7]]");
  assert.equal(elements.next.disabled, true);
  elements.reset.listeners.click();
  assert.equal(elements.result.textContent, "[]");
  assert.equal(elements.next.disabled, false);
  assert.deepEqual(elements.queue.children.map(chip => chip.textContent), [3]);
});
