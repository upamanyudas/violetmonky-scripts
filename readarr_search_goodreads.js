// ==UserScript==
// @name         Readarr Search Goodreads
// @icon         data:image/png;base64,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
// @namespace    https://github.com/upamanyudas/violetmonky-scripts
// @version      1.4
// @description  Readarr status and add on Goodreads, Hardcover and Auckland Libraries. Auckland Libraries availability, holds and checkouts on Goodreads and Hardcover.
// @author       Upamanyu Das
// @match        https://www.goodreads.com/*
// @match        https://hardcover.app/*
// @match        https://discover.aucklandlibraries.govt.nz/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
// @connect      *
// @homepage     https://github.com/upamanyudas/violetmonky-scripts
// ==/UserScript==

/*
 * Changelog
 *
 * 1.4
 *  - Fixed "Title a novel" and other run-on subtitles showing as not added
 *
 * 1.3
 *  - Fixed list pages showing books in the library as not added
 *  - Books added to Readarr from Hardcover are matched; title and author match allows subtitles
 *  - Readarr and library chips on Hardcover book pages and lists
 *  - Goodreads and Hardcover links beside the chips, exact for books in Readarr
 *  - Chips on Auckland Libraries saved lists
 *  - Fewer lookups: a book page spends at most one, remembered; the full lookup runs only on click
 *
 * 1.2
 *  - Fixed add failing with "editions is undefined"
 *  - Add popup: Monitor New Books dropdown (default None), Tags field with new tags, removed a stray 0
 *  - Compact Readarr and library chips on every Goodreads page with book links: lists, shelves, search, awards
 *  - One cached Readarr library list per instance (10 minutes) instead of a lookup per book; click a chip to check exactly
 *
 * 1.1
 *  - Fixed popup links and checkboxes not working
 *  - Readarr lookup tries Goodreads work and edition ids first, then ISBN, then title; hover a chip to see what matched
 *  - Readarr chips on Auckland Libraries holds and checkouts pages
 *  - Chip icons, and chips and popups follow the page theme, including dark
 *
 * 1.0
 *  - Fixed Goodreads: new page layout, ISBN read from page data, falls back to title and author
 *  - Readarr status per instance (ebook, audiobook) on Goodreads
 *  - Add book popup with root folder, monitor, quality, metadata profile, tags; or open Readarr like before
 *  - Same Readarr buttons on Auckland Libraries cards and detail pages
 *  - Auckland Libraries on Goodreads: availability, holds, checkouts, edition and pickup picker, place hold
 *  - Settings (instance URLs, API keys) live in userscript storage, per browser. Menu: Settings
 *
 * 0.1
 *  - Search button on Goodreads that opened Readarr through addarr
 */

(function () {
    'use strict';

    const GR = location.hostname.endsWith('goodreads.com');
    const HC = location.hostname === 'hardcover.app';
    const AL = 'https://discover.aucklandlibraries.govt.nz';
    const VEGA = 'https://ap.iiivega.com/api/search-result/';
    const TOKEN_URL = 'https://auth.ap.iiivega.com/auth/realms/elgar/protocol/openid-connect/token';
    const MONITOR = [['none', 'This book only'], ['all', 'All books'], ['future', 'Future books'], ['missing', 'Missing books'], ['existing', 'Existing books'], ['first', 'First book'], ['latest', 'Latest book']];
    const NEW_ITEMS = [['none', 'None'], ['all', 'All'], ['new', 'New']];
    const LABEL = {have: 'In library', wanted: 'Wanted', unmonitored: 'Unmonitored', new: 'Not added', nokey: 'Set API key', error: 'Error'};

    const DEFAULTS = {
        instances: [
            {id: 'ebook', name: 'Ebook', url: 'https://organizarr.daserve.in/readarr_ebook', key: ''},
            {id: 'audio', name: 'Audiobook', url: 'https://organizarr.daserve.in/readarr_audiobook', key: ''},
        ],
        addMode: 'popup',
        pickup: '',
        last: {},
    };
    const cfg = () => ({...DEFAULTS, ...GM_getValue('cfg', {})});
    const save = patch => GM_setValue('cfg', {...cfg(), ...patch});

    // ---------- helpers ----------

    const el = (tag, props = {}, ...kids) => {
        const e = Object.assign(document.createElement(tag), props);
        e.append(...kids.flat().filter(k => k != null && k !== false));
        return e;
    };
    // any script, Latin accents folded
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'and').replace(/[^\p{L}\p{M}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
    // loose keys across catalogues; Auckland drops the colon: "Title a novel"
    const bookKey = (title = '', author = '') => {
        const bare = title.replace(/\(.*?\)/g, '');
        return {by: norm(author).replace(/ (jr|sr|ii|iii|iv)$/, '').split(' ').pop(), full: norm(bare), main: norm(bare.split(/[:,]| (?:an?|the) /i)[0])};
    };
    // never main to main, so "Mistborn: A" is not "Mistborn: B"
    const sameBook = (a, b) => !!a.by && a.by === b.by && !!a.full && (a.full === b.full || a.full === b.main || a.main === b.full);
    const select = (opts, val) => el('select', {}, ...opts.map(([v, t]) => el('option', {value: v, textContent: t, selected: String(v) === String(val)})));
    const field = (label, control) => el('label', {className: 'bk-field'}, el('span', {textContent: label}), control);

    const req = (method, url, headers = {}, body) => new Promise((ok, no) => GM_xmlhttpRequest({
        method, url, timeout: 20000,
        headers: {Accept: 'application/json', ...(body && typeof body !== 'string' && {'Content-Type': 'application/json'}), ...headers},
        data: body && (typeof body === 'string' ? body : JSON.stringify(body)),
        onload: r => {
            let data;
            try { data = JSON.parse(r.responseText); } catch { /* empty body */ }
            if (r.status < 300) return ok(data);
            no(Object.assign(new Error(data?.[0]?.errorMessage || data?.message || `HTTP ${r.status}`), {status: r.status}));
        },
        onerror: () => no(new Error('network error')),
        ontimeout: () => no(new Error('timeout')),
    }));

    // at most n requests in flight
    const queue = (n => {
        let running = 0;
        const waiting = [];
        const next = () => {
            if (running >= n || !waiting.length) return;
            running++;
            const [fn, ok, no] = waiting.shift();
            fn().then(ok, no).finally(() => { running--; next(); });
        };
        return fn => new Promise((ok, no) => { waiting.push([fn, ok, no]); next(); });
    })(3);

    const memo = fn => {
        const seen = new Map();
        return (...args) => {
            const k = JSON.stringify(args);
            if (!seen.has(k)) seen.set(k, fn(...args));
            return seen.get(k);
        };
    };

    const ACCENT = GR ? '#409d69' : HC ? '#4f46e5' : '#00798c';
    const SOFT = 'color-mix(in srgb, currentColor 28%, transparent)';

    // colours come from the page, so dark themes work without extra code
    const CSS = `
        .bk-bar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 8px 0; font-size: 13px; line-height: 1.2; letter-spacing: normal; }
        .bk-chip { display: inline-flex; gap: 6px; align-items: center; padding: 4px 10px; border: 1px solid ${SOFT}; border-radius: 16px;
            background: transparent; color: inherit; font: inherit; letter-spacing: normal; text-transform: none; cursor: pointer; text-decoration: none; white-space: nowrap; }
        .bk-chip:hover { border-color: currentColor; background: color-mix(in srgb, currentColor 8%, transparent); color: inherit; text-decoration: none; }
        .bk-al .bk-chip { border-radius: 4px; }
        .bk-compact { margin: 4px 0; }
        .bk-center { justify-content: center; }
        .bk-compact .bk-chip { padding: 3px 7px; }
        .bk-compact .bk-txt { display: none; }
        .bk-ico { display: inline-flex; opacity: .75; }
        .bk-have .bk-ico, .bk-ok .bk-ico { color: #2e9e5b; opacity: 1; }
        .bk-wanted .bk-ico, .bk-warn .bk-ico { color: #d99a00; opacity: 1; }
        .bk-error .bk-ico { color: #d64545; opacity: 1; }
        .bk-overlay { --bk-hi: ${ACCENT}; position: fixed; inset: 0; z-index: 99999; background: rgba(0, 0, 0, .5); display: flex; align-items: center; justify-content: center; }
        .bk-modal { width: min(620px, 94vw); max-height: 86vh; overflow: auto; border-radius: 8px; padding: 18px 20px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, .35); font-size: 14px; line-height: 1.4; }
        .bk-modal h3 { margin: 0 0 10px; font-size: 18px; color: inherit; }
        .bk-modal h4 { margin: 0 0 6px; font-size: 15px; color: inherit; }
        .bk-sec { border-top: 1px solid ${SOFT}; padding: 12px 0; }
        .bk-field { display: flex; flex-direction: column; gap: 2px; margin: 6px 0; }
        .bk-field span, .bk-dim { font-size: 12px; opacity: .7; }
        .bk-modal input:not([type=checkbox]), .bk-modal select { padding: 5px 7px; border: 1px solid ${SOFT}; border-radius: 4px; background: transparent; color: inherit; font: inherit; }
        .bk-row { display: flex; gap: 8px; align-items: center; margin: 4px 0; }
        .bk-row > span { flex: 1; }
        .bk-err { color: #d64545; margin: 6px 0; }
        .bk-btn { padding: 5px 12px; border: 1px solid var(--bk-hi); border-radius: 4px; background: var(--bk-hi); color: #fff; font: inherit; cursor: pointer; }
        .bk-btn:disabled { opacity: .5; cursor: default; }
        .bk-btn.bk-plain { background: none; color: inherit; border-color: ${SOFT}; }
    `;

    const ICON = {
        book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
        audio: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
        library: '<path d="M3 21h18"/><path d="M5 21V10M9.5 21V10M14.5 21V10M19 21V10"/><path d="M2 10l10-7 10 7z"/>',
        goodreads: '<text x="12" y="17" text-anchor="middle" font-size="22" font-weight="bold" font-family="serif" fill="currentColor" stroke="none">g</text>',
        hardcover: '<text x="12" y="19" text-anchor="middle" font-size="21" font-weight="bold" font-family="serif" fill="currentColor" stroke="none">H</text>',
    };
    const icon = name => el('span', {className: 'bk-ico', innerHTML: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</svg>`});

    // first solid background up the tree, and the text colour, to dress the popup like the page
    function pageTheme() {
        let bg = 'rgb(255, 255, 255)';
        for (let e = document.body; e; e = e.parentElement) {
            const c = getComputedStyle(e).backgroundColor;
            if (!/transparent|, 0\)$/.test(c)) { bg = c; break; }
        }
        const [r, g, b] = bg.match(/[\d.]+/g).map(Number);
        return {bg, fg: getComputedStyle(document.body).color, dark: (0.299 * r + 0.587 * g + 0.114 * b) / 255 < .5};
    }

    function modal(title, ...kids) {
        const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
        const onKey = e => e.key === 'Escape' && close();
        const {bg, fg, dark} = pageTheme();
        const overlay = el('div', {className: 'bk-overlay', onclick: e => { if (e.target === overlay) close(); }}, // returning false would cancel clicks inside
            el('div', {className: 'bk-modal', style: `background: ${bg}; color: ${fg}; color-scheme: ${dark ? 'dark' : 'light'}`},
                el('h3', {textContent: title}), ...kids,
                el('div', {className: 'bk-row'}, el('span'), el('button', {className: 'bk-btn bk-plain', textContent: 'Close', onclick: close}))));
        document.addEventListener('keydown', onKey);
        document.body.append(overlay);
        return close;
    }

    const chip = (cls, text, props = {}, name = 'book') => el(props.href ? 'a' : 'button', {className: `bk-chip ${cls}`, ...props}, icon(name), el('span', {className: 'bk-txt', textContent: text}));

    // ---------- Readarr ----------

    const rr = (i, path, method = 'GET', body) => req(method, `${i.url.replace(/\/$/, '')}/api/v1/${path}`, {'X-Api-Key': i.key}, body);

    const TTL = 10 * 60 * 1000;

    // the whole library as a slim list, fetched once per instance and shared between pages
    // the list has no editions or author, only authorTitle: "surname, name title"
    const slim = b => {
        const link = re => (b.links || []).map(l => l.url).find(u => re.test(u));
        const hardcover = link(/hardcover\.app\/books\//);
        return {
            w: String(b.foreignBookId),
            s: b.statistics?.bookFileCount ? 'have' : b.monitored ? 'wanted' : 'unmonitored',
            e: [b.foreignEditionId, ...(b.editions || []).map(e => e.foreignEditionId)].filter(Boolean).map(String),
            n: (b.editions || []).map(e => e.isbn13).filter(Boolean),
            k: bookKey(b.title, b.author?.authorName || b.authorTitle?.slice(0, -b.title.length).split(',')[0]),
            links: {goodreads: link(/goodreads\.com\/book\/show\//), hardcover},
            hc: hardcover?.match(/books\/([^/?]+)/)[1], // its ids are Hardcover's
            slug: b.titleSlug,
        };
    };
    const libs = {};
    function library(i) {
        const mem = libs[i.id];
        if (mem && Date.now() - mem.at < TTL) return mem.p;
        const p = (async () => {
            const saved = GM_getValue('lib_' + i.id);
            if (saved?.url === i.url && Date.now() - saved.at < TTL) return saved.books;
            const books = (await rr(i, 'book')).map(slim);
            GM_setValue('lib_' + i.id, {url: i.url, at: Date.now(), books});
            return books;
        })();
        const entry = libs[i.id] = {at: Date.now(), p};
        p.catch(() => { entry.at -= TTL - 30000; }); // retry in 30s, not once per book
        return p;
    }
    const dropLibrary = i => { delete libs[i.id]; GM_deleteValue('lib_' + i.id); };

    const RANK = ['have', 'wanted', 'unmonitored'];
    // ids, then ISBN, then title and author; best status wins
    const inLibrary = (books, info) => {
        const key = bookKey(info.title, info.author);
        const tests = [
            b => info.hc ? b.hc === info.hc : !b.hc && (b.w === info.workId || b.e.includes(info.editionId)),
            b => (info.isbns || [info.isbn]).some(x => x && b.n.includes(x)),
            b => sameBook(b.k, key),
            // last resort: any subtitle, after two words or more, so "Dune Messiah" is not "Dune"
            b => !!b.k.by && b.k.by === key.by && b.k.full.replace(/^(the|a|an) /, '').includes(' ') && key.full.startsWith(b.k.full + ' '),
        ];
        for (const test of tests) {
            const hit = books.filter(test).sort((a, b) => RANK.indexOf(a.s) - RANK.indexOf(b.s))[0];
            if (hit) return hit;
        }
    };

    const owned = (b, via) => ({state: b.s, own: {titleSlug: b.slug}, links: b.links, via});

    // what Readarr calls a book, learnt from a lookup and kept, so later loads cost no calls
    const aliasKey = info => info.editionId || info.hc || info.isbn || `${info.title}|${info.author}`;
    const remember = (info, b) => {
        const alias = b ? {w: String(b.foreignBookId), k: slim(b).k} : null; // null: nothing found
        GM_setValue('alias', {...GM_getValue('alias', {}), [aliasKey(info)]: alias});
        return alias;
    };
    // shared by the instances, so one ISBN lookup per book
    const learning = {};
    const learn = (i, info) => learning[aliasKey(info)] ||= rr(i, 'book/lookup?term=isbn:' + info.isbn).then(hits => remember(info, hits[0])).catch(() => null);

    // state: have | wanted | unmonitored | new | nokey | error
    // from the library list; only a book page may spend a lookup on a miss
    async function rrStatus(i, info, page) {
        if (!i.key) return {state: 'nokey'};
        try {
            const books = await library(i);
            const hit = inLibrary(books, info);
            if (hit) return owned(hit, 'library list');
            let alias = GM_getValue('alias', {})[aliasKey(info)];
            if (alias === undefined && page && info.isbn) alias = await learn(i, info);
            const known = alias && books.find(b => b.w === alias.w || sameBook(b.k, alias.k));
            return known ? owned(known, 'ISBN') : {state: 'new', approx: true};
        } catch (e) {
            return {state: 'error', msg: e.message};
        }
    }

    // full lookup, on click: adding needs Readarr's own record
    // Goodreads ids first (exact work and edition), then ISBN, then title and author
    async function rrFind(i, info) {
        const terms = [
            info.workId && ['Goodreads work', `work:${info.workId}`],
            info.editionId && ['Goodreads edition', `edition:${info.editionId}`],
            info.isbn && ['ISBN', `isbn:${info.isbn}`],
            ['title', `${info.title} ${info.author}`],
        ].filter(Boolean);
        try {
            const books = await library(i).catch(() => []);
            const hit = inLibrary(books, info);
            if (hit) return owned(hit, 'library list');
            const key = bookKey(info.title, info.author);
            let found, via, term;
            for ([via, term] of terms) {
                const hits = await rr(i, 'book/lookup?term=' + encodeURIComponent(term)).catch(() => []);
                // a Hardcover server reads Goodreads ids as its own, so check the author too
                found = hits.find(b => {
                    const {k, w} = slim(b);
                    return sameBook(k, key) || (w === info.workId && (!k.by || k.by === key.by));
                }) || (/^(work|edition):/.test(term) ? null : hits[0]);
                if (found) break;
            }
            if (!found) return {state: 'error', msg: 'Not found in Readarr lookup'};
            // it may be in the library under the other catalogue's id
            const {w, k} = remember(info, found);
            const mine = books.find(b => b.w === w || sameBook(b.k, k));
            if (mine) return {...owned(mine, via), lookup: found};
            let own = found.id ? found : null;
            // lookup shows id 0 for books of authors we already have, so check the author's books
            if (!own && found.author?.id) own = (await rr(i, 'book?authorId=' + found.author.id)).find(b => b.foreignBookId === found.foreignBookId);
            if (!own) return {state: 'new', lookup: found, via};
            if (!own.statistics) own = await rr(i, 'book/' + own.id);
            return {state: own.statistics?.bookFileCount ? 'have' : own.monitored ? 'wanted' : 'unmonitored', own, lookup: found, via};
        } catch (e) {
            return {state: 'error', msg: e.message};
        }
    }

    // list items only know the Goodreads edition id; read the rest from the book page when needed
    const full = async info => info.workId || !info.editionId || !GR ? info : Object.assign(info, await grInfo(info.editionId));

    const rrLink = (i, info, st) => st.own?.titleSlug ? `${i.url.replace(/\/$/, '')}/book/${st.own.titleSlug}` : `${i.url.replace(/\/$/, '')}/add/search?term=${encodeURIComponent(info.isbn ? 'isbn:' + info.isbn : info.title)}`;

    // lookups by work id can come back without editions, so find a result that has them
    async function withEditions(i, info, b) {
        if (b.editions?.length) return b;
        for (const term of [info.editionId && `edition:${info.editionId}`, info.isbn && `isbn:${info.isbn}`, `${info.title} ${info.author}`].filter(Boolean)) {
            const hit = (await rr(i, 'book/lookup?term=' + encodeURIComponent(term)).catch(() => [])).find(x => String(x.foreignBookId) === String(b.foreignBookId) && x.editions?.length);
            if (hit) return hit;
        }
        throw new Error('Readarr returned no editions for this book');
    }

    // checked tags plus typed ones; a typed name reuses an existing tag or creates it
    async function pickTags(i, f, existing) {
        const ids = f.tags.filter(t => t.checked).map(t => +t.value);
        for (const name of f.newTags.value.split(',').map(t => t.trim()).filter(Boolean)) {
            const have = existing.find(t => t.label.toLowerCase() === name.toLowerCase());
            ids.push(have ? have.id : (await rr(i, 'tag', 'POST', {label: name.toLowerCase()})).id);
        }
        return [...new Set(ids)];
    }

    async function rrAdd(i, info, st, f, tags) {
        const b = await withEditions(i, info, st.lookup);
        const pick = Math.max(0, b.editions.findIndex(e => String(e.foreignEditionId) === String(info.editionId)));
        return rr(i, 'book', 'POST', {
            ...b,
            monitored: true,
            editions: b.editions.map((e, k) => ({...e, monitored: k === pick})),
            author: {
                ...b.author,
                qualityProfileId: +f.quality.value,
                metadataProfileId: +f.meta.value,
                rootFolderPath: f.root.value,
                monitored: true,
                monitorNewItems: f.newItems.value,
                tags,
                addOptions: {monitor: f.monitor.value, booksToMonitor: [b.foreignBookId], searchForMissingBooks: false},
            },
            addOptions: {searchForNewBook: f.search.checked},
        });
    }

    // one instance block inside the add popup
    async function instanceBlock(i, info, st, onChange) {
        const box = el('div', {className: 'bk-sec'}, el('h4', {textContent: `${i.name}: ${LABEL[st.state]}`}));
        if (st.state !== 'new') {
            box.append(st.state === 'nokey' ? el('div', {className: 'bk-dim', textContent: 'Add the API key in Settings.'})
                : st.state === 'error' ? el('div', {className: 'bk-err', textContent: st.msg})
                : el('a', {href: rrLink(i, info, st), target: '_blank', textContent: 'Open in Readarr'}));
            return box;
        }

        try {
            const [roots, quality, meta, tags] = await Promise.all(['rootfolder', 'qualityprofile', 'metadataprofile', 'tag'].map(p => rr(i, p)));
            const last = cfg().last[i.id] || {};
            const f = {
                root: select(roots.map(r => [r.path, r.path]), last.root || roots[0]?.path),
                monitor: select(MONITOR, last.monitor || 'none'),
                newItems: select(NEW_ITEMS, last.newItems || 'none'),
                quality: select(quality.map(q => [q.id, q.name]), last.quality ?? roots[0]?.defaultQualityProfileId),
                meta: select(meta.map(m => [m.id, m.name]), last.meta ?? roots[0]?.defaultMetadataProfileId),
                tags: tags.map(t => el('input', {type: 'checkbox', value: t.id, checked: (last.tags || []).includes(t.id)})),
                newTags: el('input', {placeholder: 'new tags, comma separated'}),
                search: el('input', {type: 'checkbox', checked: last.search ?? true}),
            };
            const msg = el('div', {className: 'bk-err'});
            const add = el('button', {className: 'bk-btn', textContent: `Add to ${i.name}`, onclick: async () => {
                add.disabled = true;
                msg.textContent = '';
                try {
                    await rrAdd(i, info, st, f, await pickTags(i, f, tags));
                    save({last: {...cfg().last, [i.id]: {root: f.root.value, monitor: f.monitor.value, newItems: f.newItems.value, quality: +f.quality.value, meta: +f.meta.value, tags: f.tags.filter(t => t.checked).map(t => +t.value), search: f.search.checked}}});
                    add.textContent = 'Added';
                    dropLibrary(i);
                    onChange(i, await rrStatus(i, info));
                } catch (e) {
                    msg.textContent = e.message;
                    add.disabled = false;
                }
            }});
            box.append(
                field('Root folder', f.root), field('Monitor', f.monitor), field('Monitor new books', f.newItems), field('Quality profile', f.quality), field('Metadata profile', f.meta),
                el('div', {className: 'bk-field'}, el('span', {textContent: 'Tags'}), el('div', {}, ...tags.map((t, k) => el('label', {style: 'margin-right: 10px'}, f.tags[k], ' ' + t.label))), f.newTags),
                el('label', {className: 'bk-row'}, f.search, el('span', {textContent: 'Start search for the book'})),
                msg, add);
        } catch (e) {
            box.append(el('div', {className: 'bk-err', textContent: e.message}));
        }
        return box;
    }

    async function addDialog(info, states, onChange) {
        if (cfg().addMode === 'open') {
            // old behaviour: open Readarr's own add page for each instance that lacks the book
            cfg().instances.forEach(i => states[i.id]?.state === 'new' && window.open(rrLink(i, info, {}), '_blank'));
            return;
        }
        const body = el('div', {}, el('div', {className: 'bk-dim', textContent: info.title}));
        modal('Add to Readarr', body);
        await full(info).catch(() => {});
        body.firstChild.textContent = `${info.title}, ${info.author}`;
        for (const i of cfg().instances) {
            let st = states[i.id] || {state: 'nokey'};
            if (st.approx) {
                st = await rrFind(i, info);
                onChange(i, st);
            }
            body.append(await instanceBlock(i, info, st, onChange));
        }
    }

    // the same book on the other catalogues
    function linkChips(bar, info) {
        const text = `${info.title.replace(/\(.*?\)/g, '').trim()} ${info.author}`;
        const link = (name, label, href) => bar.append(chip(`bk-to-${name}`, label, {href, target: '_blank', title: `Open in ${label}`}, name));
        if (!GR) link('goodreads', 'Goodreads', info.isbn ? `https://www.goodreads.com/book/isbn/${info.isbn}` : `https://www.goodreads.com/search?q=${encodeURIComponent(text)}`);
        if (!HC) link('hardcover', 'Hardcover', `https://hardcover.app/search?q=${encodeURIComponent(info.isbn || text)}`);
    }

    // chips for every instance, then links. page=true on a book's own page, see rrStatus
    function readarrChips(bar, info, page) {
        const states = {};
        const chips = {};
        const draw = (i, st) => {
            states[i.id] = st;
            // Readarr knows the exact page, better than a search
            for (const [site, url] of Object.entries(st.links || {})) if (url) bar.querySelector('.bk-to-' + site)?.setAttribute('href', url);
            const tip = st.msg || (st.approx ? 'Not in the Readarr library list. Click to check.' : st.via ? `Matched by ${st.via}${st.lookup ? ': ' + st.lookup.title : ''}` : '');
            const c = chip(`bk-${st.state}`, `${i.name}: ${LABEL[st.state]}`, {
                title: `${i.name}: ${LABEL[st.state]}. ${tip}`.trim(),
                onclick: () => st.state === 'nokey' ? settingsDialog() : st.state === 'error' ? null : addDialog(info, states, draw),
            }, i.id === 'audio' ? 'audio' : 'book');
            chips[i.id] ? chips[i.id].replaceWith(c) : bar.append(c);
            chips[i.id] = c;
        };
        cfg().instances.forEach(i => {
            if (!i.key) return draw(i, {state: 'nokey'});
            chips[i.id] = chip('', `${i.name}: …`, {}, i.id === 'audio' ? 'audio' : 'book');
            bar.append(chips[i.id]);
            queue(() => rrStatus(i, info, page)).then(st => draw(i, st));
        });
        linkChips(bar, info);
    }

    // ---------- Auckland Libraries (Vega Discover) ----------

    const vegaHeaders = (v, tok) => ({'iii-customer-domain': 'elgar.ap.iiivega.com', 'iii-host-domain': 'discover.aucklandlibraries.govt.nz', 'api-version': v, ...(tok && {Authorization: 'Bearer ' + tok})});
    const vega = (path, v = 2, tok, method = 'GET', body) => req(method, VEGA + path, vegaHeaders(v, tok), body);

    const jwt = t => { try { return JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return {}; } };
    const fresh = t => t && jwt(t).exp * 1000 - Date.now() > 30000;

    // Goodreads cannot read Auckland's localStorage, so Auckland pages copy the tokens into script storage
    function mirrorTokens() {
        const {bearerToken, refreshToken} = localStorage;
        if (refreshToken) GM_setValue('al', {bearer: bearerToken, refresh: refreshToken});
        else GM_deleteValue('al'); // logged out here
    }

    async function token() {
        const saved = GM_getValue('al', {});
        if (fresh(saved.bearer)) return saved.bearer;
        if (!saved.refresh) return null;
        try {
            const r = await req('POST', TOKEN_URL, {'Content-Type': 'application/x-www-form-urlencoded'}, `grant_type=refresh_token&client_id=convergence&refresh_token=${encodeURIComponent(saved.refresh)}`);
            GM_setValue('al', {bearer: r.access_token, refresh: r.refresh_token || saved.refresh});
            return r.access_token;
        } catch {
            return null;
        }
    }

    const locations = memo(() => vega('customer/locations', 1));

    const search = async text => (await vega('search/format-groups', 2, null, 'POST', {searchText: text, searchType: 'everything', pageNum: 0, pageSize: 10, resourceType: 'FormatGroup'})).data;

    const isbnsOf = g => [g.identifiedBy?.isbn, ...(g.materialTabs || []).map(t => t.identifiedBy?.isbn)].flat().filter(Boolean);
    // ISBN first, then title and author; keep only results that look like the same book, exact ISBN first
    async function alFind(info) {
        let found = info.isbn ? await search(info.isbn) : [];
        if (!found.length) found = await search(`${info.title} ${info.author}`);
        const name = norm(info.title.split(/[,:(]/)[0]);
        const last = norm(info.author.split(' ').pop());
        return found
            .filter(g => isbnsOf(g).includes(info.isbn) || (norm(g.title).startsWith(name) && norm(g.primaryAgent?.label || '').includes(last)))
            .sort((a, b) => isbnsOf(b).includes(info.isbn) - isbnsOf(a).includes(info.isbn));
    }

    async function alMine(tok) {
        const [holds, checkouts] = await Promise.all([vega('patrons/me/holds', 1, tok), vega('patrons/me/checkouts', 1, tok)]);
        return {holds, checkouts};
    }

    // how the book stands in the library, as one chip label
    function alSummary(groups, mine) {
        const ids = new Set(groups.map(g => g.id));
        const co = mine?.checkouts.find(c => ids.has(c.resource?.id));
        if (co) return ['bk-ok', `Library: checked out, due ${co.dueDate}`];
        const h = mine?.holds.find(x => ids.has(x.resource?.id));
        if (h) return ['bk-warn', `Library: on hold, ${h.priority} of ${h.priorityQueueLength}`];
        const tabs = groups.flatMap(g => g.materialTabs || []).filter(t => t.type === 'physical');
        if (!tabs.length) return groups.length ? ['bk-warn', 'Library: digital only'] : ['bk-new', 'Library: not found'];
        return tabs.some(t => t.availability?.status?.general === 'Available') ? ['bk-ok', 'Library: available'] : ['bk-warn', 'Library: all out'];
    }

    async function placeHold(tok, recordId, pickup) {
        const me = await vega('patrons/me?listsPrefetch=10&showcasesPrefetch=10', 2, tok);
        return vega('gates/holds', 1, tok, 'POST', {patronId: String(me.id), recordNumber: recordId, pickupLocation: pickup, recordType: 'b', publicApi: false, borrowByMail: false});
    }

    async function libDialog(info, onChange) {
        const body = el('div', {}, el('div', {className: 'bk-dim', textContent: 'Searching Auckland Libraries…'}));
        modal('Auckland Libraries', body);
        const tok = await token();
        const authed = fn => tok ? fn(tok).catch(() => null) : null;
        try {
            const [groups, mine, locs, allowed, me] = await Promise.all([
                alFind(info),
                authed(alMine),
                locations(),
                authed(t => vega('gates/pickup-locations', 1, t)),
                authed(t => vega('patrons/me?listsPrefetch=10&showcasesPrefetch=10', 2, t)),
            ]);
            body.replaceChildren();
            if (!me) body.append(el('div', {className: 'bk-err'}, 'Not signed in, so no holds. ', el('a', {href: AL, target: '_blank', textContent: 'Open Auckland Libraries'}), ' and log in, then reload this page.'));
            const pickup = select(locs.filter(l => !allowed || allowed.includes(l.code)).map(l => [l.code, l.name]), cfg().pickup || me?.preferredPickupLocationCode);
            if (me) body.append(field('Pickup library', pickup));
            if (!groups.length) body.append(el('div', {}, 'No match. ', el('a', {href: `${AL}/search?query=${encodeURIComponent(info.title)}`, target: '_blank', textContent: 'Search Auckland Libraries'})));
            groups.slice(0, 6).forEach(g => body.append(groupBlock(g, info, tok && me, mine, pickup, onChange)));
        } catch (e) {
            body.replaceChildren(el('div', {className: 'bk-err', textContent: e.message}));
        }
    }

    function groupBlock(g, info, signed, mine, pickup, onChange) {
        const exact = isbnsOf(g).includes(info.isbn);
        const box = el('div', {className: 'bk-sec'}, el('h4', {textContent: `${g.title}`}),
            el('div', {className: 'bk-dim', textContent: [g.primaryAgent?.label, g.publicationDate, exact && 'matches this ISBN'].filter(Boolean).join(' · ')}));
        for (const tab of g.materialTabs || []) {
            box.append(el('div', {className: 'bk-dim', textContent: `${tab.name}: ${tab.availability?.status?.general || ''}`}));
            if (tab.type !== 'physical') {
                const url = tab.availability?.urls?.[0];
                if (url) box.append(el('a', {href: url, target: '_blank', textContent: 'Open in Libby'}));
                continue;
            }
            for (const ed of tab.editions || []) {
                const held = mine?.holds.some(h => h.recordId === ed.recordId);
                const btn = el('button', {className: 'bk-btn', textContent: held ? 'On hold' : 'Place hold', disabled: !signed || held, onclick: async () => {
                    btn.disabled = true;
                    btn.textContent = 'Placing…';
                    try {
                        await placeHold(await token(), ed.recordId, pickup.value);
                        save({pickup: pickup.value});
                        btn.textContent = 'On hold';
                        onChange?.();
                    } catch (e) {
                        btn.disabled = false;
                        btn.textContent = 'Place hold';
                        btn.after(el('div', {className: 'bk-err', textContent: e.message}));
                    }
                }});
                box.append(el('div', {className: 'bk-row'}, el('span', {textContent: [ed.edition, ed.publicationDate, ed.availabilityStatus].filter(Boolean).join(' · ') || ed.recordId}), btn));
            }
        }
        return box;
    }

    // lazy (lists): no search until clicked
    function libChip(bar, info, lazy) {
        const c = chip('bk-new', lazy ? 'Library' : 'Library: …', {title: 'Auckland Libraries', onclick: async () => {
            await full(info).catch(() => {});
            libDialog(info, refresh);
        }}, 'library');
        bar.append(c);
        const refresh = async () => {
            try {
                const tok = await token();
                const [groups, mine] = await Promise.all([alFind(info), tok ? alMine(tok).catch(() => null) : null]);
                const [cls, text] = alSummary(groups, mine);
                c.className = `bk-chip ${cls}`;
                c.lastChild.textContent = mine ? text : text + ' (sign in)';
                c.title = c.lastChild.textContent;
            } catch (e) {
                c.className = 'bk-chip bk-error';
                c.lastChild.textContent = 'Library: error';
                c.title = e.message;
            }
        };
        if (!lazy) refresh();
    }

    // ---------- settings ----------

    function settingsDialog() {
        const c = cfg();
        const rows = c.instances.map(i => {
            const f = {name: el('input', {value: i.name}), url: el('input', {value: i.url}), key: el('input', {type: 'password', value: i.key, placeholder: 'API key'})};
            const out = el('span', {className: 'bk-dim'});
            const test = el('button', {className: 'bk-btn bk-plain', textContent: 'Test', onclick: async () => {
                out.textContent = '…';
                try { out.textContent = 'OK, ' + (await rr({url: f.url.value, key: f.key.value}, 'system/status')).version; } catch (e) { out.textContent = e.message; }
            }});
            return {i, f, node: el('div', {className: 'bk-sec'}, el('h4', {textContent: i.id}), field('Name', f.name), field('Base URL, with its path', f.url), field('API key', f.key), el('div', {className: 'bk-row'}, test, out))};
        });
        const mode = select([['popup', 'Popup with all options'], ['open', 'Open Readarr add page']], c.addMode);
        const close = modal('Settings', ...rows.map(r => r.node), field('Add book', mode),
            el('div', {className: 'bk-row'},
                el('button', {className: 'bk-btn', textContent: 'Save', onclick: () => {
                    save({addMode: mode.value, instances: rows.map(r => ({id: r.i.id, name: r.f.name.value, url: r.f.url.value.trim(), key: r.f.key.value.trim()}))});
                    close();
                    location.reload();
                }}),
                el('button', {className: 'bk-btn bk-plain', textContent: 'Forget Auckland login', onclick: () => { GM_deleteValue('al'); }})));
    }

    // ---------- Goodreads and Hardcover ----------

    // page data of any book: this page if it is the one, else fetch it (lists, client-side navigation)
    async function grInfo(id) {
        const parse = text => {
            const state = JSON.parse(text).props.pageProps.apolloState;
            return [state, Object.keys(state?.ROOT_QUERY || {}).filter(k => k.startsWith('getBookByLegacyId'))];
        };
        let [state, keys] = parse(document.getElementById('__NEXT_DATA__')?.textContent ?? '{"props":{"pageProps":{}}}');
        let key = keys.find(k => k.includes(`"${id}"`));
        if (!key) {
            [state, keys] = parse((await (await fetch(`/book/show/${id}`)).text()).match(/id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)[1]);
            key = keys[0];
        }
        const book = state[state.ROOT_QUERY[key].__ref];
        return {
            title: book.title,
            author: state[book.primaryContributorEdge.node.__ref].name,
            isbn: book.details.isbn13 || book.details.isbn,
            editionId: String(book.legacyId),
            workId: String(state[book.work.__ref].legacyId),
        };
    }

    // Hardcover keeps the open book in ld+json, also across in-app navigation
    const hcData = slug => [...document.querySelectorAll('script[type="application/ld+json"]')].map(x => JSON.parse(x.textContent)).find(x => x.url?.endsWith('/books/' + slug));

    // per site: book link, author link, the id a list link gives, where the book page chips go
    const SITE = HC ? {
        book: /^\/books\/([^/]+)(?:\/editions\/\d+)?$/,
        links: 'a[href*="/books/"]',
        authors: 'a[href*="/authors/"]',
        id: 'hc',
        anchor: slug => hcData(slug) && document.querySelector('h1')?.nextElementSibling,
        info: slug => {
            const b = hcData(slug);
            return {title: b.name, author: [b.author].flat()[0]?.name || '', isbn: b.isbn, hc: slug};
        },
    } : {
        book: /^\/book\/show\/(\d+)/,
        links: 'a[href*="/book/show/"]',
        authors: 'a[href*="/author/show/"]',
        id: 'editionId',
        anchor: () => document.querySelector('.BookPageMetadataSection__contributor'),
        info: grInfo,
    };
    const bookId = a => a.pathname.match(SITE.book)?.[1];
    const booksIn = n => new Set([...n.querySelectorAll(SITE.links)].map(bookId).filter(Boolean)).size;

    async function renderBook() {
        const id = location.pathname.match(SITE.book)?.[1];
        const old = document.querySelector('.bk-main');
        if (!id || old?.dataset.book === id) return;
        const anchor = SITE.anchor(id);
        if (!anchor) return;
        old?.remove();
        const bar = el('div', {className: 'bk-bar bk-main'});
        bar.dataset.book = id;
        anchor.after(bar);
        try {
            const info = await SITE.info(id);
            readarrChips(bar, info, true);
            libChip(bar, info);
        } catch (e) {
            bar.append(chip('bk-error', 'Readarr: could not read book data', {title: e.message}));
        }
    }

    // surname of the author shown next to a book link, if the item holds just that one book
    function authorNear(a) {
        for (let n = a.parentElement, k = 0; n && k < 5; n = n.parentElement, k++) {
            if (booksIn(n) > 1) return '';
            const author = n.querySelector(SITE.authors);
            if (author) return author.textContent.trim();
        }
        return '';
    }

    // the largest ancestor that still holds only this one book
    function itemOf(a) {
        let item = a.parentElement;
        for (let n = item.parentElement, k = 0; n && k < 4; n = n.parentElement, k++) {
            if (booksIn(n) > 1) break;
            item = n;
        }
        return item;
    }

    // every other page with book links (lists, shelves, search, awards) gets compact chips under the title
    function renderLists() {
        const here = location.pathname.match(SITE.book)?.[1];
        // title links first, so covers do not win the spot
        const links = [...document.querySelectorAll(`${SITE.links}:not([data-bk])`)].sort((a, b) => !a.textContent.trim() - !b.textContent.trim());
        for (const a of links) {
            const id = bookId(a);
            // Hardcover search wraps the whole card in the link and names it "Title by Author"
            const text = (HC && a.getAttribute('aria-label')) || a.textContent.trim() || a.querySelector('img')?.alt || '';
            if (!id || id === here || a.hash || text.length < 3 || a.closest('.bk-bar, .bk-overlay, p, [class*="escription"], [class*="ReviewText"]')) continue; // skip links inside prose
            const [, title, by] = text.match(/^(.*) by (.*)$/s) || [text, text, '']; // cover text reads "Title by Author"
            a.dataset.bk = id;
            let n = a;
            while (getComputedStyle(n.parentElement).display.startsWith('inline')) n = n.parentElement;
            // one book often has several links in an item
            if (itemOf(a).querySelector(`.bk-bar[data-book="${id}"]`)) continue;
            const cover = !a.textContent.trim();
            const bar = el('div', {className: `bk-bar bk-compact${cover ? ' bk-center' : ''}`, onclick: e => e.stopPropagation()}); // items open details on click
            bar.dataset.book = id;
            // under a title; a cover has buttons and prices around it, so those go last in the item
            cover ? itemOf(a).append(bar) : n.after(bar);
            const info = {[SITE.id]: id, title, author: by.trim() || authorNear(a)};
            readarrChips(bar, info, false);
            libChip(bar, info, true);
        }
    }

    // ---------- Auckland Libraries pages ----------

    const alDetail = memo(id => vega('search/format-groups/' + id, 2));
    const alTitle = t => t.split(/\s\/\s/)[0].trim();
    // "Surname, Name, 1920-1986" to "Name Surname"
    const alAuthor = (a = '') => a.split(',').slice(0, 2).reverse().join(' ').replace(/\(.*?\)|[\d-]/g, '').replace(/\s+/g, ' ').trim();
    const alInfo = g => ({
        title: alTitle(g.title),
        author: alAuthor(g.primaryAgent?.label),
        isbns: isbnsOf(g).filter(x => x.length === 13),
        isbn: isbnsOf(g).find(x => x.length === 13),
    });

    // one bar per heading; the key tells when React reused the element for another item
    function barFor(head, key) {
        if (head.dataset.bk === key) return null;
        head.dataset.bk = key;
        if (head.nextElementSibling?.classList.contains('bk-bar')) head.nextElementSibling.remove();
        const bar = el('div', {className: 'bk-bar bk-al', onclick: e => e.stopPropagation()}); // cards and rows open details on click
        head.after(bar);
        return bar;
    }

    const myList = memo(kind => token().then(t => vega(kind === 'hold' ? 'patrons/me/holds?placedHoldIds=' : 'patrons/me/checkouts', 1, t)));

    function renderAuckland() {
        const show = (bar, groupId, exact) => bar && queue(() => alDetail(groupId)).then(g => readarrChips(bar, alInfo(g), exact)).catch(() => bar.remove());

        // search results: titles link to the format group
        for (const a of document.querySelectorAll('a[href*="/search/card?id="][href*="entityType=FormatGroup"]')) {
            const head = a.closest('h1, h2, h3, h4, h5');
            const id = new URL(a.href).searchParams.get('id');
            if (head) show(barFor(head, id), id);
        }
        // detail page has the title without a link
        const title = document.querySelector('app-format-group-card-header h2.title');
        const id = new URLSearchParams(location.search).get('id');
        if (title && id) show(barFor(title, id), id, true); // one book, so look it up exactly

        // saved lists: cards show title and author, enough to match
        for (const t of document.querySelectorAll('[data-automation-id="bookshelf-item-card-title"]')) {
            const by = t.closest('[data-automation-id="bookshelf-item-card"]')?.querySelector('[data-automation-id="bookshelf-item-card-author-link"]');
            const title = alTitle(t.textContent);
            const bar = title && barFor(by || t, title);
            if (bar) readarrChips(bar, {title, author: alAuthor(by?.textContent)});
        }

        // account portal: holds and checkouts only know their own ids, the lists map them to format groups
        for (const t of document.querySelectorAll('[data-automation-id^="hold-item-title-"], [data-automation-id^="checkout-item-title-"]')) {
            const [, kind, itemId] = t.dataset.automationId.match(/^(hold|checkout)-item-title-(\d+)$/) || [];
            const bar = kind && barFor(t, t.dataset.automationId);
            if (bar) myList(kind).then(list => show(bar, list.find(x => String(x.id) === itemId).resource.id)).catch(() => bar.remove());
        }
    }

    // ---------- start ----------

    document.head.append(el('style', {textContent: CSS}));
    GM_registerMenuCommand('Settings', settingsDialog);
    GM_registerMenuCommand('Forget Auckland login', () => GM_deleteValue('al'));
    GM_registerMenuCommand('Refresh Readarr library cache', () => { cfg().instances.forEach(dropLibrary); GM_deleteValue('alias'); location.reload(); });

    // all three sites are single page apps, so keep checking after changes
    let timer;
    if (location.origin === AL) { mirrorTokens(); setInterval(mirrorTokens, 60000); }
    const tick = GR || HC ? () => { renderBook(); renderLists(); } : renderAuckland;
    new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(tick, 300); }).observe(document.body, {childList: true, subtree: true});
    tick();
})();
