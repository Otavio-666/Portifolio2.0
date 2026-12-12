const html = document.documentElement;
const botão = document.getElementById('btnTema');
 
function NovoTema(tema) {
    if (tema === 'dark') {
        botão.innerHTML = '<i class="bi bi-sun-fill"></i>';
        botão.setAttribute('aria-label', 'Modo claro');
    } else {
        botão.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
        botão.setAttribute('aria-label', 'Modo escuro');
    }
}
 
const temaInicial = localStorage.getItem('tema') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
 
html.setAttribute('data-bs-theme', temaInicial);
NovoTema(temaInicial);
 
botão.addEventListener('click', () => {
    const atual = html.getAttribute('data-bs-theme');
    const proximo = atual === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', proximo);
    localStorage.setItem('tema', proximo);
    NovoTema(proximo);
});