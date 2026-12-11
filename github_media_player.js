// ==UserScript==
// @name         GitHub Media Player
// @icon         https://github.githubassets.com/favicons/favicon.svg
// @namespace    https://github.com/upamanyudas/violetmonky-scripts
// @version      0.2
// @description  Play mp4, mp3 and other media from public and private GitHub repos in a mini player window
// @author       Upamanyu Das
// @match        https://github.com/*
// @grant        none
// @homepage     https://github.com/upamanyudas/violetmonky-scripts
// ==/UserScript==

(function() {
    'use strict';

    const MEDIA = /\.(mp4|m4v|webm|mov|mkv|ogv|mp3|m4a|aac|wav|flac|ogg|oga|opus)$/i;
    const REPO_FILE = /^\/[^/]+\/[^/]+\/(blob|raw)\/./;

    // ponytail: robots.txt is github.com's only page without a CSP, so media can load there; breaks if GitHub adds one
    const PLAYER = 'https://github.com/robots.txt';

    const toRaw = path => path.replace(/^(\/[^/]+\/[^/]+)\/blob\//, '$1/raw/');

    if (location.pathname === '/robots.txt') {
        if (location.hash) player();
        return;
    }

    function player() {
        document.documentElement.innerHTML = `<head><style>
            body { margin: 0; height: 100vh; display: flex; flex-direction: column; background: #0d1117; color: #e6edf3; font: 13px system-ui, sans-serif; }
            nav { display: flex; gap: 6px; align-items: center; padding: 6px; }
            nav span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            button { background: #21262d; color: inherit; border: 1px solid #30363d; border-radius: 6px; padding: 2px 10px; cursor: pointer; }
            button:disabled { opacity: .4; cursor: default; }
            video { flex: 1; min-height: 0; width: 100%; background: #000; }
        </style></head><body><nav>
            <button title="Previous">⏮</button><button title="Next">⏭</button><span></span><button title="Keep on top">📌</button>
        </nav><video controls autoplay></video></body>`;

        const [prev, next, float] = document.querySelectorAll('button');
        const name = document.querySelector('span');
        const video = document.querySelector('video');
        let dir = '';
        let file = '';
        let names = [];

        async function play() {
            const path = location.hash.slice(1);
            prev.disabled = next.disabled = true;
            if (!REPO_FILE.test(path) || !MEDIA.test(path)) {
                name.textContent = 'Not a GitHub media file';
                return;
            }
            dir = path.slice(0, path.lastIndexOf('/'));
            file = decodeURIComponent(path.slice(dir.length + 1));
            name.textContent = document.title = file;

            // private repos: HEAD follows the redirect to a short-lived tokenized raw URL
            const src = await fetch(path, { method: 'HEAD' }).then(r => r.ok ? r.url : path, () => path);
            if (location.hash.slice(1) === path) video.src = src;

            names = await fetch(dir.replace(/^(\/[^/]+\/[^/]+)\/raw\//, '$1/tree/'), { headers: { accept: 'application/json' } })
                .then(r => r.json())
                .then(json => json.payload.codeViewTreeRoute.tree.items
                    .filter(item => item.contentType === 'file' && MEDIA.test(item.name))
                    .map(item => item.name))
                .catch(() => []);
            const i = names.indexOf(file);
            prev.disabled = i < 1;
            next.disabled = i < 0 || i === names.length - 1;
        }

        const go = step => location.hash = `${dir}/${encodeURIComponent(names[names.indexOf(file) + step])}`;
        prev.onclick = () => go(-1);
        next.onclick = () => go(1);
        video.onended = () => next.disabled || go(1);
        video.onerror = () => name.textContent = `Can't play ${file}`;

        // always-on-top window, Chrome only; Firefox has its own video PiP
        float.hidden = !window.documentPictureInPicture;
        float.onclick = async () => {
            const pip = await documentPictureInPicture.requestWindow({ width: 480, height: 320 });
            pip.document.head.append(document.querySelector('style').cloneNode(true));
            pip.document.body.append(...document.body.children);
            float.disabled = true;
            pip.addEventListener('pagehide', () => {
                document.body.append(...pip.document.body.children);
                float.disabled = false;
            });
        };

        addEventListener('hashchange', play);
        play();
    }

    function button(rawPath) {
        const b = document.createElement('button');
        b.className = 'ghmp-play';
        b.textContent = '▶';
        b.title = 'Play';
        b.style.cssText = 'margin-left: 6px; padding: 0 6px; border: 1px solid var(--borderColor-default, #d0d7de); border-radius: 6px; background: none; color: var(--fgColor-accent, #0969da); cursor: pointer; font-size: 12px; line-height: 20px;';
        b.onclick = e => {
            e.preventDefault();
            e.stopPropagation();
            window.open(`${PLAYER}#${rawPath}`, 'ghmp', 'popup,width=640,height=420')?.focus();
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

    // GitHub navigates without page loads
    let queued = false;
    new MutationObserver(() => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            scan();
        });
    }).observe(document.body, { childList: true, subtree: true });
    scan();
})();
