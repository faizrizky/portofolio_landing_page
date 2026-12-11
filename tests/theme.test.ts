import { test } from "node:test";
import assert from "node:assert/strict";
import { projectColor, safeExternalUrl, splitLines } from "../lib/theme.ts";

test("only http(s) links from the CMS reach an href", () => {
  assert.equal(safeExternalUrl("javascript:alert(1)"), null);
  assert.equal(safeExternalUrl("data:text/html,<script>alert(1)</script>"), null);
  assert.equal(safeExternalUrl("/relative/path"), null);
  assert.equal(safeExternalUrl(""), null);
  assert.equal(safeExternalUrl(null), null);
  assert.equal(safeExternalUrl("https://vmeet.falahtech.com/"), "https://vmeet.falahtech.com/");
});

test("project hero uses its own colour, else the category colour, with readable text", () => {
  assert.deepEqual(projectColor({ category: "web", accentColor: "#DCEEFC" }), { background: "#DCEEFC", isDark: false });
  assert.deepEqual(projectColor({ category: "web", accentColor: "#1F2B47" }), { background: "#1F2B47", isDark: true });
  assert.equal(projectColor({ category: "tool", accentColor: "not-a-colour" }).background, "#F9DC54");
  assert.equal(projectColor({ category: "unknown" }).background, "#C7BEF8");
});

test("screenshots split by line only, so URLs with commas stay whole", () => {
  assert.deepEqual(splitLines("/a.webp\n https://x.dev/img?w=1,2 \n\n"), ["/a.webp", "https://x.dev/img?w=1,2"]);
});
