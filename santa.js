const SANTA_KEY = 'gdl-hadath-noel';

function santaEncode(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  const key = new TextEncoder().encode(SANTA_KEY);
  let bin = '';
  bytes.forEach((b, i) => { bin += String.fromCharCode(b ^ key[i % key.length] ^ (i * 11 & 255)); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function santaDecode(str) {
  try {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
    const key = new TextEncoder().encode(SANTA_KEY);
    const bytes = Uint8Array.from(bin, (c, i) => c.charCodeAt(0) ^ key[i % key.length] ^ (i * 11 & 255));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (e) {
    return null;
  }
}

function makeSnow(target, count) {
  const box = document.createElement('div');
  box.className = 'snow';
  box.setAttribute('aria-hidden', 'true');
  let html = '';
  for (let i = 0; i < count; i++) {
    const s = 2 + Math.random() * 4;
    html += '<i style="left:' + (Math.random() * 100) + '%;width:' + s + 'px;height:' + s + 'px;--dx:' + (Math.random() * 60 - 30) + 'px;animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:-' + (Math.random() * 19) + 's"></i>';
  }
  box.innerHTML = html;
  target.prepend(box);
}

function makeOrnaments(target, side) {
  const left = [['3%', 30, 16, '#ED1C24', '0s'], ['9%', 64, 22, '#E5D400', '-1.2s'], ['15%', 22, 13, '#69C2ED', '-2.4s']];
  const right = [['84%', 26, 14, '#EF569F', '-.6s'], ['90%', 66, 24, '#009F50', '-1.8s'], ['96%', 36, 16, '#ED1C24', '-3s']];
  const list = side === 'right' ? right.concat([['76%', 48, 18, '#E5D400', '-2s'], ['70%', 22, 12, '#69C2ED', '-.9s']]) : left.concat(right);
  const box = document.createElement('div');
  box.className = 'ornaments';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = list.map(o => '<span class="orn" style="left:' + o[0] + ';margin-left:-' + (o[2] / 2) + 'px;--h:' + o[1] + 'px;--s:' + o[2] + 'px;--c:' + o[3] + ';animation-delay:' + o[4] + '"><b></b></span>').join('');
  target.prepend(box);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
}

const AVATAR_COLORS = ['#184898', '#4F75B3', '#009F50', '#004C28', '#ED1C24', '#7F0814', '#EF569F', '#2E9FD6'];
function avatar(name) {
  const ini = name.split(' ').filter(Boolean).map(s => s[0]).slice(0, 2).join('').toUpperCase();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % AVATAR_COLORS.length;
  return '<span class="avatar" style="background:' + AVATAR_COLORS[h] + '">' + escapeHtml(ini) + '</span>';
}
