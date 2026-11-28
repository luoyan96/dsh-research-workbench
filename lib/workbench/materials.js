import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { openOfficeZip } from './office-import.js';

export const REFERENCE_COUNT = 10;
export const REFERENCE_FILE_BYTES = 25 * 1024 * 1024;
export const REFERENCE_TOTAL_BYTES = 80 * 1024 * 1024;
export const REFERENCE_TEXT_BYTES = 256 * 1024;
const SOURCES = new Set(['team', 'personal', 'literature', 'paper', 'local', 'team-note', 'personal-note']);
const AVAILABILITY = new Set(['file', 'text', 'metadata']);
const EXTENSIONS = new Set(['.pdf', '.docx', '.dotx', '.pptx', '.potx', '.xlsx', '.txt', '.md', '.csv', '.tsv', '.json', '.tex', '.bib', '.png', '.jpg', '.jpeg', '.webp', '.gif']);
const OFFICE_MAIN = new Map([
  ['.docx', 'word/document.xml'], ['.dotx', 'word/document.xml'],
  ['.pptx', 'ppt/presentation.xml'], ['.potx', 'ppt/presentation.xml'],
  ['.xlsx', 'xl/workbook.xml'],
]);
const ID = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

function fail(status, code, message) { throw Object.assign(new Error(message), { status, code }); }
function optionalLabel(value, max) {
  return typeof value === 'string' ? value.replace(/[\x00-\x1f\x7f]/g, ' ').trim().slice(0, max) : '';
}

export function isMaterialName(name) {
  return typeof name === 'string' && name.length > 0 && name.length <= 160 &&
    !/[<>:"/\\|?*\x00-\x1f\x7f]/.test(name) && !/[. ]$/.test(name) && !name.startsWith('.') &&
    !/^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\s*\.|$)/i.test(name);
}

export async function parseMaterialsForm(req, maxBytes = REFERENCE_TOTAL_BYTES + 3 * 1024 * 1024) {
  const type = req.headers['content-type'];
  if (typeof type !== 'string' || !type.startsWith('multipart/form-data;')) fail(400, 'BAD_MATERIAL_FORM', '资料请求格式无效');
  const chunks = [];
  let total = 0;
  if (Number(req.headers['content-length']) > maxBytes) fail(413, 'MATERIALS_TOO_LARGE', '所选资料的总大小超过限制');
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) fail(413, 'MATERIALS_TOO_LARGE', '所选资料的总大小超过限制');
    chunks.push(chunk);
  }
  try {
    return await new Response(Buffer.concat(chunks), { headers: { 'content-type': type } }).formData();
  } catch {
    fail(400, 'BAD_MATERIAL_FORM', '资料请求格式无效');
  }
}

export function readReferenceParts(form) {
  const entries = form.getAll('references');
  const descriptions = form.getAll('referenceInfo');
  const textParts = form.getAll('referenceText');
  if (entries.length > REFERENCE_COUNT) fail(400, 'TOO_MANY_REFERENCES', '每次最多添加 10 份参考资料');
  if (entries.length !== descriptions.length || entries.length !== textParts.length) fail(400, 'BAD_REFERENCE', '参考资料记录不完整');
  let total = 0;
  return entries.map((file, index) => {
    let info;
    try { info = JSON.parse(descriptions[index]); } catch { fail(400, 'BAD_REFERENCE', '参考资料记录无效'); }
    if (!info || !SOURCES.has(info.source) || !AVAILABILITY.has(info.availability)) fail(400, 'BAD_REFERENCE', '参考资料来源无效');
    if (!(file instanceof File) || !isMaterialName(file.name) || !EXTENSIONS.has(path.extname(file.name).toLowerCase()) || !file.size) {
      fail(400, 'BAD_REFERENCE', '参考资料为空，或文件名和类型无法使用');
    }
    total += file.size;
    if (file.size > REFERENCE_FILE_BYTES || total > REFERENCE_TOTAL_BYTES) fail(413, 'REFERENCES_TOO_LARGE', '参考资料单份最大 25 MiB，合计最大 80 MiB');
    const text = textParts[index];
    if (typeof text !== 'string' || Buffer.byteLength(text) > REFERENCE_TEXT_BYTES || (text && path.extname(file.name).toLowerCase() !== '.pdf')) {
      fail(400, 'BAD_REFERENCE', '参考资料的提取文本无效');
    }
    return {
      file, text, source: info.source, availability: info.availability,
      label: optionalLabel(info.label, 280), sourcePath: optionalLabel(info.sourcePath, 500),
    };
  });
}

function validateOfficeReference(name, bytes) {
  const main = OFFICE_MAIN.get(path.extname(name).toLowerCase());
  if (!main) return;
  try {
    const zip = openOfficeZip(bytes, { maxBytes: REFERENCE_FILE_BYTES });
    if (!zip.get(main)) fail(400, 'INVALID_OFFICE', '文件内容与文件类型不符');
    zip.get('[Content_Types].xml');
  } catch (error) {
    fail(400, error.code || 'INVALID_OFFICE', name + '：' + error.message);
  }
}

export async function storeReferences(directory, checkedReferences) {
  if (!checkedReferences.length) return [];
  const root = path.join(directory, 'references');
  await fs.mkdir(root, { recursive: true });
  if (!(await fs.lstat(root)).isDirectory()) fail(400, 'BAD_REFERENCE_DIRECTORY', '参考资料目录无法使用');
  const records = [];
  try {
    for (const { file, text, source, availability, label, sourcePath } of checkedReferences) {
      const bytes = Buffer.from(await file.arrayBuffer());
      validateOfficeReference(file.name, bytes);
      const id = randomUUID(), folder = path.join(root, id);
      await fs.mkdir(folder);
      const record = {
        id, name: file.name, source, availability, hasText: !!text,
        ...(label && label !== file.name ? { label } : {}), ...(sourcePath ? { sourcePath } : {}),
      };
      records.push(record);
      await fs.writeFile(path.join(folder, file.name), bytes, { flag: 'wx' });
      if (text) await fs.writeFile(path.join(folder, 'extracted.txt'), text, { flag: 'wx' });
    }
    return records;
  } catch (error) {
    await Promise.allSettled(records.map(({ id }) => fs.rm(path.join(root, id), { recursive: true, force: true })));
    throw error;
  }
}

export function referencePaths(directory, records) {
  return (Array.isArray(records) ? records : []).flatMap(record => {
    if (!record || typeof record.id !== 'string' || !ID.test(record.id) || !isMaterialName(record.name) ||
      !SOURCES.has(record.source) || !AVAILABILITY.has(record.availability)) return [];
    const folder = path.join(directory, 'references', record.id);
    const label = optionalLabel(record.label, 280), sourcePath = optionalLabel(record.sourcePath, 500);
    return [{
      id: record.id,
      name: record.name,
      source: record.source,
      availability: record.availability,
      path: path.join(folder, record.name),
      ...(label ? { label } : {}), ...(sourcePath ? { sourcePath } : {}),
      ...(record.hasText === true ? { textPath: path.join(folder, 'extracted.txt') } : {}),
    }];
  });
}
