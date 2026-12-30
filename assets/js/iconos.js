// Iconos de línea 24x24. En HTML estático: <i data-ico="lugar"></i>; en Alpine: x-html="ico('lugar')".
const ICONOS = {
  'bebidas-calientes': 'M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12.500 3v3',
  'bebidas-frias-y-frappes': 'M7 10h10l-1.300 11H8.300zM5.500 10h13M7 10a5 5 0 0 1 10 0M12 5V2',
  'jugos-y-batidos': 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 3v18M3 12h18M5.700 5.700l12.600 12.600M18.300 5.700 5.700 18.300',
  'comida-y-snacks': 'M4 10a8 6 0 0 1 16 0zM3 13.500h18M4 17h16v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z',
  'cocteles-y-otros': 'M4 4h16l-8 9zM12 13v8M8 21h8M14 4l3-3',
  buscar: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500 21 21',
  lugar: 'M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  hora: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2',
  delivery: 'M5.500 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM18.500 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8 17h5l4-6h-3M14 6h2.500l2 8.500M3 11h7v3M4 7h5v4',
  tienda: 'M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5',
  bolsa: 'M5 8h14l1 13H4zM8.500 8V6.500a3.500 3.500 0 0 1 7 0V8',
  otro: 'M4 5h16M4 12h16M4 19h16'
};
function ico(nombre) {
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONOS[nombre] || ICONOS.otro}"/></svg>`;
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-ico]').forEach(n => { n.innerHTML = ico(n.dataset.ico); });
});
