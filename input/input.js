'use strict';

const messages = {
  fr: {
    fields: ['Vidéo', 'Liste M3U ou JSON', 'Serveur', 'Service', 'Extension ZIP', 'Dépôt', 'Favori web'],
    scan: 'Sur la TV, sélectionnez le téléphone à côté du champ, puis scannez le QR code avec votre appareil photo.',
    send: 'Envoyer à la TV', label: 'Adresse', wait: 'Envoi en cours…',
    prompt: 'Le navigateur peut demander l’accès au réseau local.',
    privacy: 'StreamShare envoie l’adresse chiffrée uniquement à la TV dont vous avez scanné le QR code. Aucun autre appareil du réseau n’est recherché.',
    denied: 'Accès au réseau local bloqué. Vous pouvez l’autoriser dans les paramètres du site ou saisir l’adresse sur la TV.',
    unconfirmed: 'Envoi non confirmé. Vérifiez que le téléphone et la TV sont sur le même réseau. Si le QR code est encore affiché, réessayez ici.',
    retry: 'Réessayer l’envoi',
    compare: 'La TV affiche déjà un code ?',
    invalid: 'Vérifiez l’adresse et retirez les identifiants éventuels.',
    check: 'Comparez ce code et le domaine sur la TV. Si tout correspond, choisissez « Utiliser l’adresse » sur la TV.',
    compatible: 'Envoyer en mode compatible',
    fallback: 'Envoi non confirmé. Si le QR code est toujours sur la TV, essayez le mode compatible sans quitter cette page.',
    verify: 'Seule la TV peut confirmer la réception. Si elle affiche toujours le QR code, vérifiez le réseau local et essayez dans un nouvel onglet.',
    tab: 'Essayer dans un nouvel onglet',
  },
  en: {
    fields: ['Video', 'M3U or JSON playlist', 'Server', 'Service', 'Addon ZIP', 'Repository', 'Web bookmark'],
    scan: 'Select the phone beside the address on your TV, then scan the QR code with your camera.',
    send: 'Send to TV', label: 'Address', wait: 'Sending…',
    prompt: 'Your browser may ask for local network access.',
    privacy: 'StreamShare sends the encrypted address only to the TV whose QR code you scanned. It doesn’t search your network for other devices.',
    denied: 'Local network access is blocked. Allow it in site settings or enter the address on your TV.',
    unconfirmed: 'Delivery unconfirmed. Check that both devices are on the same network. If the QR code is still visible, try again here.',
    retry: 'Retry sending',
    compare: 'Already see a code on the TV?',
    invalid: 'Check the address and remove any embedded credentials.',
    check: 'Check this code and the domain on your TV. If both match, choose “Use address” on the TV.',
    compatible: 'Send in compatibility mode',
    fallback: 'Delivery unconfirmed. If the TV still shows the QR code, try compatibility mode on this page.',
    verify: 'Only the TV can confirm receipt. If it still shows the QR code, check your local network and try a new tab.',
    tab: 'Try in a new tab',
  },
  de: {
    fields: ['Video', 'M3U- oder JSON-Liste', 'Server', 'Dienst', 'Erweiterung als ZIP', 'Repository', 'Lesezeichen'],
    scan: 'Wählen Sie auf dem Fernseher das Telefon neben der Adresse und scannen Sie den QR-Code mit Ihrer Kamera.',
    send: 'An den Fernseher senden', label: 'Adresse', wait: 'Wird gesendet…',
    prompt: 'Der Browser fragt eventuell nach Zugriff auf das lokale Netzwerk.',
    privacy: 'StreamShare sendet die verschlüsselte Adresse nur an den Fernseher, dessen QR-Code Sie gescannt haben. Dabei sucht StreamShare nicht nach anderen Geräten im Netzwerk.',
    denied: 'Der Zugriff auf das lokale Netzwerk ist gesperrt. Erlauben Sie ihn in den Website-Einstellungen oder geben Sie die Adresse am Fernseher ein.',
    unconfirmed: 'Empfang nicht bestätigt. Beide Geräte müssen im selben Netzwerk sein. Ist der QR-Code noch sichtbar, versuchen Sie es hier erneut.',
    retry: 'Erneut senden',
    compare: 'Zeigt der Fernseher schon einen Code?',
    invalid: 'Prüfen Sie die Adresse und entfernen Sie ggf. die Anmeldedaten.',
    check: 'Vergleichen Sie Code und Domain am Fernseher. Stimmen beide überein, wählen Sie dort „Adresse einsetzen“.',
    compatible: 'Im Kompatibilitätsmodus senden',
    fallback: 'Empfang nicht bestätigt. Zeigt der Fernseher noch den QR-Code? Versuchen Sie den Kompatibilitätsmodus auf dieser Seite.',
    verify: 'Nur der Fernseher kann den Empfang bestätigen. Ist der QR-Code noch sichtbar, prüfen Sie das lokale Netzwerk und versuchen Sie es in einem neuen Tab.',
    tab: 'In neuem Tab versuchen',
  },
  es: {
    fields: ['Vídeo', 'Lista M3U o JSON', 'Servidor', 'Servicio', 'Extensión ZIP', 'Repositorio', 'Marcador web'],
    scan: 'Selecciona el teléfono junto a la dirección en la TV y escanea el código QR con la cámara.',
    send: 'Enviar a la TV', label: 'Dirección', wait: 'Enviando…',
    prompt: 'El navegador puede pedir acceso a la red local.',
    privacy: 'StreamShare envía la dirección cifrada solo a la TV cuyo código QR has escaneado. No busca otros dispositivos en la red.',
    denied: 'Acceso a la red local bloqueado. Permítelo en la configuración del sitio o escribe la dirección en la TV.',
    unconfirmed: 'Envío sin confirmar. Comprueba que ambos dispositivos estén en la misma red. Si aún ves el código QR, vuelve a intentarlo aquí.',
    retry: 'Volver a enviar',
    compare: '¿Ya ves un código en la TV?',
    invalid: 'Comprueba la dirección y elimina las credenciales si las hay.',
    check: 'Comprueba el código y el dominio en la TV. Si coinciden, elige «Usar dirección» en la TV.',
    compatible: 'Enviar en modo compatible',
    fallback: 'Envío sin confirmar. Si el código QR sigue en la TV, prueba el modo compatible en esta página.',
    verify: 'Solo la TV puede confirmar la recepción. Si sigue mostrando el código QR, comprueba la red local y prueba en otra pestaña.',
    tab: 'Probar en otra pestaña',
  },
  it: {
    fields: ['Video', 'Lista M3U o JSON', 'Server', 'Servizio', 'Estensione ZIP', 'Repository', 'Preferito web'],
    scan: 'Seleziona il telefono accanto all’indirizzo sulla TV e scansiona il codice QR con la fotocamera.',
    send: 'Invia alla TV', label: 'Indirizzo', wait: 'Invio…',
    prompt: 'Il browser potrebbe chiedere di accedere alla rete locale.',
    privacy: 'StreamShare invia l’indirizzo cifrato solo alla TV di cui hai scansionato il codice QR. Non cerca altri dispositivi sulla rete.',
    denied: 'Accesso alla rete locale bloccato. Consentilo nelle impostazioni del sito o inserisci l’indirizzo sulla TV.',
    unconfirmed: 'Invio non confermato. Verifica che i dispositivi siano sulla stessa rete. Se il codice QR è ancora visibile, riprova qui.',
    retry: 'Invia di nuovo',
    compare: 'La TV mostra già un codice?',
    invalid: 'Controlla l’indirizzo e rimuovi eventuali credenziali.',
    check: 'Verifica il codice e il dominio sulla TV. Se corrispondono, scegli «Usa indirizzo» sulla TV.',
    compatible: 'Invia in modalità compatibile',
    fallback: 'Invio non confermato. Se la TV mostra ancora il codice QR, prova la modalità compatibile su questa pagina.',
    verify: 'Solo la TV può confermare la ricezione. Se mostra ancora il codice QR, controlla la rete locale e prova in una nuova scheda.',
    tab: 'Prova in una nuova scheda',
  },
  pt: {
    fields: ['Vídeo', 'Lista M3U ou JSON', 'Servidor', 'Serviço', 'Extensão ZIP', 'Repositório', 'Favorito da web'],
    scan: 'Selecione o telefone junto ao endereço na TV e leia o código QR com a câmara.',
    send: 'Enviar para a TV', label: 'Endereço', wait: 'A enviar…',
    prompt: 'O navegador pode pedir acesso à rede local.',
    privacy: 'O StreamShare envia o endereço cifrado apenas para a TV cujo código QR leu. Não procura outros dispositivos na rede.',
    denied: 'Acesso à rede local bloqueado. Permita o acesso nas definições do site ou introduza o endereço na TV.',
    unconfirmed: 'Envio por confirmar. Verifique se os dispositivos estão na mesma rede. Se ainda vir o código QR, tente novamente aqui.',
    retry: 'Reenviar',
    compare: 'A TV já mostra um código?',
    invalid: 'Verifique o endereço e remova eventuais credenciais.',
    check: 'Verifique o código e o domínio na TV. Se coincidirem, escolha «Usar endereço» na TV.',
    compatible: 'Enviar em modo compatível',
    fallback: 'Envio por confirmar. Se a TV ainda mostrar o código QR, experimente o modo compatível nesta página.',
    verify: 'Só a TV pode confirmar a receção. Se ainda mostrar o código QR, verifique a rede local e experimente um novo separador.',
    tab: 'Tentar num novo separador',
  },
  ru: {
    fields: ['Видео', 'Список M3U или JSON', 'Сервер', 'Сервис', 'ZIP расширения', 'Репозиторий', 'Веб-закладка'],
    scan: 'Выберите телефон рядом с адресом на телевизоре и отсканируйте QR-код камерой.',
    send: 'Отправить на ТВ', label: 'Адрес', wait: 'Отправка…',
    prompt: 'Браузер может запросить доступ к локальной сети.',
    privacy: 'StreamShare отправляет зашифрованный адрес только на телевизор, QR-код которого вы отсканировали. Приложение не ищет другие устройства в сети.',
    denied: 'Доступ к локальной сети заблокирован. Разрешите его в настройках сайта или введите адрес на телевизоре.',
    unconfirmed: 'Доставка не подтверждена. Проверьте, что оба устройства в одной сети. Если QR-код ещё виден, повторите отправку здесь.',
    retry: 'Отправить ещё раз',
    compare: 'На телевизоре уже есть код?',
    invalid: 'Проверьте адрес и удалите из него учётные данные.',
    check: 'Сверьте код и домен на телевизоре. Если всё верно, выберите «Использовать адрес» на ТВ.',
    compatible: 'Отправить в режиме совместимости',
    fallback: 'Доставка не подтверждена. Если на телевизоре по-прежнему виден QR-код, попробуйте режим совместимости на этой странице.',
    verify: 'Только телевизор может подтвердить получение. Если он всё ещё показывает QR-код, проверьте локальную сеть и попробуйте открыть новую вкладку.',
    tab: 'Открыть в новой вкладке',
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
function sendForm(endpoint, packet, newTab) {
  const post = document.createElement('form');
  post.method = 'post';
  post.action = endpoint;
  // The TV responds with 204, leaving the comparison code on this page.
  post.target = newTab ? '_blank' : '_self';
  post.rel = 'noopener noreferrer';
  const data = document.createElement('input');
  data.type = 'hidden';
  data.name = 'p';
  data.value = packet;
  post.append(data);
  document.body.append(post);
  try { post.submit(); } finally { post.remove(); }
}

// Querying the permission does not open a prompt. Only a user-initiated POST contacts the TV.
async function localPermission() {
  try {
    return await navigator.permissions.query({ name: 'local-network' });
  } catch {
    return null;
  }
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
  const retry = byId('retry');
  const compare = byId('compare');
  const tab = byId('tab');
  const output = byId('code');
  send.textContent = t.send;
  retry.textContent = t.retry;
  compare.textContent = t.compare;
  tab.textContent = t.tab;

  let permission;
  const iPhone = /\biPhone\b/i.test(navigator.userAgent);
  let packet;
  let code;
  let active;
  let finished = false;
  const deadline = Date.now() + 120000;
  const expiry = setTimeout(expire, 120000);

  function hideActions() {
    retry.hidden = compare.hidden = tab.hidden = true;
  }

  function finish() {
    finished = true;
    clearTimeout(expiry);
    active?.abort();
    ticket.bytes.fill(0);
    packet = null;
    input.value = '';
    form.hidden = true;
    hideActions();
    if (permission) permission.onchange = null;
  }

  function expire() {
    finish();
    output.hidden = true;
    statusLine.textContent = t.scan;
  }

  function showCode() {
    finish();
    output.textContent = code;
    output.hidden = false;
    statusLine.textContent = t.check;
  }

  function updatePermission() {
    const state = permission?.state;
    const notice = state === 'denied' ? t.denied : state === 'granted' || (iPhone && !permission) ? '' : t.prompt;
    byId('privacy').textContent = notice ? notice + ' ' + t.privacy : t.privacy;
    if (finished || active || !packet || !output.hidden) return;
    statusLine.textContent = !permission ? t.fallback : state === 'denied' ? t.denied : t.unconfirmed;
    retry.textContent = permission ? t.retry : t.compatible;
    retry.hidden = false;
    compare.hidden = state === 'denied';
    tab.hidden = true;
  }

  updatePermission();
  const permissionCheck = localPermission().then(result => {
    if (finished) return;
    permission = result;
    if (permission) permission.onchange = updatePermission;
    updatePermission();
  });

  async function transmit(autoRetry = false) {
    if (finished || active || !packet) return;
    if (Date.now() >= deadline) return expire();
    hideActions();
    output.hidden = true;
    statusLine.textContent = t.wait;
    const controller = new AbortController();
    active = controller;
    // Leave time to read the browser prompt. Once granted, bound the network wait.
    const observed = permission;
    let timeout;
    function limitNetworkWait() {
      clearTimeout(timeout);
      if (observed?.state === 'prompt') return;
      timeout = setTimeout(() => controller.abort(), observed ? 12000 : 45000);
    }
    limitNetworkWait();
    observed?.addEventListener('change', limitNetworkWait);
    let received = false;
    try {
      const result = await fetch(ticket.endpoint, {
        method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error',
        targetAddressSpace: 'local', signal: controller.signal, body: new URLSearchParams({ p: packet }),
      });
      received = result.status === 204;
    } catch {
      // The reply may have been lost. The TV can accept the sealed packet only once.
    } finally {
      clearTimeout(timeout);
      observed?.removeEventListener('change', limitNetworkWait);
      active = null;
    }
    if (finished) return;
    if (received) return showCode();
    if (autoRetry && permission && permission.state !== 'denied') {
      // Some browsers report the new permission just after rejecting the first request.
      await new Promise(resolve => setTimeout(resolve, 400));
      if (finished) return;
      if (permission.state === 'granted') return transmit();
    }
    updatePermission();
  }

  // A browser without local-network permission support may block HTTPS → HTTP
  // fetch before sending anything. Keep the form submission on a user gesture.
  retry.onclick = () => permission ? transmit() : tryForm(false);
  compare.onclick = () => {
    if (finished || Date.now() >= deadline) return expire();
    compare.hidden = true;
    output.textContent = code;
    output.hidden = false;
    statusLine.textContent = t.check;
  };
  function tryForm(newTab) {
    if (finished || Date.now() >= deadline) return expire();
    if (!packet || active || permission) return;
    hideActions();
    output.textContent = code;
    output.hidden = false;
    statusLine.textContent = t.check + ' ' + t.verify;
    tab.hidden = newTab;
    try { sendForm(ticket.endpoint, packet, newTab); }
    catch { statusLine.textContent = t.unconfirmed; retry.hidden = false; }
  }
  tab.onclick = () => tryForm(true);

  form.onsubmit = async event => {
    event.preventDefault();
    if (finished || send.disabled) return;
    const address = input.value.trim();
    if (!valid(address, ticket.field)) {
      statusLine.textContent = t.invalid;
      statusLine.className = 'error';
      input.focus();
      return;
    }
    const firstPermission = !permission || permission.state === 'prompt';
    send.disabled = input.disabled = true;
    statusLine.className = '';
    statusLine.textContent = t.wait;
    code = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000);
    try {
      const sealed = await seal(ticket, address, code);
      if (iPhone) await permissionCheck;
      if (finished) return;
      packet = sealed;
    } catch {
      return expire();
    } finally { input.value = ''; }
    form.hidden = true;
    byId('title').textContent = new URL(address).hostname;
    // On iPhone, avoid a blocked fetch when local-network permissions are
    // unsupported. An explicit permission state always takes precedence.
    if (iPhone && !permission) return tryForm(false);
    await transmit(firstPermission);
  };
}

start(readTicket());
