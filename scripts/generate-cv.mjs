// Rebuild the downloadable English CV from the same content as the portfolio.
// Uses standard PDF fonts; no external PDF service or personal data upload.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

import ts from 'typescript';

const source = readFileSync(new URL('../data/portfolio.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { profile, experience, projects, skillCategories, education } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

const normalize = value => value.normalize('NFKD').replace(/[–—]/g, '-').replace(/★/g, ' stars').replace(/·/g, '|').replace(/[^\x20-\x7E]/g, '');
const pages = [[]];
let y = 790;
const escape = value => value.replace(/([\\()])/g, '\\$1');

function line(value, size = 10, bold = false) {
  if (y < 48) {
    pages.push([]);
    y = 790;
  }
  pages[pages.length - 1].push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf 48 ${y} Td (${escape(value)}) Tj ET`);
  y -= size + 5;
}

function paragraph(value, size = 10, bold = false) {
  const limit = Math.floor(96 * (10 / size));
  let current = '';
  for (const word of normalize(value).split(/\s+/)) {
    if (current && `${current} ${word}`.length > limit) {
      line(current, size, bold);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) { line(current, size, bold); }
}

function heading(value) {
  y -= 12;
  if (y < 100) { y = 0; }
  paragraph(value, 12, true);
}

paragraph(profile.name, 20, true);
paragraph(profile.title, 12, true);
paragraph(`${profile.location} | ${profile.email} | ${profile.phone}`);
paragraph(`${profile.url} | CV 2026`);
heading('Professional Summary');
paragraph(profile.summary);
heading('Work Experience');
for (const job of experience) {
  paragraph(job.role, 11, true);
  paragraph(`${job.company} | ${job.period.en}`);
  for (const bullet of job.bullets) { paragraph(`- ${bullet.en}`); }
  y -= 8;
}
heading('Featured Projects & R&D');
for (const project of projects) {
  paragraph(project.title, 11, true);
  paragraph(`${project.attribution.en} | ${project.period.en}`);
  paragraph(project.description.en);
  paragraph(`Stack: ${project.stack.join(', ')}`);
  y -= 8;
}
heading('Technical Skills');
for (const category of skillCategories) {
  paragraph(category.title, 11, true);
  paragraph(category.skills.join(', '));
}
heading('Education & Certifications');
paragraph(education.degree.en, 11, true);
paragraph(`${education.university.en} | ${education.period} | GPA: ${education.gpa}`);
for (const item of education.achievements) { paragraph(`- ${item.en}`); }

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
];
const pageIds = [];
for (const [index, commands] of pages.entries()) {
  const pageId = objects.length + 1;
  const streamId = pageId + 1;
  pageIds.push(pageId);
  const footer = `BT /F1 9 Tf 48 28 Td (Farid Satria | CV 2026 | Page ${index + 1} of ${pages.length}) Tj ET`;
  const stream = `${commands.join('\n')}\n${footer}\n`;
  objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamId} 0 R >>`);
  objects.push(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`);
}
objects[1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`;
let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const [index, object] of objects.entries()) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
}
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.slice(1).map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
const directory = new URL('../public/cv/', import.meta.url);
mkdirSync(directory, { recursive: true });
writeFileSync(new URL('farid-satria-cv-2026.pdf', directory), pdf);
console.log(`Generated CV 2026: ${pages.length} pages from data/portfolio.ts`);
