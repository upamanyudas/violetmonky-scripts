// ==UserScript==
// @name         GitHub Media Player
// @icon         https://github.githubassets.com/favicons/favicon.svg
// @namespace    https://github.com/upamanyudas/violetmonky-scripts
// @version      0.4
// @description  Play mp4, mp3 and other media from public and private GitHub repos in a floating player
// @author       Upamanyu Das
// @match        https://github.com/*
// @match        https://viewscreen.githubusercontent.com/ghmp*
// @grant        none
// @homepage     https://github.com/upamanyudas/violetmonky-scripts
// ==/UserScript==

(function() {
    'use strict';

    const MEDIA = /\.(mp4|m4v|webm|mov|mkv|ogv|mp3|m4a|aac|wav|flac|ogg|oga|opus)$/i;
    const AUDIO = /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus)$/i;
    const REPO_FILE = /^\/[^/]+\/[^/]+\/(blob|raw)\/./;

    // ponytail: GitHub's CSP blocks media but allows viewscreen iframes, and viewscreen's 404 page has no CSP; breaks if GitHub adds one
    const FRAME = 'https://viewscreen.githubusercontent.com/ghmp';
    const FRAME_ORIGIN = new URL(FRAME).origin;
    const SIZE_KEY = 'ghmp-size';

    const toRaw = path => path.replace(/^(\/[^/]+\/[^/]+)\/blob\//, '$1/raw/');

    if (location.origin === FRAME_ORIGIN) {
        // GitHub's own image diffs use viewscreen too
        if (location.pathname === '/ghmp') frame();
        return;
    }

    // inside the iframe: only the media element
    function frame() {
        document.documentElement.innerHTML = '<body style="margin: 0; background: #0d1117; color-scheme: dark;"></body>';
        const tell = message => parent.postMessage(message, 'https://github.com');
        const load = () => {
            const src = decodeURIComponent(location.hash.slice(1));
            if (!/^https:\/\/((raw|media)\.githubusercontent\.com|github\.com)\//.test(src)) return;
            // audio element keeps its controls visible
            const media = document.createElement(AUDIO.test(new URL(src).pathname) ? 'audio' : 'video');
            media.controls = media.autoplay = true;
            media.style.cssText = 'display: block; width: 100vw; height: 100vh;';
            media.onended = () => tell('ghmp:ended');
            media.onerror = () => tell('ghmp:error');
            media.src = src;
            document.body.replaceChildren(media);
        };
        addEventListener('hashchange', load);
        load();
    }

    let box, player, label, prev, next;
    let current = '';
    let dir = '';
    let file = '';
    let names = [];

    function mount() {
        box = document.createElement('div');
        box.className = 'ghmp-box';
        box.innerHTML = `<style>
            .ghmp-box { position: fixed; right: 16px; bottom: 16px; z-index: 2147483647; display: flex; flex-direction: column; height: 50vh; width: calc((50vh - 38px) * 16 / 9); min-width: 260px; min-height: 120px; max-width: calc(100vw - 32px); max-height: calc(100vh - 32px); background: #0d1117; color: #e6edf3; border: 1px solid #30363d; border-radius: 8px; overflow: hidden; box-shadow: 0 8px 24px rgba(1, 4, 9, .5); font: 13px system-ui, sans-serif; }
            .ghmp-box.audio { height: auto !important; min-height: 0; }
            .ghmp-box .grip { position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; cursor: nwse-resize; touch-action: none; background: linear-gradient(135deg, #8b949e 0 40%, transparent 40%); }
            .ghmp-box .bar { display: flex; gap: 6px; align-items: center; padding: 6px 6px 6px 18px; }
            .ghmp-box span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .ghmp-box button { background: #21262d; color: inherit; border: 1px solid #30363d; border-radius: 6px; padding: 2px 10px; cursor: pointer; }
            .ghmp-box button:disabled { opacity: .4; cursor: default; }
            .ghmp-box iframe { flex: 1; min-height: 0; width: 100%; border: 0; background: #000; }
            .ghmp-box.audio iframe { flex: none; height: 54px; }
        </style><div class="grip" title="Resize"></div><div class="bar">
            <button title="Previous">⏮</button><button title="Next">⏭</button><span></span><button title="Close">✕</button>
        </div><iframe allow="autoplay; fullscreen; picture-in-picture"></iframe>`;

        const [prevButton, nextButton, close] = box.querySelectorAll('button');
        prev = prevButton;
        next = nextButton;
        prev.onclick = () => go(-1);
        next.onclick = () => go(1);
        close.onclick = () => box.remove();
        label = box.querySelector('span');
        player = box.querySelector('iframe');

        // last size the user dragged to, kept across restarts
        Object.assign(box.style, JSON.parse(localStorage.getItem(SIZE_KEY) || '{}'));

        // box sits bottom-right, so the grip is top-left
        const grip = box.querySelector('.grip');
        grip.onpointerdown = down => {
            down.preventDefault();
            const { clientX: x, clientY: y } = down;
            const { offsetWidth: width, offsetHeight: height } = box;
            grip.setPointerCapture(down.pointerId);
            player.style.pointerEvents = 'none';
            grip.onpointermove = move => {
                box.style.width = `${width + x - move.clientX}px`;
                if (!box.classList.contains('audio')) box.style.height = `${height + y - move.clientY}px`;
            };
            grip.onpointerup = () => {
                grip.onpointermove = grip.onpointerup = null;
                player.style.pointerEvents = '';
                localStorage.setItem(SIZE_KEY, JSON.stringify({ width: box.style.width, height: box.style.height }));
            };
        };

        // outside body, so GitHub's page swaps keep it playing
        document.documentElement.append(box);
    }

    async function play(path) {
        if (!box?.isConnected) mount();
        current = path;
        dir = path.slice(0, path.lastIndexOf('/'));
        file = decodeURIComponent(path.slice(dir.length + 1));
        label.textContent = label.title = file;
        box.classList.toggle('audio', AUDIO.test(file));
        prev.disabled = next.disabled = true;

        // private repos: HEAD follows the redirect to a short-lived tokenized raw URL
        const fallback = location.origin + path;
        const src = await fetch(fallback, { method: 'HEAD' }).then(r => r.ok ? r.url : fallback, () => fallback);
        if (current !== path) return;
        player.src = `${FRAME}#${encodeURIComponent(src)}`;

        names = await fetch(location.origin + dir.replace(/^(\/[^/]+\/[^/]+)\/raw\//, '$1/tree/'), { headers: { accept: 'application/json' } })
            .then(r => r.json())
            .then(json => json.payload.codeViewTreeRoute.tree.items
                .filter(item => item.contentType === 'file' && MEDIA.test(item.name))
                .map(item => item.name))
            .catch(() => []);
        if (current !== path) return;
        const i = names.indexOf(file);
        prev.disabled = i < 1;
        next.disabled = i < 0 || i === names.length - 1;
    }

    const go = step => play(`${dir}/${encodeURIComponent(names[names.indexOf(file) + step])}`);

    addEventListener('message', e => {
        if (e.origin !== FRAME_ORIGIN || !box?.isConnected) return;
        if (e.data === 'ghmp:ended' && !next.disabled) go(1);
        if (e.data === 'ghmp:error') label.textContent = `Can't play ${file}`;
    });

    function button(rawPath) {
        const b = document.createElement('button');
        b.className = 'ghmp-play';
        b.textContent = '▶';
        b.title = 'Play';
        b.style.cssText = 'margin-left: 6px; padding: 0 6px; border: 1px solid var(--borderColor-default, #d0d7de); border-radius: 6px; background: none; color: var(--fgColor-accent, #0969da); cursor: pointer; font-size: 12px; line-height: 20px;';
        b.onclick = e => {
            e.preventDefault();
            e.stopPropagation();
            play(rawPath);
        };
        return b;
    }

    function scan() {
        // file pages, folder listings, READMEs
        for (const a of document.querySelectorAll('a[href*="/blob/"], a[href*="/raw/"]')) {
            if (a.host !== location.host || !REPO_FILE.test(a.pathname) || !MEDIA.test(a.pathname)) continue;
            if (a.dataset.testid === 'raw-button' || a.closest('details-menu, [role=menu]')) continue;
            if (a.nextElementSibling?.matches('.ghmp-play')) continue;
            a.after(button(toRaw(a.pathname)));
        }

        // commit and PR diffs, new and old UI
        for (const el of document.querySelectorAll('[role=region] h3 code, .file-header[data-path]')) {
            const file = el.closest('[role=region], .file');
            const path = (el.dataset.path || el.textContent).replace(/‎/g, '').trim();
            if (!file || !MEDIA.test(path) || file.querySelector('.ghmp-play')) continue;
            const raw = diffRaw(file, path);
            if (!raw) continue;
            // new UI h3 truncates and clips children
            const h3 = el.closest('h3');
            if (h3) h3.after(button(raw));
            else (el.querySelector('.file-info') || el).append(button(raw));
        }
    }

    function diffRaw(file, path) {
        // old UI "View file" link has the right repo and commit
        const view = file.querySelector('a[href*="/blob/"]');
        if (view) return toRaw(view.pathname);

        // ponytail: headOid lookup for the new PR UI is a guess, untested logged in
        const sha = location.pathname.match(/\/commits?\/([0-9a-f]{7,40})/)?.[1]
            || document.querySelector('script[data-target="react-app.embeddedData"]')?.textContent.match(/"head(?:Ref)?Oid":"([0-9a-f]{40})"/)?.[1];
        const [, owner, repo] = location.pathname.split('/');
        return sha && `/${owner}/${repo}/raw/${sha}/${path.split('/').map(encodeURIComponent).join('/')}`;
    }

    // GitHub navigates without page loads, and sometimes swaps body
    let queued = false;
    new MutationObserver(() => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            scan();
        });
    }).observe(document.documentElement, { childList: true, subtree: true });
    scan();
})();
