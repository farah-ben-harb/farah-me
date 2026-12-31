import assert from "node:assert/strict";

const base = process.env.SITE_URL ?? "http://127.0.0.1:3100";
const assets = new Set();
const pages = new Set();
const linkedInVideos = new Set();
const videoGroups = [
  ["footballmatch-ai-platform-mlops"],
  ["devsecops-incident-platform", "gitops-delivery-platform"],
  ["openstack-heat-infrastructure", "k8s-cluster-automation"],
  ["alif-app", "Alif.tn-App-k8s", "kubernetes-anomaly-detection-openstack"],
  ["flask-azure-devops-pipeline"],
];
const videoByProject = new Map();
const localVideos = {
  "devsecops-incident-platform": "incidents.mp4",
  "crm-intelligence-mlops": "mini-crm.mp4",
  devorecruiter: "devorecruiter.mp4",
};
const captures = new Set();
const normalizeTool = (tool) => ({
  "angular 18": "angular", kubeflow: "kubeflow pipelines", routage: "routing",
  "régression logistique": "logistic regression",
}[tool.toLowerCase()] ?? tool.toLowerCase());
const genericDescriptions = new Set(['web modules', 'ai/prediction', 'machine learning', 'n-tier architecture', 'private cloud']);
function toolTags(html) {
  return [...html.matchAll(/<ul class="stack"[^>]*>([\s\S]*?)<\/ul>/g)]
    .flatMap(match => [...match[1].matchAll(/<span>([^<]+)<\/span>/g)].map(tag => normalizeTool(tag[1])));
}
async function get(route) {
  const response = await fetch(new URL(route, base), { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, `${route}: HTTP ${response.status}`);
  return response.text();
}
for (const locale of ["fr", "en"]) {
  const home = await get(locale === "fr" ? "/" : "/en");
  const prefix = locale === "fr" ? "" : "/en";
  const profile = await get(`${prefix}/profile`);
  const catalog = await get(`${prefix}/projects`);
  const selected = [...home.split('id="projects"')[1].split('</section>')[0].matchAll(/href="((?:\/en)?\/projects\/[^"#?]+)"/g)].map(match => match[1]);
  assert.ok(home.includes('class="home-intro"') && home.includes('Cloud · DevSecOps · MLOps'), `${locale}: introduction before featured projects`);
  assert.ok(home.includes('<h1>Farah <span>Ben Harb</span></h1>'), `${locale}: personal headline`);
  for (const html of [home, catalog]) {
    assert.doesNotMatch(html, /Tester l’API|Try the API|azurecontainerapps\.io\/docs/, `${locale}: no API demo link`);
  }
  assert.ok(home.includes('class="section home-collection" id="projects"'), `${locale}: home project section`);
  for (const id of ["projects", "skills", "education", "certifications", "contact"]) {
    assert.ok(home.includes(`href="#${id}"`) && home.includes(`id="${id}"`), `${locale}: homepage section ${id}`);
  }
  assert.ok(catalog.includes(`href="${prefix}/profile"`) && profile.includes(`href="${prefix}/projects"`), `${locale}: cross-page navigation`);
  for (const [page, html] of [["projects", catalog], ["profile", profile]]) {
    assert.ok(html.includes(`href="/${page}"`) && html.includes(`href="/en/${page}"`), `${locale}: ${page} language switch preserves the page`);
  }
  const skills = profile.split('id="skills"')[1]?.split('</section>')[0] ?? '';
  const skillTags = toolTags(skills);
  const skillSet = new Set(skillTags);
  for (const name of ["bash", "pytorch", "pip-audit", "pvc", ...(locale === "fr" ? ["adressage ip", "api rest", "gestion des secrets"] : ["ip addressing", "rest api", "secrets management"])]) {
    assert.ok(skillSet.has(name), `${locale}: CV skill ${name}`);
  }
  const credentials = profile.split('id="certifications"')[1]?.split('</section>')[0] ?? "";
  assert.equal([...credentials.matchAll(/<li>/g)].length, 10, `${locale}: ten credentials`);
  assert.equal([...credentials.matchAll(/href="https:\/\/www\.credly\.com\/go\//g)].length, 2, `${locale}: two public badges`);
  assert.equal([...skills.matchAll(/class="skills-card"/g)].length, 9, `${locale}: nine skill domains`);
  assert.equal(skillSet.size, skillTags.length, `${locale}: unique skill labels`);
  assert.ok(skillSet.size >= 90, `${locale}: expanded skills inventory`);
  const skillChips = [...skills.matchAll(/<ul class="stack"[^>]*>([\s\S]*?)<\/ul>/g)]
    .flatMap(match => [...match[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map(chip => chip[1]));
  assert.equal(skillChips.length, skillTags.length, `${locale}: every skill has a chip`);
  assert.ok(skillChips.every(chip => /class="tool-(?:logo|symbol)"/.test(chip)), `${locale}: every skill has a specific logo or pictogram`);
  for (const match of profile.matchAll(/src="(\/tool-icons\/[^" ]+\.svg)"/g)) assets.add(match[1]);
  const internships = profile.split('id="experience"')[1]?.split('</section>')[0] ?? '';
  for (const tool of toolTags(internships)) assert.ok(skillSet.has(tool), `${locale}: internship tool ${tool} is covered`);
  for (const tool of ['langchain', 'chromadb', 'groq', 'huggingface', 'sqlalchemy', 'docker compose', 'kubeadm', 'react', 'next.js', 'gitleaks', 'dynatrace']) {
    assert.ok(skillSet.has(tool), `${locale}: documented tool ${tool} is included`);
  }
  console.log(`OK ${locale}: ${skillSet.size} unique skills across nine domains`);
  const education = profile.split('id="education"')[1]?.split('</section>')[0] ?? "";
  assert.ok(education.includes('<ol class="education-list">'), `${locale}: ordered education timeline`);
  const periods = [...education.matchAll(/class="education-period">([^<]+)<\/p>/g)].map(match => match[1]);
  assert.deepEqual(periods, ["2026–2027", "2024–2027", "2022–2024", "2021–2022"], `${locale}: education dates`);
  assert.ok(education.includes("Lycée Rue El Attarine"), `${locale}: high school name`);
  assert.ok(education.includes("ESIGELEC · Rouen, France"), `${locale}: exchange school`);
  assert.ok(internships.includes(locale === "fr" ? "Juin – août 2026" : "Jun – Aug 2026"), `${locale}: Devoteam dates`);
  const certificateLinks = [...credentials.matchAll(/href="https:\/\/www\.linkedin\.com\/search\/results\/content\/\?keywords=([^"]+)"/g)];
  assert.equal(new Set(certificateLinks.map(match => match[1])).size, 10, `${locale}: targeted LinkedIn searches`);
  assert.ok(credentials.includes('href="https://www.linkedin.com/in/farah-ben-harb-b26845313/details/certifications/"'), `${locale}: LinkedIn credentials`);
  const expectedEducation = locale === "fr"
    ? ["Cycle d’ingénieur en informatique", "Spécialisation Architecture IT et Cloud Computing.", "Semestre d’échange en dernière année", "Spécialisation Réseaux et Télécommunications."]
    : ["Engineering degree in Computer Science", "Specialization in IT Architecture and Cloud Computing.", "Final-year exchange semester", "Specialization in Networks and Telecommunications."];
  for (const text of expectedEducation) assert.ok(education.includes(text), `${locale}: education includes ${text}`);
  const header = home.split('class="site-header"')[1]?.split('</header>')[0] ?? "";
  assert.ok(header.includes('aria-hidden="true">&gt;_</span>') && !header.includes('</span>Farah Ben Harb'), `${locale}: terminal wordmark`);
  const contact = home.split('id="contact"')[1]?.split('</section>')[0] ?? "";
  assert.ok(contact.includes('aria-label="Contact"'), `${locale}: named contact section`);
  for (const href of ['mailto:benharbfarah85@gmail.com', 'tel:+33775691867', 'https://www.linkedin.com/in/farah-ben-harb-b26845313/', 'https://github.com/farah-ben-harb']) {
    assert.equal([...contact.matchAll(new RegExp(`href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'))].length, 1, `${locale}: one contact link for ${href}`);
  }
  assert.ok(contact.includes('benharbfarah85@gmail.com'), `${locale}: readable email`);
  assert.ok(!contact.includes('<form'), `${locale}: no nonfunctional contact form`);
  assert.ok(header.includes('href="#contact"'), `${locale}: contact shortcut`);
  const resume = `/resumes/farah-ben-harb-cloud-engineering-${locale}.pdf`;
  const resumeLink = header.match(/<a\b[^>]*class="resume-link"[^>]*>/)?.[0] ?? "";
  for (const attribute of [`href="${resume}"`, `hrefLang="${locale}"`, 'target="_blank"', 'rel="noopener noreferrer"', 'aria-label=']) {
    assert.ok(resumeLink.includes(attribute), `${locale}: header CV link has ${attribute}`);
  }
  assert.ok(!/\sdownload(?:[\s=>])/.test(resumeLink), `${locale}: CV opens rather than forcing a download`);
  assert.equal([...home.matchAll(/href="[^"]+\.pdf"/g)].length, 1, `${locale}: one direct CV link`);
  assert.ok(!home.includes('<section class="section" id="resumes">'), `${locale}: no separate CV section`);
  const pdf = await fetch(new URL(resume, base), { signal: AbortSignal.timeout(20000) });
  assert.equal(pdf.status, 200, `${locale}: CV is available`);
  assert.match(pdf.headers.get('content-type') ?? '', /application\/pdf/, `${locale}: CV MIME type`);
  assert.ok(!(pdf.headers.get('content-disposition') ?? '').includes('attachment'), `${locale}: PDF can open inline`);
  assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0, 5).toString(), '%PDF-', `${locale}: valid PDF header`);
  assert.ok(home.includes('href="tel:+33775691867"'), `${locale}: click-to-call link`);
  assert.ok(home.includes('+33 7 75 69 18 67'), `${locale}: readable phone number`);
  assert.ok(home.includes(`aria-label="${locale === "fr" ? "Appeler Farah au" : "Call Farah at"} +33 7 75 69 18 67"`), `${locale}: accessible phone label`);
  const collection = catalog.split('class="project-collection"')[1]?.split('</main>')[0] ?? '';
  const categorySlugs = {
    'featured-projects': ['footballmatch-ai-platform-mlops', 'devorecruiter', 'crm-intelligence-mlops', 'kubernetes-anomaly-detection-openstack'],
    'delivery-projects': ['k8s-cluster-automation', 'devsecops-incident-platform', 'gitops-delivery-platform', 'flask-azure-devops-pipeline'],
    'application-projects': ['alif-app', 'CampusIdeas-SPA', 'wefarm-smart-agriculture-platform'],
    'other-projects': ['Application-Airport-Management', 'SmartFarm-Desktop-Application', 'QuantumEscape-Game-2D-SDL', 'CryptoCurrency-Project'],
  };
  assert.equal([...collection.matchAll(/<li class="collection-card(?: collection-card-highlight)?"/g)].length, 15, `${locale}: fifteen grouped projects`);
  assert.equal([...collection.matchAll(/class="companion-link"/g)].length, 3, `${locale}: three companion repositories`);
  assert.deepEqual([...collection.matchAll(/<section class="collection-section" id="([^"]+)"/g)].map(m => m[1]), Object.keys(categorySlugs), `${locale}: four ordered groups`);
  for (const [id, slugs] of Object.entries(categorySlugs)) {
    const category = collection.split(`id="${id}"`)[1]?.split('</section>')[0] ?? '';
    assert.ok(collection.includes(`href="#${id}"`), `${locale}: navigation to ${id}`);
    assert.deepEqual([...category.matchAll(/<li class="collection-card(?: collection-card-highlight)?" id="([^"]+)"/g)].map(m => m[1]), slugs, `${locale}: projects in ${id}`);
  }
  for (const [primary, companion] of [["k8s-cluster-automation", "openstack-heat-infrastructure"], ["devorecruiter", "devorecruiter-gitops"], ["alif-app", "Alif.tn-App-k8s"]]) {
    const item = collection.split(`id="${primary}"`)[1]?.split('<li class="collection-card')[0] ?? '';
    assert.ok(item.includes(`class="companion-link" id="${companion}"`), `${locale}: ${companion} grouped with ${primary}`);
  }
  const cardIds = [...collection.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(cardIds).size, cardIds.length, `${locale}: no duplicate project anchors`);
  const links = [...new Set([...collection.matchAll(/href="((?:\/en)?\/projects\/[^"#?]+)"/g)].map(m => m[1]))];
  assert.equal(links.length, 18, `${locale}: all 18 project pages must be discoverable`);
  assert.deepEqual(selected.sort(), links.sort(), `${locale}: all 18 projects are available on the home page`);
  for (const route of links) {
    assert.equal(route.startsWith("/en/"), locale === "en", `Wrong locale: ${route}`);
    const html = await get(route);
    for (const tool of toolTags(html)) {
      if (!genericDescriptions.has(tool)) assert.ok(skillSet.has(tool), `${route}: ${tool} missing from skills`);
    }
    pages.add(route);
    assert.match(html, new RegExp(`<html[^>]+lang="${locale}"`));
    assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, route);
    assert.ok(html.includes('class="project-lead"') && html.includes('id="stack-title"'), `${route}: summary and stack`);
    assert.doesNotMatch(html, /Tester l’API|Try the API|azurecontainerapps\.io\/docs|poster="/, `${route}: no API demo or video poster`);
    assert.ok(html.includes('class="architecture-flow"') && toolTags(html).length > 0, `${route}: architecture and stack`);
    const main = html.split('<main id="project-content">')[1].split("</main>")[0];
    assert.deepEqual([...main.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]),
      ["goals-title", "stack-title", "architecture-title"], `${route}: goals, stack and architecture headings`);
    const goals = main.split('aria-labelledby="goals-title"')[1].split("</ul>")[0];
    assert.equal([...goals.matchAll(/<li>/g)].length, 3, `${route}: three project goals`);
    const architecture = main.split('id="architecture"')[1].split("</section>")[0];
    assert.doesNotMatch(architecture, /<p>|<img[^>]*src="\/architecture\/|architecture-detail/, `${route}: diagram only`);
    assert.doesNotMatch(main, /<aside|<details|project-next|resource-card|project-sidebar|project-body/, `${route}: no extra panels`);
    assert.ok(html.includes(`rel="canonical" href="https://farah-me.vercel.app${route}"`), `${route}: canonical`);
    assert.ok(html.includes(`property="og:url" content="https://farah-me.vercel.app${route}"`), `${route}: Open Graph URL`);
    assert.ok(html.includes('property="og:image" content="https://farah-me.vercel.app/opengraph-image"'), `${route}: Open Graph image`);
    const slug = route.split("/").at(-1);
    const video = html.match(/class="action action-primary linkedin-video" href="(https:\/\/www\.linkedin\.com\/feed\/update\/urn:li:activity:\d+\/)"/)?.[1];
    assert.equal(Boolean(video), videoGroups.flat().includes(slug), `${route}: LinkedIn video availability`);
    if (video) {
      linkedInVideos.add(video);
      assert.equal(video, videoByProject.get(slug) ?? video, `${route}: same post in both languages`);
      videoByProject.set(slug, video);
      assert.ok(html.includes(`href="${video}" target="_blank" rel="noopener noreferrer"`), `${route}: safe external link`);
    }
    const localVideo = localVideos[slug];
    assert.equal(main.includes("<video"), Boolean(localVideo), `${route}: inline video availability`);
    if (localVideo) assert.ok(main.includes(`src="/project-media/${localVideo}"`), `${route}: correct video`);
    const previews = [...main.matchAll(/src="(\/project-media\/[^"]+\.webp)"/g)];
    assert.equal(Boolean(previews.length), !video && !localVideo, `${route}: project previews only when there is no video`);
    for (const match of previews) captures.add(match[1]);
    assert.ok(html.includes(`href="${prefix}/projects"`), `${route}: return to catalog`);
    assert.deepEqual([...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map(match => match[1]),
      [video, `https://github.com/farah-ben-harb/${slug}`].filter(Boolean), `${route}: video and code actions`);
    assert.ok(html.includes(`href="/projects/${slug}"`) && html.includes(`href="/en/projects/${slug}"`), `${route}: FR/EN switch`);
    for (const match of html.matchAll(/src="(\/tool-icons\/[^" ]+\.svg)"/g)) assets.add(match[1]);
    console.log(`OK ${locale} ${route}`);
  }
}
assert.equal(linkedInVideos.size, 5, "Five distinct LinkedIn videos");
for (const asset of assets) await get(asset);
for (const group of videoGroups) {
  assert.equal(new Set(group.map(slug => videoByProject.get(slug))).size, 1, `${group}: shared video`);
}
for (const file of [...captures, ...Object.values(localVideos).map(name => `/project-media/${name}`)]) {
  const response = await fetch(new URL(file, base));
  assert.equal(response.status, 200, file);
  assert.match(response.headers.get("content-type") ?? "", file.endsWith(".mp4") ? /^video\/mp4/ : /^image\/webp/);
  assert.ok((await response.arrayBuffer()).byteLength > 0, file);
}
const sitemap = await get("/sitemap.xml");
for (const route of pages) assert.ok(sitemap.includes(`https://farah-me.vercel.app${route}</loc>`), `Missing sitemap: ${route}`);
for (const route of ["/projects", "/profile", "/en/projects", "/en/profile"]) assert.ok(sitemap.includes(`https://farah-me.vercel.app${route}</loc>`), `Missing sitemap: ${route}`);
for (const route of ["/projects/not-a-project", "/en/projects/not-a-project"]) {
  assert.equal((await fetch(new URL(route, base))).status, 404, `${route}: should be 404`);
}
console.log(`Validated ${pages.size} bilingual pages, ${assets.size} local logos, ${linkedInVideos.size} LinkedIn videos, ${Object.keys(localVideos).length} local videos, ${captures.size} project previews, sitemap, locale switches and unknown-project 404s.`);
