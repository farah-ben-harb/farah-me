import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const data = await readFile(path.join(root, "lib", "portfolio-data.ts"), "utf8");
const media = await readFile(path.join(root, "lib", "project-media.ts"), "utf8");

const repositoryNames = [
  ...data.matchAll(/repository: `\$\{github\}\/([^`]+)`/g),
].map((match) => match[1]);

const localFiles = [
  "public/architecture/devorecruiter.png",
  ...[...media.matchAll(/src: "(\/project-media\/[^"]+)"/g)].map(match => `public${match[1]}`),
  ...[...media.matchAll(/capture\("([^"]+)"/g)].map(match => `public/project-media/${match[1]}.webp`),
  ...["cloud-engineering", "infrastructure-devops", "mlops"].flatMap((track) =>
    ["en", "fr"].flatMap((language) => [
      `public/resumes/farah-ben-harb-${track}-${language}.pdf`,
      `public/resume-previews/farah-ben-harb-${track}-${language}.webp`,
    ]),
  ),
];

const remoteUrls = [
  ...repositoryNames.map((name) => `https://github.com/farah-ben-harb/${name}`),
];

const localResults = await Promise.all(
  localFiles.map(async (file) => {
    await access(path.join(root, file));
    return `OK local  ${file}`;
  }),
);

const remoteResults = await Promise.all(
  remoteUrls.map(async (url) => {
    const response = await fetch(url, {
      headers: { "User-Agent": "farah-me-link-checker/1.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}: ${url}`);
    }
    return `OK ${response.status}  ${url}`;
  }),
);

console.log([...localResults, ...remoteResults].join("\n"));
console.log(
  `\nValidated ${localResults.length} local resources and ${remoteResults.length} public URLs. LinkedIn is excluded because it blocks automated checks.`,
);
