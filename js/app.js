// LinkHub — lógica e interações da aplicação.
const links = [['Instagram', 'https://www.instagram.com/', '◎'], ['WhatsApp', 'https://www.whatsapp.com/', '◉'], ['GitHub', 'https://github.com/', '⌘'], ['LinkedIn', 'https://www.linkedin.com/', 'in']];
let count = Number(localStorage.getItem('lh-clicks') || 0);
const total = document.querySelector('#total');
total.textContent = count;
for (const [name, url, icon] of links) {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = url;
    if (url.startsWith('https')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    }
    a.textContent = icon + '  ' + name;
    const arrow = document.createElement('span');
    arrow.textContent = '↗';
    a.append(arrow);
    a.onclick = () => {
        localStorage.setItem('lh-clicks', ++count);
        total.textContent = count;
    };
    document.querySelector('#links').append(a);
}
const theme = document.querySelector('#theme');
document.body.classList.toggle('light', localStorage.getItem('lh-theme') === 'light');
theme.onclick = () => {
    document.body.classList.toggle('light');
    localStorage.setItem('lh-theme', document.body.classList.contains('light') ? 'light' : 'dark');
};
document.querySelector('#share').onclick = async () => {
    try {
        if (navigator.share)
            await navigator.share({
                title: 'LinkHub', url: location.href
            });
        else {
            await navigator.clipboard.writeText(location.href);
            document.querySelector('#status').textContent = 'Link copiado!';
        }
    }
    catch {
        document.querySelector('#status').textContent = 'Compartilhe o endereço na barra do navegador.';
    }
};
document.querySelector('#qr').onclick = () => {
    const box = document.querySelector('#qrbox');
    box.hidden = !box.hidden;
    if (!box.hidden)
        document.querySelector('#qrimage').src = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(location.href);
};
