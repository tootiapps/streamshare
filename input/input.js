'use strict';

const messages = {
  fr: {
    fields: ['Vidéo', 'Liste M3U ou JSON', 'Serveur', 'Service', 'Extension ZIP', 'Dépôt', 'Favori web'],
    scan: 'Sur la TV, sélectionnez le téléphone à côté du champ, puis scannez le QR code avec votre appareil photo.',
    send: 'Envoyer à la TV', label: 'Adresse', wait: 'Envoi en cours…',
    hint: 'Utilisez le même réseau que la TV. Autorisez l’accès au réseau local si demandé. Le QR code reste valable deux minutes.',
    invalid: 'Vérifiez l’adresse et retirez les identifiants éventuels.',
    check: 'Comparez ce code et le domaine sur la TV. Si tout correspond, choisissez « Utiliser l’adresse » sur la TV.',
    blocked: 'Si la TV n’affiche aucun code, vérifiez le réseau et les autorisations. Vous pouvez aussi envoyer le message chiffré dans un nouvel onglet, puis revenir ici.',
    retry: 'Essayer dans un nouvel onglet',
  },
  en: {
    fields: ['Video', 'M3U or JSON playlist', 'Server', 'Service', 'Addon ZIP', 'Repository', 'Web bookmark'],
    scan: 'Select the phone beside the address on your TV, then scan the QR code with your camera.',
    send: 'Send to TV', label: 'Address', wait: 'Sending…',
    hint: 'Use the same network as the TV. Allow local network access if prompted. The QR code is valid for two minutes.',
    invalid: 'Check the address and remove any embedded credentials.',
    check: 'Check this code and the domain on your TV. If both match, choose “Use address” on the TV.',
    blocked: 'If no code appears on your TV, check your network and permissions. You can also send the encrypted message in a new tab and return here.',
    retry: 'Try in a new tab',
  },
  de: {
    fields: ['Video', 'M3U- oder JSON-Liste', 'Server', 'Dienst', 'Erweiterung als ZIP', 'Repository', 'Lesezeichen'],
    scan: 'Wählen Sie auf dem Fernseher das Telefon neben der Adresse und scannen Sie den QR-Code mit Ihrer Kamera.',
    send: 'An den Fernseher senden', label: 'Adresse', wait: 'Wird gesendet…',
    hint: 'Nutzen Sie dasselbe Netzwerk wie der Fernseher. Erlauben Sie bei Bedarf den lokalen Netzwerkzugriff. Der QR-Code gilt zwei Minuten.',
    invalid: 'Prüfen Sie die Adresse und entfernen Sie ggf. die Anmeldedaten.',
    check: 'Vergleichen Sie Code und Domain am Fernseher. Stimmen beide überein, wählen Sie dort „Adresse einsetzen“.',
    blocked: 'Kein Code am Fernseher? Prüfen Sie Netzwerk und Berechtigungen. Sie können die verschlüsselte Nachricht auch in einem neuen Tab senden und hierher zurückkehren.',
    retry: 'In neuem Tab versuchen',
  },
  es: {
    fields: ['Vídeo', 'Lista M3U o JSON', 'Servidor', 'Servicio', 'Extensión ZIP', 'Repositorio', 'Marcador web'],
    scan: 'Selecciona el teléfono junto a la dirección en la TV y escanea el código QR con la cámara.',
    send: 'Enviar a la TV', label: 'Dirección', wait: 'Enviando…',
    hint: 'Usa la misma red que la TV. Permite el acceso a la red local si se solicita. El código QR dura dos minutos.',
    invalid: 'Comprueba la dirección y elimina las credenciales si las hay.',
    check: 'Comprueba el código y el dominio en la TV. Si coinciden, elige «Usar dirección» en la TV.',
    blocked: 'Si la TV no muestra el código, revisa la red y los permisos. También puedes enviar el mensaje cifrado en otra pestaña y volver aquí.',
    retry: 'Probar en otra pestaña',
  },
  it: {
    fields: ['Video', 'Lista M3U o JSON', 'Server', 'Servizio', 'Estensione ZIP', 'Repository', 'Preferito web'],
    scan: 'Seleziona il telefono accanto all’indirizzo sulla TV e scansiona il codice QR con la fotocamera.',
    send: 'Invia alla TV', label: 'Indirizzo', wait: 'Invio…',
    hint: 'Usa la stessa rete della TV. Consenti l’accesso alla rete locale se richiesto. Il codice QR è valido per due minuti.',
    invalid: 'Controlla l’indirizzo e rimuovi eventuali credenziali.',
    check: 'Verifica il codice e il dominio sulla TV. Se corrispondono, scegli «Usa indirizzo» sulla TV.',
    blocked: 'Se la TV non mostra il codice, verifica rete e autorizzazioni. Puoi anche inviare il messaggio cifrato in una nuova scheda e tornare qui.',
    retry: 'Prova in una nuova scheda',
  },
  pt: {
    fields: ['Vídeo', 'Lista M3U ou JSON', 'Servidor', 'Serviço', 'Extensão ZIP', 'Repositório', 'Favorito da web'],
    scan: 'Selecione o telefone junto ao endereço na TV e leia o código QR com a câmara.',
    send: 'Enviar para a TV', label: 'Endereço', wait: 'A enviar…',
    hint: 'Use a mesma rede da TV. Permita o acesso à rede local se solicitado. O código QR é válido por dois minutos.',
    invalid: 'Verifique o endereço e remova eventuais credenciais.',
    check: 'Verifique o código e o domínio na TV. Se coincidirem, escolha «Usar endereço» na TV.',
    blocked: 'Se a TV não mostrar o código, verifique a rede e as permissões. Também pode enviar a mensagem cifrada num novo separador e voltar aqui.',
    retry: 'Tentar num novo separador',
  },
  ru: {
    fields: ['Видео', 'Список M3U или JSON', 'Сервер', 'Сервис', 'ZIP расширения', 'Репозиторий', 'Веб-закладка'],
    scan: 'Выберите телефон рядом с адресом на телевизоре и отсканируйте QR-код камерой.',
    send: 'Отправить на ТВ', label: 'Адрес', wait: 'Отправка…',
    hint: 'Подключитесь к той же сети, что и телевизор. Разрешите доступ к локальной сети при запросе. QR-код действует две минуты.',
    invalid: 'Проверьте адрес и удалите из него учётные данные.',
    check: 'Сверьте код и домен на телевизоре. Если всё верно, выберите «Использовать адрес» на ТВ.',
    blocked: 'Если на ТВ нет кода, проверьте сеть и разрешения. Можно отправить зашифрованное сообщение в новой вкладке и вернуться сюда.',
    retry: 'Открыть в новой вкладке',
  },
};

const lang = navigator.language.split('-')[0];
const t = messages[lang] || messages.en;
document.documentElement.lang = messages[lang] ? lang : 'en';
const byId = id => document.getElementById(id);
const statusLine = byId('status');
const form = document.querySelector('form');
const input = byId('address');
const fields = ['video', 'playlist', 'server', 'service', 'zip', 'repository', 'bookmark'];

function readTicket() {
  const fragment = location.hash;
  history.replaceState(null, '', location.pathname);
  const match = /^#v2\/([\d.]{7,15}):(\d{4,5})\/([a-z]+)\/([\w-]{43})$/.exec(fragment);
  if (!match || !crypto.subtle || window.top !== window) return;
  const [, host, port, field, key] = match;
  const parts = host.split('.');
  if (parts.length !== 4 || parts.some(p => String(Number(p)) !== p || Number(p) > 255)) return;
  const [a, b] = parts.map(Number);
  if (!(a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168))) return;
  if (!fields.includes(field) || +port < 1024 || +port > 65535) return;
  const bytes = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/') + '='), c => c.charCodeAt(0));
  return { host, field, bytes, endpoint: 'http://' + host + ':' + port + '/v2/' + field };
}

function valid(address, field) {
  if (!/^https?:\/\//i.test(address) || /[\\\x00-\x1f\x7f-\x9f]/.test(address) || address.length > 2048) return false;
  let url;
  try { url = new URL(address); } catch { return false; }
  if (url.username || url.password) return false;
  if ((field === 'repository' || field === 'zip') && url.protocol !== 'https:') return false;
  return field !== 'repository' || !/[?#]/.test(address);
}

async function seal(ticket, address, code) {
  const utf8 = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', ticket.bytes, 'AES-GCM', false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const box = await crypto.subtle.encrypt({
    name: 'AES-GCM', iv, additionalData: utf8.encode(ticket.endpoint),
  }, key, utf8.encode(JSON.stringify({ address, code })));
  ticket.bytes.fill(0);
  return btoa(String.fromCharCode(...iv, ...new Uint8Array(box)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Only the sealed message is included in this separate, user-initiated form.
function sendInTab(endpoint, packet) {
  const post = document.createElement('form');
  post.method = 'post';
  post.action = endpoint;
  post.target = '_blank';
  post.rel = 'noopener noreferrer';
  const data = document.createElement('input');
  data.type = 'hidden';
  data.name = 'p';
  data.value = packet;
  post.append(data);
  document.body.append(post);
  post.submit();
  post.remove();
}

function start(ticket) {
  if (!ticket) {
    statusLine.textContent = t.scan;
    return;
  }
  byId('title').textContent = t.fields[fields.indexOf(ticket.field)];
  byId('target').hidden = form.hidden = false;
  byId('host').textContent = 'TV · ' + ticket.host;
  byId('label').textContent = t.label;
  if (['zip', 'repository'].includes(ticket.field)) byId('label').textContent += ' HTTPS';
  const send = byId('send');
  send.textContent = t.send;
  statusLine.textContent = t.hint;
  const expiry = setTimeout(() => {
    ticket.bytes.fill(0);
    form.hidden = byId('retry').hidden = true;
    input.value = '';
    statusLine.textContent = t.scan;
  }, 120000);

  form.onsubmit = async event => {
    event.preventDefault();
    if (send.disabled) return;
    const address = input.value.trim();
    if (!valid(address, ticket.field)) {
      statusLine.textContent = t.invalid;
      statusLine.className = 'error';
      input.focus();
      return;
    }
    clearTimeout(expiry);
    send.disabled = input.disabled = true;
    statusLine.className = '';
    statusLine.textContent = t.wait;
    const code = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000);
    let packet;
    try {
      packet = await seal(ticket, address, code);
    } catch {
      statusLine.textContent = t.scan;
      form.hidden = true;
      return;
    } finally { input.value = ''; }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const result = await fetch(ticket.endpoint, {
        method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error',
        targetAddressSpace: 'local', signal: controller.signal, body: new URLSearchParams({ p: packet }),
      });
      if (result.status !== 204) throw Error();
      statusLine.textContent = t.check;
    } catch {
      statusLine.textContent = t.check + ' ' + t.blocked;
      const retry = byId('retry');
      retry.hidden = false;
      retry.textContent = t.retry;
      retry.onclick = () => {
        retry.disabled = true;
        sendInTab(ticket.endpoint, packet);
      };
    } finally {
      clearTimeout(timeout);
      form.hidden = true;
      byId('title').textContent = new URL(address).hostname;
      byId('code').textContent = code;
      byId('code').hidden = false;
    }
  };
}

start(readTicket());
