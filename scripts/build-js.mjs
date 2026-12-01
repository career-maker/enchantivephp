// Concatenates the classic scripts (load order matters) and minifies them into js/main.min.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { transform } from 'esbuild';

const files = ['components/navigation', 'components/forms', 'components/animation', 'components/gallery', 'components/carousel', 'main'];
const source = files.map((f) => readFileSync(`js/${f}.js`, 'utf8')).join(';\n');
const { code } = await transform(source, { minify: true, charset: 'utf8' });
writeFileSync('js/main.min.js', code);
