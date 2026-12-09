import fs from 'node:fs';
import path from 'node:path';
import { formatMenu } from './format.js';

const menusPath = path.join('..', 'public', 'menus.json');
const text = fs.readFileSync(menusPath, 'utf8');
const menus = JSON.parse(text);
console.log(`${menusPath}에서 메뉴 ${menus.length}가지를 읽었습니다`);

menus.forEach((menu) => console.log(formatMenu(menu)));

const lines = menus.map((m) => `${formatMenu(m)}\n   ${m.desc}`);
fs.mkdirSync('out', { recursive: true });
const boardPath = path.join('out', 'menu-board.txt');
fs.writeFileSync(boardPath, lines.join('\n\n') + '\n');
console.log(`${boardPath}에 메뉴판을 썼습니다`);
