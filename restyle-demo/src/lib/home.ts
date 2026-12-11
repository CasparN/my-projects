import { marked, type Tokens } from "marked";

const pictures: Record<string, { name: string; alt: string } | undefined> = {
  "projects/stratusdash/stratusdash": {
    name: "stratusdash-at-home",
    alt: "StratusDash in een lijst van merantihout op een kast naast een blauwe vaas",
  },
  "projects/coulombcounter/alflex-coulomb-counter": {
    name: "counter",
    alt: "De printplaat van de Coulomb Counter",
  },
  "projects/aura-robot/aura-mapping-robot": {
    name: "aura",
    alt: "AURA in een magazijn",
  },
  "projects/autonomous-drone/autonomous-vineyard-drone": {
    name: "drone",
    alt: "De autonome drone voor de wijngaard",
  },
};

export function readHomepage(markdown: string) {
  const tokens = marked.lexer(markdown);
  const title = tokens.find(
    (t): t is Tokens.Heading => t.type === "heading" && t.depth === 1,
  );
  const intro = tokens.find(
    (t): t is Tokens.Paragraph =>
      t.type === "paragraph" && !t.raw.startsWith("!"),
  );
  const list = tokens.find((t): t is Tokens.List => t.type === "list");
  const projects = (list?.items ?? []).flatMap((item) => {
    // Field desk may put the bold formatting inside or outside the link.
    const body = item.tokens[0];
    const first = body && "tokens" in body ? body.tokens?.[0] : undefined;
    const link = first?.type === "strong" ? first.tokens?.[0] : first;
    if (!first || link?.type !== "link") {
      console.warn("Skipping a homepage project without a Markdown link.");
      return [];
    }
    const title = link.text.replace(/^\*\*(.+)\*\*$/, "$1");
    const path = link.href.replace(/^\.\//, "").replace(/(?:\.md|\/)$/, "");
    const description = item.text
      .slice(first.raw.length)
      .replace(/^\s*[-–—]?\s*/, "");
    return [{ title, path, description, picture: pictures[path] }];
  });

  return {
    name: title?.text || "Caspar Niekus",
    tagline: intro?.text,
    projects,
  };
}
