// Bundle the collection UI into the files each standalone site already serves.
import { readFile, writeFile } from 'node:fs/promises';

const file = name => new URL(name, import.meta.url);
const read = async name => (await readFile(file(name), 'utf8')).trimEnd();
const navigation = await read('navigation.html');
const theme = await read('theme.js');
const css = await read('interface.css');

function embed(text, start, end, content) {
  const from = text.indexOf(start), to = text.indexOf(end);
  if (from < 0 || to < from) throw new Error('Missing markers for ' + start);
  return text.slice(0, from + start.length) + '\n' + content + '\n' + text.slice(to);
}

for (const game of ['klotski', 'fifteen_puzzle', 'peg_solitaire']) {
  const index = file('../' + game + '/dist/index.html');
  const styles = file('../' + game + '/dist/style.css');
  let html = await readFile(index, 'utf8');
  html = embed(html, '  <!-- shared theme -->', '  <!-- /shared theme -->', '<script>\n' + theme + '\n</script>');
  html = embed(html, '    <!-- shared navigation -->', '    <!-- /shared navigation -->',
    navigation.split('\n').map(line => '    ' + line).join('\n'));
  await writeFile(index, html);
  await writeFile(styles, embed(await readFile(styles, 'utf8'), '/* shared interface */', '/* /shared interface */', css));
}
