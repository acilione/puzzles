import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

export async function servePuzzle(defaultGame, defaultPort) {
  const port = Number(process.argv[2] ?? defaultPort);
  const localFile = path => fileURLToPath(new URL(path, import.meta.url));
  const index = localFile('../site/index.html');
  const files = new Map([
    ['/puzzles/', index],
    ['/puzzles/index.html', index],
    ['/puzzles/theme.js', localFile('theme.js')],
    ['/puzzles/interface.css', localFile('interface.css')]
  ]);

  // Mirror the published collection and keep the selected game available at /.
  for (const game of ['klotski', 'fifteen_puzzle', 'peg_solitaire']) {
    const root = localFile('../' + game + '/dist/');
    const prefix = '/puzzles/' + game + '/';
    for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const file = join(entry.parentPath, entry.name);
      const path = relative(root, file).split(sep).join('/');
      files.set(prefix + path, file);
      if (game === defaultGame) files.set('/' + path, file);
    }
    files.set(prefix, files.get(prefix + 'index.html'));
  }
  files.set('/', files.get('/index.html'));

  createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    try {
      const path = decodeURIComponent(request.url.split('?')[0]);
      if (files.has(path + '/')) {
        response.writeHead(308, { Location: path + '/' }).end();
        return;
      }
      const file = files.get(path);
      if (!file) {
        response.writeHead(404).end('File not found');
        return;
      }
      const body = await readFile(file);
      response.writeHead(200, {
        'Content-Type': types[extname(file)] ?? 'application/octet-stream',
        'Content-Length': body.length,
        'Cache-Control': 'no-store'
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch (error) {
      response.writeHead(error instanceof URIError ? 400 : 500).end();
    }
  }).listen(port, '127.0.0.1', () => {
    console.log(`Open http://127.0.0.1:${port}/ in your browser. Press Ctrl+C to stop.`);
  });
}
