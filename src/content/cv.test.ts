import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { buildHaltBannerStats, cv, cvSchema, disputeMetrics, heroClaims, highlights, processSteps } from "./cv";

const source = fileURLToPath(new URL("../", import.meta.url));
const testFile = /(?:^|\/)__tests__\//u;
const testExtension = /\.(?:test|spec)\.[cm]?[jt]sx?$/u;

const prohibited = {
  "email address": /[a-z\d.!#$%&'*+/=?^_{|}~-]+@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}/iu,
  "UK or international phone number": /(?<![\w#])(?:\+|00)[ \t]*[1-9](?:[ \t().-]*\d){6,14}(?![ \t().-]*\d)|(?<![\w#])(?:\(?0\)?)[1-9](?:[ \t().-]*\d){8,9}(?![ \t().-]*\d)/u,
  "UK postcode": /\b(?:GIR\s*0AA|[A-Z]{1,2}\d(?:\d|[A-Z])?\s*\d[A-Z]{2})\b/iu,
  "em dash": /\u2014/u,
};

async function sourceFiles(): Promise<string[]> {
  const files = await readdir(source, { recursive: true, withFileTypes: true });
  return files
    .filter((file) => file.isFile())
    .map((file) => join(file.parentPath, file.name))
    .filter((file) => {
      const path = relative(source, file).replaceAll("\\", "/");
      return !testFile.test(path) && !testExtension.test(path);
    });
}

describe("CV foundation", () => {
  it("matches the CV schema", () => {
    expect(cvSchema.safeParse(cv).success).toBe(true);
  });

  it("supports every hero claim in the CV summary", () => {
    for (const claim of heroClaims) expect(cv.summary).toContain(claim);
  });

  it("traces the stats, project metrics and process to CV evidence", () => {
    const sourceEntries = new Map([
      ...cv.experience.map(({ company, highlights }) => [company, highlights.join(" ")] as const),
      ...cv.projects.map(({ name, highlights }) => [name, highlights.join(" ")] as const),
    ]);
    for (const { source, value } of highlights) {
      expect(sourceEntries.get(source), source).toContain(value);
    }
    for (const { label, evidence } of disputeMetrics.items) {
      expect(sourceEntries.get(disputeMetrics.source), label).toContain(evidence);
    }
    for (const step of processSteps) {
      for (const { source, words } of step.evidence) expect(sourceEntries.get(source), step.title).toContain(words);
    }
  });

  it("ties the dispute pipeline to its project bullets", () => {
    const project = cv.projects.find(({ name }) => name === disputeMetrics.source);
    expect(project?.pipeline).toHaveLength(6);
    expect(project?.highlights.join(" ")).toContain("Stripe");
    for (const { label, evidence } of project?.pipeline ?? []) {
      expect(project?.highlights.join(" "), label).toContain(evidence);
    }
  });

  it("supports the project taglines and key tools", () => {
    for (const { name, tagline, keyTools, stack, highlights: bullets } of cv.projects) {
      const evidence = new Set(bullets.join(" ").toLowerCase().match(/[a-z]+/g));
      for (const word of tagline.toLowerCase().split(" ").filter((word) => word !== "from")) {
        expect(evidence.has(word), name + " tagline word " + word).toBe(true);
      }
      for (const tool of keyTools) {
        // The short card label may omit a model/version qualifier in parentheses.
        expect(stack.some((item) => item === tool || item.startsWith(tool + " (")), name + " tool " + tool).toBe(true);
      }
    }
  });

  it("supports each statistic in the Build Halt banner", () => {
    const [dates, users, retrieval] = buildHaltBannerStats;
    const experience = cv.experience.find(({ company }) => company === dates.label);
    expect(experience).toBeDefined();
    const [startMonth, endMonth, year] = dates.value.match(/\w+/g) ?? [];
    expect(experience?.dates).toBe([startMonth, year, "–", endMonth, year].join(" "));
    expect(experience?.highlights[0]).toContain(users.value + " staff");
    expect(experience?.highlights[0]).toContain("used daily in production");
    for (const word of retrieval.value.split(" ")) {
      expect(experience?.highlights.join(" ").toLowerCase()).toContain(word.toLowerCase());
    }
    const engineering = cv.skills["AI Engineering"].join(" ").toLowerCase();
    for (const word of ["dense", "BM25", "search"]) {
      expect(retrieval.label.toLowerCase()).toContain(word.toLowerCase());
      expect(engineering).toContain(word.toLowerCase());
    }
  });

  it("keeps phone numbers, email addresses, UK postcodes and em dashes out of site source", async () => {
    const files = await sourceFiles();
    expect(files.length).toBeGreaterThan(0);
    const findings = await Promise.all(files.map(async (file) => {
      const contents = await readFile(file, "utf8");
      return Object.entries(prohibited)
        .filter(([label, pattern]) => {
          // Compact postcode shapes can coincide with CSS hex colour literals.
          const text = label === "UK postcode" && file.endsWith(".css")
            ? contents.replace(/(?<=[:\s,])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})\b/gi, "")
            : contents;
          return pattern.test(text);
        })
        .map(([label]) => relative(source, file) + " contains " + label);
    }));

    expect(findings.flat()).toEqual([]);
  });
});
