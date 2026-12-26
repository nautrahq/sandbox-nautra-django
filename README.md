# Django on Nautra

English | [日本語](README.ja.md) | [中文](README.zh.md)

**Try it: https://o6lvl4.github.io/sandbox-nautra-django/** (a recent Chrome or Edge on a computer)

The admin of a small library: Django 5.2, gunicorn and SQLite on `python:3.13-alpine`. It runs inside a browser tab from its Linux image, without a build for WebAssembly and without a server.

You can log in with `demo` / `demo`; add, edit and search books. The data lives in the tab only, and reloading resets it.

## How it works

1. The page downloads an arm64 Linux image as static files.
2. [Nautra](https://github.com/nautrahq/nautra), in a Web Worker, starts the image and translates its arm64 code to WebAssembly as it runs.
3. A service worker takes every request under `/sandbox-nautra-django/app/` and hands it over HTTP to the server inside the image.

It needs JSPI, a feature of WebAssembly.

## Run it yourself

You need Node.js 24.19 or later, and Docker.

```sh
npm install
npm run image   # builds the Linux image into public/image/
npm run build
npm run preview -- --port 4173
npm test        # in another terminal: uses the application in a browser
```

## What is where

- `image/`: the models, the settings and the first records
- `image/Dockerfile`: the image that runs
- `engine/`: Nautra 0.9.1 for browsers (Apache-2.0); `engine/README.md` says what is changed
- `web/`, `public/sw.js`: the page around the application, and the way requests take
- `site.config.js`, `page.json`: what that page says

The logos belong to their projects and only name what is used here. The Nautra logo is a trademark of Aid-On. This is not an official Django project.
