export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
export const clientIp = (r: Request) => r.headers.get('cf-connecting-ip') ?? 'local';
