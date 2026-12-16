/**
 * RopaVecina · prototipo frontend
 * Un solo script para las tres páginas. Cada página indica cuál es en <body data-pagina="...">.
 */
{
  const LOGO = (tejado, puerta) => `
    <svg viewBox="-200 -210 400 370" aria-hidden="true">
      <path d="M 0 -150 C 0 -205 62 -205 62 -160 C 62 -128 20 -118 0 -98" fill="none" stroke="${tejado}" stroke-width="22" stroke-linecap="round"/>
      <path d="M -180 20 L 0 -98 L 180 20 Z" fill="none" stroke="${tejado}" stroke-width="24" stroke-linejoin="round"/>
      <path d="M -130 20 L -130 150 L 130 150 L 130 20" fill="none" stroke="${tejado}" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M -38 150 L -38 72 Q -38 50 -16 50 L 16 50 Q 38 50 38 72 L 38 150 Z" fill="${puerta}"/>
    </svg>`;

  // Escapa texto antes de meterlo en HTML (buena práctica frente a XSS)
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euros = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 });

  /* ---------- Ilustración de cada prenda (SVG generado según su tipo y color) ---------- */
  function prendaSVG(tipo, color) {
    const percha = `<path d="M100 24c0-13 15-13 15-3c0 7-9 9-15 15" fill="none" stroke="#7A6870" stroke-width="3" stroke-linecap="round"/>
      <path d="M68 58L100 36L132 58" fill="none" stroke="#7A6870" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const brillo = 'stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none"';
    const formas = {
      'vestido': `<path d="M86 54Q100 64 114 54L124 60L120 112L156 222Q100 236 44 222L80 112L76 60Z" fill="${color}"/>
        <path d="M80 112Q100 120 120 112" ${brillo}/>`,
      'vestido-largo': `<path d="M86 54Q100 64 114 54L124 60L120 112L150 246Q100 256 50 246L80 112L76 60Z" fill="${color}"/>
        <path d="M80 112Q100 120 120 112" ${brillo}/><path d="M112 150L126 244" ${brillo}/>`,
      'traje': `<path d="M84 54L54 68L44 204L64 206L66 120L68 210L132 210L134 120L136 206L156 204L146 68L116 54Z" fill="${color}"/>
        <path d="M84 54L100 124L116 54Z" fill="#fff" fill-opacity=".9"/><path d="M84 54L100 124L92 64Z M116 54L100 124L108 64Z" fill="#000" fill-opacity=".25"/>
        <circle cx="107" cy="150" r="3.5" fill="#000" fill-opacity=".35"/><circle cx="107" cy="178" r="3.5" fill="#000" fill-opacity=".35"/>`,
      'chaqueta': `<path d="M84 54L54 68L44 204L64 206L66 120L68 210L132 210L134 120L136 206L156 204L146 68L116 54Z" fill="${color}"/>
        <path d="M84 54L100 124L116 54Z" fill="#000" fill-opacity=".25"/><line x1="100" y1="124" x2="100" y2="210" stroke="#000" stroke-opacity=".25" stroke-width="2.5"/>
        <circle cx="107" cy="150" r="3.5" fill="#000" fill-opacity=".35"/><circle cx="107" cy="178" r="3.5" fill="#000" fill-opacity=".35"/>`,
      'camisa': `<path d="M86 54L58 66L48 146L62 148L66 98L68 204L132 204L134 98L138 148L152 146L142 66L114 54Z" fill="${color}" stroke="#d9d1cb" stroke-width="2"/>
        <path d="M86 54L100 70L114 54L106 50L94 50Z" fill="#fff" stroke="#d9d1cb" stroke-width="2"/>
        <line x1="100" y1="70" x2="100" y2="204" stroke="#cfc6bf" stroke-width="2"/>`,
      'mono': `<path d="M86 54Q100 64 114 54L138 66L146 120L134 122L130 92L130 150L124 246L104 246L100 160L96 246L76 246L70 150L70 92L66 122L54 120L62 66Z" fill="${color}"/>
        <path d="M70 140H130" stroke="#C9A227" stroke-width="5"/>`,
    };
    return `<svg viewBox="0 0 200 260" aria-hidden="true">${percha}${formas[tipo] || formas.vestido}</svg>`;
  }

  /* ---------- Cabecera y pie comunes ---------- */
  function cabecera(activa) {
    const enlaces = [
      ['index.html#como-funciona', 'Cómo funciona', 'inicio'],
      ['catalogo.html', 'Catálogo', 'catalogo'],
      ['index.html#publica', 'Publica tu ropa', ''],
      ['index.html#punto', 'Punto RopaVecina', ''],
    ];
    return `
      <a class="saltar" href="#principal">Saltar al contenido</a>
      <div class="aviso-lanzamiento">Lanzamiento: <strong>15 % en tu primer alquiler</strong> con el código <strong>VECINA15</strong> · hasta el 31/03/2027</div>
      <header class="cabecera">
        <div class="contenedor cabecera-fila">
          <a href="index.html" class="logo" aria-label="RopaVecina, inicio">${LOGO('#4B1A2E', '#C2477A')}<span>Ropa<em>Vecina</em></span></a>
          <button class="menu-boton" aria-expanded="false" aria-controls="menu">Menú</button>
          <nav id="menu" class="menu" aria-label="Principal">
            ${enlaces.map(([href, texto, pag]) => `<a href="${href}" ${pag === activa ? 'aria-current="page"' : ''}>${texto}</a>`).join('')}
            <a href="#" class="boton boton-pequeno" data-prototipo>Entrar</a>
          </nav>
        </div>
      </header>`;
  }

  function pie() {
    return `
      <footer class="pie">
        <div class="contenedor pie-rejilla">
          <div>
            <a href="index.html" class="logo logo-claro">${LOGO('#fff', '#F2A6C4')}<span>Ropa<em>Vecina</em></span></a>
            <p>Alquila la ropa de tu barrio. Logroño.</p>
          </div>
          <div>
            <h3>Contacto</h3>
            <p>C/ Duques de Nájera 10-12, local<br>26005 Logroño (La Rioja)</p>
            <p>hola@ropavecina.es<br>600 123 456</p>
          </div>
          <div>
            <h3>Síguenos</h3>
            <p><a href="#" data-prototipo>Instagram</a> · <a href="#" data-prototipo>TikTok</a></p>
            <p>@ropavecina</p>
          </div>
          <div>
            <h3>Legal</h3>
            <p><a href="#" data-prototipo>Aviso legal</a><br><a href="#" data-prototipo>Privacidad</a><br><a href="#" data-prototipo>Cookies</a></p>
          </div>
        </div>
        <p class="pie-final">© 2027 RopaVecina · Prototipo académico (IPE II, 2º DAW)</p>
      </footer>
      <dialog id="dialogo" class="dialogo">
        <h2 id="dialogo-titulo">Esto es un prototipo</h2>
        <p id="dialogo-texto">Esta función estará disponible en la versión final de la web.</p>
        <button class="boton" id="dialogo-cerrar">Entendido</button>
      </dialog>`;
  }

  function tarjetaPrenda(p) {
    return `
      <article class="tarjeta">
        <a href="prenda.html?id=${p.id}" class="tarjeta-enlace">
          <div class="tarjeta-imagen">${prendaSVG(p.tipo, p.color)}</div>
          <div class="tarjeta-cuerpo">
            <h3>${esc(p.nombre)}</h3>
            <p class="tarjeta-datos">Talla ${esc(p.talla)} · ${esc(p.barrio)}</p>
            <p class="tarjeta-pie"><span class="precio">${euros(p.precioDia)}<small>/día</small></span><span class="estrellas">★ ${p.valoracion.toFixed(1)}</span></p>
          </div>
        </a>
      </article>`;
  }

  /* ---------- Página: inicio ---------- */
  function iniciarInicio() {
    // Burro de ropa de la portada: un único SVG con la barra y 4 prendas colgadas
    const colgadas = [[1, 150], [3, 310], [2, 470], [6, 630]].map(([id, x]) => {
      const p = PRENDAS.find(q => q.id === id);
      const interior = prendaSVG(p.tipo, p.color).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      return `<g class="colgada" style="transform-origin:${x}px 18px"><g transform="translate(${x - 100} 0)">${interior}</g></g>`;
    }).join('');
    document.getElementById('barra-hero').innerHTML = `
      <svg viewBox="0 0 780 290" aria-hidden="true">
        <path d="M40 286V18H740V286 M20 286H60 M720 286H760" fill="none" stroke="#7A6870" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${colgadas}
      </svg>`;

    document.getElementById('ocasiones').innerHTML = OCASIONES
      .map(o => `<a class="chip" href="catalogo.html?ocasion=${encodeURIComponent(o)}">${o}</a>`).join('');

    document.getElementById('destacadas').innerHTML = [1, 2, 3, 4].map(id => tarjetaPrenda(PRENDAS.find(p => p.id === id))).join('');

    // Calculadora para quien publica: cuánto gana al mes con una prenda.
    // Se supone que cada alquiler dura 3 días y RopaVecina se queda la comisión.
    const precio = document.getElementById('calc-precio');
    const alquileres = document.getElementById('calc-alquileres');
    const calcular = () => {
      const bruto = Number(precio.value) * 3 * Number(alquileres.value);
      document.getElementById('calc-resultado').textContent = euros(bruto * (1 - COMISION));
      document.getElementById('calc-precio-valor').textContent = euros(Number(precio.value)) + '/día';
      document.getElementById('calc-alquileres-valor').textContent =
        alquileres.value + (alquileres.value === '1' ? ' alquiler' : ' alquileres') + ' al mes';
    };
    [precio, alquileres].forEach(c => c.addEventListener('input', calcular));
    calcular();
  }

  /* ---------- Página: catálogo con filtros ---------- */
  function iniciarCatalogo() {
    const form = document.getElementById('filtros');
    const rejilla = document.getElementById('resultados');
    const contador = document.getElementById('contador');

    form.querySelector('#f-categoria').innerHTML += CATEGORIAS.map(c => `<option>${c}</option>`).join('');
    form.querySelector('#f-ocasion').innerHTML += OCASIONES.map(o => `<option>${o}</option>`).join('');

    // Si venimos de inicio con ?ocasion=Bodas, se aplica ese filtro
    const params = new URLSearchParams(location.search);
    if (params.get('ocasion')) form.querySelector('#f-ocasion').value = params.get('ocasion');

    function pintar() {
      const texto = form.querySelector('#f-texto').value.trim().toLowerCase();
      const categoria = form.querySelector('#f-categoria').value;
      const ocasion = form.querySelector('#f-ocasion').value;
      const talla = form.querySelector('#f-talla').value;
      const orden = form.querySelector('#f-orden').value;

      let lista = PRENDAS.filter(p =>
        (!texto || (p.nombre + ' ' + p.marca + ' ' + p.barrio).toLowerCase().includes(texto)) &&
        (!categoria || p.categoria === categoria) &&
        (!ocasion || p.ocasiones.includes(ocasion)) &&
        (!talla || p.talla === talla));

      if (orden === 'precio-asc') lista.sort((a, b) => a.precioDia - b.precioDia);
      if (orden === 'precio-desc') lista.sort((a, b) => b.precioDia - a.precioDia);
      if (orden === 'valoracion') lista.sort((a, b) => b.valoracion - a.valoracion);

      contador.textContent = lista.length === 1 ? '1 prenda' : `${lista.length} prendas`;
      rejilla.innerHTML = lista.length
        ? lista.map(tarjetaPrenda).join('')
        : `<div class="vacio"><p>No hay prendas con esos filtros.</p><button type="reset" form="filtros" class="boton boton-borde">Quitar filtros</button></div>`;
    }

    form.addEventListener('input', pintar);
    form.addEventListener('reset', () => setTimeout(pintar));
    form.addEventListener('submit', e => e.preventDefault());
    pintar();
  }

  /* ---------- Página: ficha de prenda ---------- */
  function iniciarPrenda() {
    const id = Number(new URLSearchParams(location.search).get('id')) || 1;
    const p = PRENDAS.find(x => x.id === id) || PRENDAS[0];
    document.title = `${p.nombre} · RopaVecina`;

    document.getElementById('ficha').innerHTML = `
      <nav class="migas" aria-label="Ruta"><a href="catalogo.html">Catálogo</a> / ${esc(p.categoria)}</nav>
      <div class="ficha-rejilla">
        <div class="ficha-imagen">${prendaSVG(p.tipo, p.color)}</div>
        <div>
          <h1>${esc(p.nombre)}</h1>
          <p class="ficha-sub">${esc(p.marca)} · Talla ${esc(p.talla)} · <span class="estrellas">★ ${p.valoracion.toFixed(1)}</span> (${p.resenas} valoraciones)</p>
          <p class="ficha-precio">${euros(p.precioDia)}<small> /día</small></p>
          <p>${esc(p.descripcion)}</p>
          <div class="etiquetas">${p.ocasiones.map(o => `<span class="chip chip-fijo">${esc(o)}</span>`).join('')}</div>

          <h2>Medidas reales</h2>
          <table class="medidas"><tbody>${Object.entries(p.medidas).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>

          <form class="reserva" id="reserva">
            <label for="r-dias">Días de alquiler</label>
            <select id="r-dias">${[1, 2, 3, 4, 5, 6, 7].map(d => `<option value="${d}" ${d === 3 ? 'selected' : ''}>${d} ${d === 1 ? 'día' : 'días'}</option>`).join('')}</select>
            <label for="r-entrega">Entrega</label>
            <select id="r-entrega"><option>En el Punto RopaVecina (Duques de Nájera)</option><option>En mano con ${esc(p.propietaria)} (${esc(p.barrio)})</option></select>
            <p class="reserva-total">Total: <strong id="r-total"></strong></p>
            <p class="reserva-nota">Incluye revisión de la prenda y seguro ante daños.</p>
            <button class="boton boton-ancho" type="submit">Reservar</button>
          </form>

          <div class="propietaria">
            <span class="avatar" aria-hidden="true">${esc(p.propietaria[0])}</span>
            <div><strong>${esc(p.propietaria)}</strong><br><small>Vecina de ${esc(p.barrio)} · ${p.resenas} alquileres</small></div>
          </div>
        </div>
      </div>`;

    const dias = document.getElementById('r-dias');
    const total = document.getElementById('r-total');
    const actualizar = () => { total.textContent = euros(p.precioDia * Number(dias.value)); };
    dias.addEventListener('change', actualizar);
    actualizar();

    document.getElementById('reserva').addEventListener('submit', e => {
      e.preventDefault();
      abrirDialogo('¡Reserva simulada!', `Has reservado «${p.nombre}» durante ${dias.value} ${dias.value === '1' ? 'día' : 'días'} por ${total.textContent}. En la web real aquí iría el pago seguro.`);
    });

    document.getElementById('relacionadas').innerHTML = PRENDAS
      .filter(x => x.id !== p.id && x.ocasiones.some(o => p.ocasiones.includes(o)))
      .slice(0, 4).map(tarjetaPrenda).join('');
  }

  /* ---------- Diálogo "esto es un prototipo" ---------- */
  function abrirDialogo(titulo, texto) {
    const d = document.getElementById('dialogo');
    document.getElementById('dialogo-titulo').textContent = titulo;
    document.getElementById('dialogo-texto').textContent = texto;
    d.showModal();
  }

  /* ---------- Arranque ---------- */
  const pagina = document.body.dataset.pagina;
  document.getElementById('cabecera').innerHTML = cabecera(pagina);
  document.getElementById('pie').innerHTML = pie();

  const botonMenu = document.querySelector('.menu-boton');
  botonMenu.addEventListener('click', () => {
    const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
    botonMenu.setAttribute('aria-expanded', String(!abierto));
    document.getElementById('menu').classList.toggle('abierto', !abierto);
  });
  document.getElementById('menu').addEventListener('click', e => {
    if (e.target.matches('a')) { botonMenu.setAttribute('aria-expanded', 'false'); document.getElementById('menu').classList.remove('abierto'); }
  });

  document.addEventListener('click', e => {
    const enlace = e.target.closest('[data-prototipo]');
    if (!enlace) return;
    e.preventDefault();
    abrirDialogo('Esto es un prototipo', 'Esta función estará disponible en la versión final de la web.');
  });
  document.getElementById('dialogo-cerrar').addEventListener('click', () => document.getElementById('dialogo').close());

  if (pagina === 'inicio') iniciarInicio();
  if (pagina === 'catalogo') iniciarCatalogo();
  if (pagina === 'prenda') iniciarPrenda();
}
