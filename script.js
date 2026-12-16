// Orçamentos pelo WhatsApp
const box = document.querySelector('dialog');
const produto = document.querySelector('#prod');
const quantidade = document.querySelector('#qty');

function ask(indice = 0) {
  produto.selectedIndex = indice;
  box.showModal();
}

document.querySelector('form').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const telefone = evento.submitter.value;
  const mensagem = `Olá, Junior Skeen! Gostaria de um orçamento. Produto: ${produto.value}. Quantidade: ${quantidade.value}. Quais são as cores e os tamanhos disponíveis?`;
  window.open('https://wa.me/55' + telefone + '?text=' + encodeURIComponent(mensagem), '_blank', 'noopener');
});
