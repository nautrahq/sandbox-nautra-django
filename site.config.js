import alpine from 'simple-icons/icons/alpinelinux.svg?raw';
import django from 'simple-icons/icons/django.svg?raw';
import gunicorn from 'simple-icons/icons/gunicorn.svg?raw';
import python from 'simple-icons/icons/python.svg?raw';
import sqlite from 'simple-icons/icons/sqlite.svg?raw';
import { icon } from './logos/icon.js';
import nautra from './logos/nautra.svg?url';

export default {
  id: 'sandbox-nautra-django',
  name: 'Django',
  opens: '/admin/',
  port: 8000,
  memoryMiB: 512,
  // What comes up in turn: how many pieces of arm64 code Nautra has translated by then (measured,
  // for the picture only), and what the server prints when it has.
  steps: [
    { part: 'python', count: 4950, until: 'Starting gunicorn', say: 'Python を起動しています' },
    { part: 'django', count: 7450, until: 'Control socket', say: 'gunicorn が Django を読み込んでいます' },
    { part: 'app', count: 10480, say: '最初のページを Django に頼んでいます' }
  ],
  parts: [
    { id: 'screen', name: '画面', about: 'クリックもフォームも Django に届く', colors: ['#ffffff', '#d5d0e2', '#c1bbd2'] },
    { id: 'app', name: '本の管理 + SQLite', about: 'データは SQLite のファイルに保存', logos: [[icon(sqlite, '#003B57'), 25, 25, 50]], colors: ['#e8f3f9', '#1b6d94', '#0f4f70'] },
    { id: 'django', name: 'Django 5.2 + gunicorn', about: 'pip で入れたまま。HTTP で応答', logos: [[icon(django, '#092E20'), 8, 26, 48], [icon(gunicorn, '#499848'), 62, 34, 32]], colors: ['#e7f4ec', '#17694a', '#0b3d2a'] },
    { id: 'python', name: 'Python 3.13', about: '公式イメージのまま', logos: [[icon(python, '#3776AB'), 24, 24, 52]], colors: ['#fff6d6', '#4b8bbe', '#306998'] },
    { id: 'linux', name: 'Alpine Linux', about: 'arm64 用のファイル一式', logos: [[icon(alpine, '#0D597F'), 24, 24, 52]], colors: ['#e6f0f5', '#2a7299', '#0d597f'] },
    { id: 'nautra', name: 'Nautra', about: 'arm64 の命令を Wasm に変換', logos: [[nautra, 21, 21, 58]], colors: ['#160f30', '#654ff0', '#3c1aa6'] }
  ]
};
