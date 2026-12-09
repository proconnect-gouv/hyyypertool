//

import { SortHeader } from "#src/ui/moderations/Filter";
import { describe, expect, test } from "bun:test";
import { InIsland, ISLAND_SRC, island } from "./index";

//

describe("island", () => {
  test("server markup points the browser at the built client module", async () => {
    const html = await (
      <SortHeader name="status" aria-sort="ascending">
        Statut
      </SortHeader>
    ).toString();

    expect(html).toContain(
      'data-src="/src/ui/moderations/Filter/sort-header.client.js"',
    );
    expect(html).toContain('data-export="SortHeader"');
    expect(html).toContain(
      'data-props="{&quot;name&quot;:&quot;status&quot;,&quot;aria-sort&quot;:&quot;ascending&quot;,&quot;children&quot;:&quot;Statut&quot;}"',
    );
    expect(html).toContain('<button type="button" aria-sort="ascending"');
  });

  test("an island inside an island renders bare", async () => {
    const html = await (
      <InIsland.Provider value={true}>
        <SortHeader name="status">Statut</SortHeader>
      </InIsland.Provider>
    ).toString();

    expect(html).not.toContain("<x-island");
    expect(html).toContain("Statut");
  });

  test("a module outside *.client.tsx is refused", () => {
    const Server_only = island(import.meta.url, function Server_only() {
      return <p />;
    });

    expect(() => (<Server_only />).toString()).toThrow(
      /is not a \*\.client\.tsx/,
    );
  });

  test.each([
    ["/src/ui/moderations/Filter/sort-header.client.js", true],
    ["https://evil.example/x.client.js", false],
    ["//evil.example/src/x.client.js", false],
    ["/src/ui/x.js", false],
    ["/src/ui/x.client.js?y", false],
  ])("boot imports %s: %p", (src, allowed) => {
    expect(ISLAND_SRC.test(src)).toBe(allowed);
  });
});
