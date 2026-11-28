/** Authenticated read-only intake from existing local DSH papers and literature. */
import { authorized } from '../papers.js';
import { reject, sendJson } from './service-utils.js';

export const PAPER_MATERIAL_API = '/research-workbench/paper-materials';

export function createPaperMaterialHandler(papers, literature, connection) {
  const providers = { paper: papers, literature };
  async function list() {
    const outcomes = await Promise.allSettled([literature.listMaterials(), papers.listMaterials()]);
    const items = [], warnings = [];
    outcomes.forEach((outcome, index) => {
      if (outcome.status === 'fulfilled') items.push(...outcome.value);
      else warnings.push(index === 0 ? '本机文献资料暂时无法读取' : '论文项目资料暂时无法读取');
    });
    return { ok: true, items, warnings };
  }
  return async function handle(req, res) {
    try {
      if (!authorized(req, false, connection)) reject(403, 'FORBIDDEN', '请从本机已登录的 DSH 页面访问');
      if (req.method !== 'GET') reject(405, 'METHOD', '仅支持 GET');
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === PAPER_MATERIAL_API) return sendJson(res, 200, await list());
      if (url.pathname !== PAPER_MATERIAL_API + '/read') reject(404, 'NOT_FOUND', '资料接口不存在');
      const parts = (url.searchParams.get('id') || '').split(':');
      const [source, part, id, relative] = parts;
      if (!Object.hasOwn(providers, source) || !id || parts.length > 4 ||
          (source === 'literature' && parts.length !== 3)) reject(400, 'BAD_ID', '资料标识无效');
      const { name, bytes } = await providers[source].readMaterial(part, id, relative);
      res.writeHead(200, {
        'content-type': 'application/octet-stream',
        'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(name).replace(/[!'()*]/g, char => '%' + char.charCodeAt(0).toString(16))}`,
        'content-length': bytes.length,
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      });
      res.end(bytes);
    } catch (error) {
      sendJson(res, error.status || 500, { ok: false, code: error.code || 'MATERIAL_UNAVAILABLE',
        error: error.status ? error.message : '论文资料暂时无法读取' });
    }
  };
}
