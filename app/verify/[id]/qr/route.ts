import qrcode from 'qrcode-generator';
import { CERTIFICATE_ID } from '@/lib/verify';

/**
 * The certificate's QR code, drawn here on our server (qrcode-generator, MIT, no network). It only encodes the
 * address of the verification page. Set SITE_URL (e.g. https://tasawy.org) so printed codes use the public address;
 * without it the address of this request is used.
 */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id.toUpperCase();
  if (!CERTIFICATE_ID.test(id)) return new Response(null, { status: 404 });
  const site = (process.env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '');
  const code = qrcode(0, 'M');
  code.addData(`${site}/verify/${id}`);
  code.make();
  const n = code.getModuleCount();
  let path = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (code.isDark(r, c)) path += `M${c + 2} ${r + 2}h1v1h-1z`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#240F60"/></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff' } });
}
