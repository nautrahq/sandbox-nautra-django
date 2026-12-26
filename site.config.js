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
    { part: 'python', count: 4950, until: 'Starting gunicorn', say: { en: 'Starting Python', ja: 'Python を起動しています', zh: '正在启动 Python' } },
    { part: 'django', count: 7450, until: 'Control socket', say: { en: 'gunicorn is loading Django', ja: 'gunicorn が Django を読み込んでいます', zh: 'gunicorn 正在加载 Django' } },
    { part: 'app', count: 10480, say: { en: 'Asking Django for the first page', ja: '最初のページを Django に頼んでいます', zh: '正在向 Django 请求首页' } }
  ],
  parts: [
    { id: 'screen', name: { en: 'Screen', ja: '画面', zh: '画面' }, about: { en: 'Clicks and forms reach Django', ja: 'クリックもフォームも Django に届く', zh: '点击和表单都会送达 Django' }, colors: ['#ffffff', '#d5d0e2', '#c1bbd2'] },
    { id: 'app', name: { en: 'Book admin + SQLite', ja: '本の管理 + SQLite', zh: '图书管理 + SQLite' }, about: { en: 'Data is kept in an SQLite file', ja: 'データは SQLite のファイルに保存', zh: '数据保存在 SQLite 文件中' }, logos: [[icon(sqlite, '#003B57'), 25, 25, 50]], colors: ['#e8f3f9', '#1b6d94', '#0f4f70'] },
    { id: 'django', name: 'Django 5.2 + gunicorn', about: { en: 'As pip installs it; answers over HTTP', ja: 'pip で入れたまま。HTTP で応答', zh: 'pip 安装原样，通过 HTTP 响应' }, logos: [[icon(django, '#092E20'), 8, 26, 48], [icon(gunicorn, '#499848'), 62, 34, 32]], colors: ['#e7f4ec', '#17694a', '#0b3d2a'] },
    { id: 'python', name: 'Python 3.13', about: { en: 'The official image, as it is', ja: '公式イメージのまま', zh: '官方镜像，未作改动' }, logos: [[icon(python, '#3776AB'), 24, 24, 52]], colors: ['#fff6d6', '#4b8bbe', '#306998'] },
    { id: 'linux', name: 'Alpine Linux', about: { en: 'Its files for arm64', ja: 'arm64 用のファイル一式', zh: 'arm64 版的全部文件' }, logos: [[icon(alpine, '#0D597F'), 24, 24, 52]], colors: ['#e6f0f5', '#2a7299', '#0d597f'] },
    { id: 'nautra', name: 'Nautra', about: { en: 'Translates arm64 code to Wasm', ja: 'arm64 の命令を Wasm に変換', zh: '把 arm64 指令转换为 Wasm' }, logos: [[nautra, 21, 21, 58]], colors: ['#160f30', '#654ff0', '#3c1aa6'] }
  ]
};
