import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { cv, cvSchema, dailySlackUsers, heroKeywords } from "./cv";

const source = fileURLToPath(new URL("../", import.meta.url));
const testFile = /(?:^|\/)__tests__\//u;
const testExtension = /\.(?:test|spec)\.[cm]?[jt]sx?$/u;

const prohibited = {
  "email address": /[a-z\d.!#$%&'*+/=?^_{|}~-]+@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}/iu,
  "UK or international phone number": /(?<![\w#])(?:\+|00)[ \t]*[1-9](?:[ \t().-]*\d){6,14}(?![ \t().-]*\d)|(?<![\w#])(?:\(?0\)?)[1-9](?:[ \t().-]*\d){8,9}(?![ \t().-]*\d)/u,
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

  it("sources hero keywords and the Slack usage count from the CV", () => {
    const source = cv.summary.replace(/\bautomations\b/g, "automation");
    for (const keyword of heroKeywords) expect(source).toContain(keyword);
    expect(dailySlackUsers).toMatch(/^\d+\+$/);
    expect(cv.experience[0].highlights[0]).toContain(dailySlackUsers + " staff");
  });

  it("keeps phone numbers, email addresses and em dashes out of site source", async () => {
    const files = await sourceFiles();
    expect(files.length).toBeGreaterThan(0);
    const findings = await Promise.all(files.map(async (file) => {
      const contents = await readFile(file, "utf8");
      return Object.entries(prohibited)
        .filter(([, pattern]) => pattern.test(contents))
        .map(([label]) => relative(source, file) + " contains " + label);
    }));

    expect(findings.flat()).toEqual([]);
  });
});
