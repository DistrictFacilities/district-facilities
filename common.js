/* Shared helpers for the District Church facilities checklist. */
(function () {
  'use strict';

  // ------------------------------------------------------------ DOM
  function h(tag, props) {
    var el = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'value') el.value = v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    add(el, Array.prototype.slice.call(arguments, 2));
    return el;
  }
  // append() turns arrays into text, so flatten and skip null ourselves.
  function add(el, kids) {
    (kids || []).forEach(function (k) {
      if (k == null || k === false) return;
      if (Array.isArray(k)) return add(el, k);
      el.appendChild(k.nodeType ? k : document.createTextNode(String(k)));
    });
    return el;
  }
  function fill(el) { el.textContent = ''; return add(el, Array.prototype.slice.call(arguments, 1)); }
  function $(sel) { return document.querySelector(sel); }

  // ------------------------------------------------------------ dates
  function dayNum(ymd) { var p = ymd.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]) / 86400000; }
  function fromNum(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function fmtDate(ymd, withYear) {
    if (!ymd) return '';
    var d = new Date(dayNum(ymd) * 86400000);
    var o = { month: 'short', day: 'numeric', timeZone: 'UTC' };
    if (withYear) o.year = 'numeric';
    return d.toLocaleDateString('en-US', o);
  }
  function ago(ymd, today) {
    var n = dayNum(today) - dayNum(ymd);
    if (n === 0) return 'today';
    if (n === 1) return 'yesterday';
    if (n < 0) return 'in ' + (-n) + ' days';
    if (n < 60) return n + ' days ago';
    return Math.round(n / 30.4) + ' months ago';
  }
  function everyLabel(n) {
    return ({ 7: 'Weekly', 14: 'Every 2 weeks', 30: 'Monthly', 60: 'Every 2 months', 90: 'Every 90 days', 91: 'Quarterly',
              182: 'Every 6 months', 365: 'Yearly', 730: 'Every 2 years' })[n] || ('Every ' + n + ' days');
  }
  var EVERY_CHOICES = [7, 14, 30, 60, 90, 91, 182, 365, 730];

  /**
   * Due rules (Code.gs > dueInfo_ uses the same ones):
   *  - no record yet           -> 'new'  (counts as due, never overdue), unless a start date is set
   *  - days left <= every/10   -> 'due'  (weekly: on day 7; monthly: 3 days early; yearly: ~5 weeks early)
   *  - more than every/10 late -> 'overdue' (weekly: day 9+)
   */
  var startDate = '';
  function setStart(d) { startDate = /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d : ''; }
  function taskStatus(every, st, today) {
    if (!st || !st.d) {
      // Optional start date (Setup > Tools): checks with no record count from that day instead of all being due.
      if (!startDate || dayNum(startDate) > dayNum(today)) return { k: 'new', left: 0, next: null };
      st = { d: startDate };
    }
    var left = every - (dayNum(today) - dayNum(st.d));
    var win = Math.floor(every / 10);
    var next = fromNum(dayNum(st.d) + every);
    if (left < -Math.max(1, win)) return { k: 'overdue', left: left, next: next };
    if (left <= win) return { k: 'due', left: left, next: next };
    return { k: 'ok', left: left, next: next };
  }
  function isDue(s) { return s.k === 'due' || s.k === 'overdue' || s.k === 'new'; }

  /** Every task in a room, in display order: room-type checks first, then each piece of equipment. */
  function roomTasks(cfg, room) {
    var groups = [], type = null;
    (cfg.types || []).forEach(function (t) { if (t.id === room.type) type = t; });
    if (type) {
      var list = type.tasks.filter(function (t) { return (room.skip || []).indexOf(t.id) < 0; })
        .map(function (t) { return { id: room.id + '~' + t.id, name: t.name, every: t.every, note: t.note }; });
      if (list.length) groups.push({ key: 'room', name: 'Room checks', sub: type.name, tasks: list });
    }
    (room.assets || []).forEach(function (a) {
      groups.push({ key: a.id, name: a.name, details: a.details, tasks: a.tasks.map(function (t) {
        return { id: t.id, name: t.name, every: t.every, note: t.note };
      }) });
    });
    return groups;
  }
  function eachRoom(cfg, fn) {
    (cfg.buildings || []).forEach(function (b) { b.floors.forEach(function (f) { f.rooms.forEach(function (r) { fn(r, f, b); }); }); });
  }
  function counts(cfg, rooms, state, today) {
    var c = { overdue: 0, due: 0, fresh: 0, total: 0 };
    rooms.forEach(function (r) {
      roomTasks(cfg, r).forEach(function (g) { g.tasks.forEach(function (t) {
        var s = taskStatus(t.every, state[t.id], today);
        c.total++;
        if (s.k === 'overdue') c.overdue++; else if (s.k === 'due') c.due++; else if (s.k === 'new') c.fresh++;
      }); });
    });
    return c;
  }

  // ------------------------------------------------------------ API
  var PW_KEY = 'tdcFacilitiesPw';
  function pw() { try { return localStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function setPw(v) { try { if (v) localStorage.setItem(PW_KEY, v); else localStorage.removeItem(PW_KEY); } catch (e) {} }

  function scriptUrl() {
    var u = window.APP_URL || '';
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(u)) {
      throw { error: 'no_url', message: 'config.js does not have the Web App address yet. See SETUP.md step 4.' };
    }
    return u;
  }

  var chain = Promise.resolve();
  /** POST as plain text (no JSON content-type) so the browser skips the CORS preflight Apps Script can't answer.
   *  Calls run one after another so quick taps save in order. */
  function post(action, data) {
    var run = function () {
      var body = Object.assign({ action: action, pw: pw() }, data || {});
      var url;
      try { url = scriptUrl(); } catch (e) { return Promise.reject(e); }
      return fetch(url, { method: 'POST', body: JSON.stringify(body) })
        .then(function (r) { return r.json(); }, function () { throw { error: 'offline', message: 'Could not reach the server. Check your signal and try again.' }; })
        .then(function (res) {
          if (!res || !res.ok) {
            if (res && res.error === 'bad_pw') { setPw(''); showLogin(); }
            throw res || { error: 'server', message: 'Unexpected reply from the server.' };
          }
          return res;
        });
    };
    var p = chain.then(run, run);
    chain = p.catch(function () {});
    return p;
  }

  // ------------------------------------------------------------ login
  var onLoggedIn = null;
  function requireLogin(cb) {
    onLoggedIn = cb;
    if (pw()) cb(); else showLogin();
  }
  function showLogin() {
    if ($('#login')) return;
    var input = h('input', { type: 'password', autocomplete: 'current-password', placeholder: 'Password', class: 'input' });
    var msg = h('p', { class: 'login-msg' });
    var btn = h('button', { class: 'btn btn-primary btn-block', type: 'submit' }, 'Sign in');
    var form = h('form', { class: 'login-card', onsubmit: function (e) {
      e.preventDefault();
      if (!input.value) return;
      btn.disabled = true; msg.textContent = '';
      setPw(input.value);
      post('login').then(function () {
        var el = $('#login'); if (el) el.remove();
        if (onLoggedIn) onLoggedIn();
      }, function (err) {
        btn.disabled = false;
        if (err.error !== 'bad_pw') setPw('');
        msg.textContent = err.message || 'Could not sign in.';
      });
    } },
      h('img', { src: 'logo-white.png', alt: '', class: 'login-logo' }),
      h('h1', null, 'District Facilities'),
      h('p', { class: 'muted-light' }, 'Maintenance checklist'),
      input, btn, msg);
    document.body.appendChild(h('div', { id: 'login', class: 'login' }, form));
    setTimeout(function () { input.focus(); }, 50);
  }
  function signOut() { setPw(''); location.reload(); }

  // ------------------------------------------------------------ UI bits
  var toastTimer;
  function toast(text, kind) {
    var t = $('#toast') || document.body.appendChild(h('div', { id: 'toast', class: 'toast' }));
    t.className = 'toast show ' + (kind || '');
    t.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = 'toast'; }, kind === 'error' ? 5000 : 2200);
  }
  function errMsg(err) { return (err && err.message) || 'Something went wrong.'; }

  /** Bottom sheet / dialog. Returns {close}. */
  function sheet(title, body, actions) {
    var back = h('div', { class: 'sheet-back', onclick: function (e) { if (e.target === back) close(); } });
    var box = h('div', { class: 'sheet', role: 'dialog', 'aria-label': title },
      h('div', { class: 'sheet-head' }, h('h2', null, title), h('button', { class: 'icon-btn', 'aria-label': 'Close', onclick: function () { close(); } }, '✕')),
      h('div', { class: 'sheet-body' }, body),
      actions ? h('div', { class: 'sheet-actions' }, actions) : null);
    back.appendChild(box);
    document.body.appendChild(back);
    document.body.classList.add('noscroll');
    function close() { back.remove(); if (!document.querySelector('.sheet-back')) document.body.classList.remove('noscroll'); }
    return { close: close, el: box };
  }
  function confirmBox(title, text, okLabel, danger) {
    return new Promise(function (resolve) {
      var s = sheet(title, h('p', null, text), [
        h('button', { class: 'btn', onclick: function () { s.close(); resolve(false); } }, 'Cancel'),
        h('button', { class: 'btn ' + (danger ? 'btn-danger' : 'btn-primary'), onclick: function () { s.close(); resolve(true); } }, okLabel || 'OK')
      ]);
    });
  }

  // ------------------------------------------------------------ photos
  /** Shrinks a photo in the browser (max 1400 px, JPEG 0.85) and uploads it. Resolves to the Drive file id. */
  function uploadPhoto(file) {
    return new Promise(function (resolve, reject) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(1, 1400 / Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        var data = c.toDataURL('image/jpeg', 0.85).split(',')[1];
        post('upload', { name: 'issue', mime: 'image/jpeg', data: data }).then(function (r) { resolve(r.id); }, reject);
      };
      img.onerror = function () { reject({ message: 'That file could not be read as a photo.' }); };
      img.src = url;
    });
  }
  /** Drive image with fallbacks: two fast (unofficial) Google URLs, then the script's own endpoint. */
  function driveImg(id, cls) {
    var img = h('img', { class: cls || '', alt: 'Issue photo', loading: 'lazy' });
    var tries = ['https://lh3.googleusercontent.com/d/' + id + '=w1200', 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1200'];
    var i = 0;
    function next() {
      if (i < tries.length) { img.src = tries[i++]; return; }
      img.onerror = null;
      fetch(scriptUrl() + '?action=image&id=' + encodeURIComponent(id)).then(function (r) { return r.json(); }).then(function (r) {
        if (r.ok) img.src = 'data:' + r.mime + ';base64,' + r.data;
      }).catch(function () {});
    }
    img.onerror = next;
    next();
    img.addEventListener('click', function () { if (img.src) window.open(img.src, '_blank'); });
    return img;
  }
  function photoPicker(list) {
    // list: array that receives uploaded ids
    var thumbs = h('div', { class: 'thumbs' });
    var input = h('input', { type: 'file', accept: 'image/*', capture: 'environment', class: 'hidden', onchange: function () {
      var f = input.files && input.files[0]; if (!f) return;
      var ph = h('div', { class: 'thumb thumb-loading' }, 'Uploading…');
      thumbs.appendChild(ph);
      uploadPhoto(f).then(function (id) { list.push(id); ph.replaceWith(driveImg(id, 'thumb')); },
        function (err) { ph.remove(); toast(errMsg(err), 'error'); });
      input.value = '';
    } });
    return h('div', { class: 'photo-pick' }, thumbs,
      h('button', { type: 'button', class: 'btn btn-small', onclick: function () { input.click(); } }, '📷 Add photo'), input);
  }

  // ------------------------------------------------------------ guides
  function guidesOf(cfg) { return cfg && Array.isArray(cfg.guides) ? cfg.guides : (window.DEFAULT_GUIDES || []); }
  /** **bold** and [text](https://url) inside a line. */
  function inline(text) {
    var out = [], re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push(m[1] ? h('b', null, m[1]) : h('a', { href: m[3], target: '_blank', rel: 'noopener' }, m[2]));
      last = re.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  /** Turns guide text into sections; steps can be ticked off (kept for this browser tab only). */
  function renderGuide(g) {
    var key = 'tdcGuide_' + g.id, ticks = {};
    try { ticks = JSON.parse(sessionStorage.getItem(key) || '{}'); } catch (e) {}
    var save = function () { try { sessionStorage.setItem(key, JSON.stringify(ticks)); } catch (e) {} };
    var sections = [], cur = null, n = 0;
    String(g.text || '').split('\n').forEach(function (raw) {
      var line = raw.replace(/\s+$/, '');
      if (!line.trim()) return;
      if (/^##\s+/.test(line)) { cur = { title: line.replace(/^##\s+/, ''), items: [] }; sections.push(cur); return; }
      if (!cur) { cur = { title: '', items: [] }; sections.push(cur); }
      var m = /^([-!?>])\s+(.*)$/.exec(line);
      cur.items.push(m ? { kind: m[1], text: m[2], n: m[1] === '-' ? n++ : -1 } : { kind: 'p', text: line, n: -1 });
    });
    return sections.map(function (sec) {
      var steps = sec.items.filter(function (i) { return i.kind === '-'; });
      var count = h('span', { class: 'gd-count' });
      function upd() { var d = steps.filter(function (i) { return ticks[i.n]; }).length; count.textContent = steps.length ? d + ' / ' + steps.length : ''; }
      var body = sec.items.map(function (it) {
        if (it.kind === '-') {
          var row = h('label', { class: 'gd-step' + (ticks[it.n] ? ' done' : '') },
            h('input', { type: 'checkbox', checked: !!ticks[it.n], onchange: function (e) {
              if (e.target.checked) ticks[it.n] = 1; else delete ticks[it.n];
              row.classList.toggle('done', e.target.checked); save(); upd();
            } }), h('span', null, inline(it.text)));
          return row;
        }
        var cls = { '!': 'gd-warn', '?': 'gd-confirm', '>': 'gd-tip', p: 'gd-p' }[it.kind];
        var label = { '!': '⚠ ', '?': 'Confirm: ', '>': 'Tip: ' }[it.kind] || '';
        return h('div', { class: cls }, label ? h('b', null, label) : null, inline(it.text));
      });
      upd();
      return h('div', { class: 'card gd-sec' }, sec.title ? h('div', { class: 'gd-head' }, h('b', null, sec.title), count) : null, h('div', { class: 'gd-body' }, body));
    });
  }
  function clearGuideTicks(g) { try { sessionStorage.removeItem('tdcGuide_' + g.id); } catch (e) {} }

  // ------------------------------------------------------------ projects
  var PSTATUS = ['To do', 'In progress', 'Done'];
  function isReminder(p, today) { return p.status !== 'Done' && p.remindAfter && p.remindAfter <= today; }
  function projectSort(today) {
    return function (a, b) {
      var ra = isReminder(a, today) ? 0 : 1, rb = isReminder(b, today) ? 0 : 1;
      var sa = PSTATUS.indexOf(a.status), sb = PSTATUS.indexOf(b.status);
      return ra - rb || (sb === 1) - (sa === 1) || a.id - b.id;
    };
  }
  /** One project card. opts: {today, onChange(project), showLocation, roomLink} */
  function projectCard(p, opts) {
    var rem = isReminder(p, opts.today);
    var acts = [];
    if (p.status === 'To do') acts.push(h('button', { class: 'btn btn-small', onclick: function () { upd({ status: 'In progress' }, 'Started'); } }, '▶ Start'));
    if (p.status !== 'Done') acts.push(h('button', { class: 'btn btn-small btn-ok', onclick: function () { doneSheet(); } }, '✓ Done'));
    if (p.status === 'Done') acts.push(h('button', { class: 'btn btn-small', onclick: function () { upd({ status: 'To do' }, 'Reopened'); } }, 'Reopen'));
    acts.push(h('button', { class: 'btn btn-small', onclick: function () { noteSheet(); } }, 'Note / photo'));
    acts.push(h('button', { class: 'btn btn-small', onclick: function () { projectEditor({ cfg: opts.cfg, project: p }).then(function (np) { if (np) opts.onChange(np); }); } }, 'Edit'));
    function upd(changes, msg) {
      return post('projectUpdate', Object.assign({ id: p.id }, changes)).then(function (r) { if (msg) toast(msg); opts.onChange(r.project); },
        function (err) { toast(errMsg(err), 'error'); });
    }
    function doneSheet() {
      var note = h('input', { class: 'input', placeholder: 'What was done? (optional)' });
      var photos = [];
      var s = sheet('Mark project done?', [h('p', null, p.title), note, photoPicker(photos)], [
        h('button', { class: 'btn', onclick: function () { s.close(); } }, 'Cancel'),
        h('button', { class: 'btn btn-ok', onclick: function () { s.close(); upd({ status: 'Done', note: note.value.trim(), photos: photos }, '✓ Project done'); } }, '✓ Done')]);
    }
    function noteSheet() {
      var note = h('textarea', { placeholder: 'Progress, materials bought, measurements…' }), photos = [];
      var s = sheet('Add to project #' + p.id, [note, photoPicker(photos)], [
        h('button', { class: 'btn', onclick: function () { s.close(); } }, 'Cancel'),
        h('button', { class: 'btn btn-primary', onclick: function () {
          s.close(); if (note.value.trim() || photos.length) upd({ note: note.value.trim(), photos: photos }, 'Saved');
        } }, 'Save')]);
    }
    var cls = p.status === 'Done' ? 'p-done' : p.status === 'In progress' ? 'p-prog' : '';
    return h('div', { class: 'proj ' + cls, id: 'project-' + p.id },
      h('div', { class: 'ihead' },
        h('span', { class: 'inum' }, 'P' + p.id),
        h('span', { class: 'iloc' }, p.title),
        h('span', { class: 'badge ' + (p.status === 'Done' ? 'ok' : p.status === 'In progress' ? 'prog' : 'new') }, p.status),
        rem ? h('span', { class: 'badge gold' }, '🔔 Reminder') : null),
      opts.showLocation !== false ? h('div', { class: 'imeta' },
        opts.roomLink && p.roomId ? h('a', { href: 'index.html#r=' + encodeURIComponent(p.roomId) }, p.location || p.building) : (p.location || p.building || 'General'),
        p.item ? ' · ' + p.item : '') : (p.item ? h('div', { class: 'imeta' }, p.item) : null),
      p.details ? h('div', { class: 'iprob' }, p.details) : null,
      h('div', { class: 'imeta' }, ['Added ' + fmtDate(p.created, true),
        p.cost ? 'Materials / cost: ' + p.cost : '',
        p.remindAfter && p.status !== 'Done' ? (rem ? 'Reminder since ' : 'Reminder on ') + fmtDate(p.remindAfter, true) : '',
        p.completed ? 'Done ' + fmtDate(p.completed, true) : ''].filter(Boolean).join(' · ')),
      p.photos && p.photos.length ? h('div', { class: 'thumbs', style: { marginTop: '8px' } }, p.photos.map(function (id) { return driveImg(id, 'thumb'); })) : null,
      p.updates ? h('div', { class: 'iupd' }, p.updates) : null,
      h('div', { class: 'iacts' }, acts));
  }
  /** Add or edit a project. opts: {cfg, project?, roomId?}. Resolves to the saved project, or null. */
  function projectEditor(opts) {
    return new Promise(function (resolve) {
      var p = opts.project || {}, cfg = opts.cfg, editing = !!opts.project;
      var roomId = p.roomId || opts.roomId || '';
      var rooms = []; eachRoom(cfg, function (r, f, b) { rooms.push({ r: r, f: f, b: b }); });
      var roomSel = h('select', { disabled: editing });
      var itemSel = h('select');
      if (!opts.roomId || editing) {
        roomSel.appendChild(h('option', { value: '' }, '— choose a location —'));
        cfg.buildings.forEach(function (b) {
          roomSel.appendChild(h('optgroup', { label: b.name }, rooms.filter(function (x) { return x.b === b; }).map(function (x) {
            return h('option', { value: x.r.id, selected: x.r.id === roomId }, x.r.name);
          })));
        });
      }
      function fillItems() {
        var x = rooms.filter(function (y) { return y.r.id === (roomSel.value || roomId); })[0];
        fill(itemSel, h('option', { value: '' }, 'Whole location'),
          x ? x.r.assets.map(function (a) { return h('option', { value: a.id, selected: a.id === p.itemId }, a.name); }) : null);
      }
      roomSel.onchange = fillItems; fillItems();
      var title = h('input', { class: 'input', value: p.title || '', placeholder: 'e.g. Add 1/2 in. grille wire over return' });
      var details = h('textarea', { placeholder: 'What and why. Sizes, which units, anything you\'ll need to remember.' }, p.details || '');
      var cost = h('input', { class: 'input', value: p.cost || '', placeholder: 'e.g. 1/2 in. hardware cloth, 2 rolls, ~$40' });
      var remind = h('input', { class: 'input', type: 'date', value: p.remindAfter || '', style: { maxWidth: '200px' } });
      var photos = [];
      var here = opts.roomId && !editing ? rooms.filter(function (y) { return y.r.id === opts.roomId; })[0] : null;
      var s = sheet(editing ? 'Edit project P' + p.id : 'New project', [
        here ? h('p', { class: 'muted' }, here.r.name + ' · ' + here.b.name) : [h('label', { class: 'lbl', style: { marginTop: 0 } }, 'Location'), roomSel],
        h('label', { class: 'lbl' }, 'Equipment / item'), itemSel,
        h('label', { class: 'lbl' }, 'Project'), title,
        h('label', { class: 'lbl' }, 'Details'), details,
        h('label', { class: 'lbl' }, 'Materials / estimated cost (optional)'), cost,
        h('label', { class: 'lbl' }, 'Remind me after (optional)'),
        h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center' } }, remind,
          h('button', { type: 'button', class: 'btn-link', onclick: function () { remind.value = ''; } }, 'Clear')),
        h('p', { class: 'small muted' }, 'Projects never become overdue. A reminder just puts it at the top of the list and in the Monday email from that date on.'),
        editing ? null : [h('label', { class: 'lbl' }, 'Photo (optional)'), photoPicker(photos)]
      ], [
        h('button', { class: 'btn', onclick: function () { s.close(); resolve(null); } }, 'Cancel'),
        h('button', { class: 'btn btn-primary', onclick: function (e) {
          var rid = editing ? p.roomId : (opts.roomId || roomSel.value);
          if (!title.value.trim()) { title.focus(); toast('Give the project a short name', 'error'); return; }
          if (!editing && !rid) { toast('Choose a location', 'error'); return; }
          e.target.disabled = true;
          var data = { title: title.value.trim(), details: details.value.trim(), cost: cost.value.trim(), remindAfter: remind.value || '', itemId: itemSel.value };
          (editing ? post('projectUpdate', Object.assign({ id: p.id }, data)) : post('projectNew', Object.assign({ roomId: rid, photos: photos }, data)))
            .then(function (r) { s.close(); toast(editing ? 'Saved' : 'Project P' + r.project.id + ' added'); resolve(r.project); },
                  function (err) { e.target.disabled = false; toast(errMsg(err), 'error'); });
        } }, editing ? 'Save' : 'Add project')
      ]);
    });
  }

  window.App = {
    h: h, fill: fill, $: $, dayNum: dayNum, fromNum: fromNum, fmtDate: fmtDate, ago: ago, everyLabel: everyLabel, EVERY_CHOICES: EVERY_CHOICES,
    taskStatus: taskStatus, setStart: setStart, isDue: isDue, roomTasks: roomTasks, eachRoom: eachRoom, counts: counts,
    post: post, requireLogin: requireLogin, signOut: signOut, toast: toast, errMsg: errMsg, sheet: sheet, confirmBox: confirmBox,
    uploadPhoto: uploadPhoto, driveImg: driveImg, photoPicker: photoPicker,
    guidesOf: guidesOf, renderGuide: renderGuide, clearGuideTicks: clearGuideTicks,
    PSTATUS: PSTATUS, isReminder: isReminder, projectSort: projectSort, projectCard: projectCard, projectEditor: projectEditor
  };
})();
