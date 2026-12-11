// =========================================================
// ESTADO GLOBAL DE LA APLICACIÓN (Pulso Comercial)
// =========================================================
const state = {
  currentRole: 'vendedor',
  currentTab: 'vendedor-directorio',
  environment: 'default',
  lastActionBackup: null,
  openHistories: new Set(),

  // Filtros de Bandeja de Entrada (Cliente)
  bandejaFiltroTipo: 'vendedores',
  bandejaOrdenAsc: false,

  // Navegación por segmento (4 apartados cada uno)
  navigation: {
    vendedor: [
      { id: 'vendedor-directorio', label: 'Clientes', icon: '👥' },
      { id: 'vendedor-verificacion', label: 'Verificar Venta', icon: '✅' },
      { id: 'vendedor-entorno', label: 'Entorno Uso', icon: '🎛️' },
      { id: 'vendedor-pedidos', label: 'Mis Cierres', icon: '🧾' }
    ],
    cliente: [
      { id: 'cliente-bandeja', label: 'Bandeja', icon: '✉️' },
      { id: 'cliente-catalogo', label: 'Catálogo', icon: '🏷️' },
      { id: 'cliente-decisiones', label: 'Mis Órdenes', icon: '🛒' },
      { id: 'cliente-ajustes', label: 'Ajustes', icon: '⚙️' }
    ],
    operativo: [
      { id: 'operativo-registro', label: 'Alta Rápida', icon: '➕' },
      { id: 'operativo-evaluacion', label: 'Evaluación', icon: '📊' },
      { id: 'operativo-apoyo', label: 'Apoyo Ventas', icon: '🎧' },
      { id: 'operativo-inventario', label: 'Inventario', icon: '📦' }
    ]
  },

  contactos: [
    {
      id: 1,
      nombre: 'Pepito — Minimarket El Sol',
      contacto: 'Pepito Mendoza',
      telefono: '991-234-567',
      estado: 'Cliente Activo',
      creditoTipo: 'Aprobado',
      lineaDisponible: 1200,
      tiempoEntrega: '24h',
      costoLogistico: '$3.50',
      riesgo: 'Bajo',
      historial: [
        '12/03 - Compra Pack Bebidas x20 ($340) - Pagado a tiempo',
        '28/02 - Compra Abarrotes Surtidos ($510) - Pagado a tiempo'
      ]
    },
    {
      id: 2,
      nombre: 'Juan — Ferretería Los Andes',
      contacto: 'Juan Paredes',
      telefono: '984-112-233',
      estado: 'Contacto Prospecto',
      creditoTipo: 'Contado',
      lineaDisponible: 0,
      tiempoEntrega: '48h',
      costoLogistico: '$6.00',
      riesgo: 'En Evaluación',
      historial: [
        '10/03 - Cotización enviada por WhatsApp (Pendiente cierre)'
      ]
    },
    {
      id: 3,
      nombre: 'Panadería La Espiga',
      contacto: 'Jorge Quispe',
      telefono: '977-889-900',
      estado: 'Cliente Activo',
      creditoTipo: 'Aprobado',
      lineaDisponible: 250,
      tiempoEntrega: '12h',
      costoLogistico: '$2.80',
      riesgo: 'Medio (Saldo cercano al límite)',
      historial: [
        '08/03 - Compra Harina Especial x15 sacos ($480) - Vence en 3 días'
      ]
    },
    {
      id: 4,
      nombre: 'Librería Central',
      contacto: 'Lucía Torres',
      telefono: '965-443-210',
      estado: 'En Seguimiento',
      creditoTipo: 'Contado',
      lineaDisponible: 0,
      tiempoEntrega: '24h',
      costoLogistico: '$4.10',
      riesgo: 'Bajo',
      historial: [
        '05/03 - Solicitó catálogo actualizado de campaña escolar'
      ]
    }
  ],

  productos: [
    { sku: 'PRD-01', nombre: 'Caja Aceite Vegetal 1L (x12)', precio: 28, stock: 45 },
    { sku: 'PRD-02', nombre: 'Saco Arroz Extra 50kg', precio: 42, stock: 12 },
    { sku: 'PRD-03', nombre: 'Pack Bebidas Energéticas (x24)', precio: 19, stock: 80 },
    { sku: 'PRD-04', nombre: 'Detergente Industrial 10kg', precio: 24, stock: 6 }
  ],

  pedidos: [
    { id: 'ORD-104', cliente: 'Pepito — Minimarket El Sol', producto: 'Caja Aceite Vegetal 1L (x12)', cantidad: 10, total: 280, estado: 'Confirmado', recibidoCliente: true },
    { id: 'ORD-105', cliente: 'Panadería La Espiga', producto: 'Saco Arroz Extra 50kg', cantidad: 5, total: 210, estado: 'Pendiente Revisión', recibidoCliente: true }
  ],

  mensajesCliente: [
    {
      id: 1,
      categoria: 'vendedores',
      remitente: 'Asesor Ventas (Luis)',
      asunto: 'Lista de precios actualizada — Campaña Mensual',
      fechaTexto: '11 Dic 2026',
      timestamp: 1797000000,
      leido: true,
      detalle: 'Se aplicó 5% de descuento por volumen en aceites y abarrotes.'
    },
    {
      id: 2,
      categoria: 'vendedores',
      remitente: 'Asesor Ventas (Ana)',
      asunto: 'Cotización formal #COT-409 lista para aprobar',
      fechaTexto: '10 Dic 2026',
      timestamp: 1796900000,
      leido: false,
      detalle: 'Incluye entrega sin costo en 24h para tu próximo pedido.'
    },
    {
      id: 3,
      categoria: 'contactos',
      remitente: 'Soporte y Facturación',
      asunto: 'Confirmación de línea de crédito renovada',
      fechaTexto: '08 Dic 2026',
      timestamp: 1796700000,
      leido: false,
      detalle: 'Tu línea disponible es de $1,200 sin recargos adicionales.'
    }
  ],

  avisosCliente: [
    { id: 'AV-01', texto: 'Catálogo actualizado entregado en tu bandeja.', fecha: 'Hoy, 09:15', confirmado: true },
    { id: 'AV-02', texto: 'Orden #ORD-104 recibida por almacén.', fecha: 'Hoy, 10:02', confirmado: true }
  ],

  ticketsApoyo: [
    { id: 'TK-88', vendedor: 'Luis M. (Ruta Norte)', solicitud: 'Ampliar línea temporal de Panadería La Espiga (+$200)', estado: 'Abierto' },
    { id: 'TK-89', vendedor: 'Ana R. (Zona Centro)', solicitud: 'Confirmar ingreso de stock Detergente 10kg', estado: 'Abierto' }
  ]
};

// =========================================================
// INICIALIZACIÓN Y CONTROL DE PESTAÑAS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initRoleSwitcher();
  renderNavigation();
  showTab(state.currentTab);
  renderAllViews();

  // Filtros Vendedor
  document.getElementById('searchContacto').addEventListener('input', renderContactos);
  document.getElementById('filterTipo').addEventListener('change', renderContactos);
  document.getElementById('filterCredito').addEventListener('change', renderContactos);

  // Buscador Bandeja Cliente
  document.getElementById('searchBandeja').addEventListener('input', renderClienteBandeja);

  // Formulario Operativo
  document.getElementById('formNuevoContacto').addEventListener('submit', registrarContactoOperativo);
});

function initRoleSwitcher() {
  const roleButtons = document.querySelectorAll('.role-btn');
  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      roleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      state.currentRole = btn.dataset.role;
      renderNavigation();

      const firstTab = state.navigation[state.currentRole][0].id;
      showTab(firstTab);
      mostrarToast(`Perfil activo: ${btn.textContent}`);
    });
  });
}

function renderNavigation() {
  const navContainer = document.getElementById('mainNav');
  const items = state.navigation[state.currentRole];

  navContainer.innerHTML = items.map(item => `
    <button class="nav-item ${item.id === state.currentTab ? 'active' : ''}" 
            data-target="${item.id}" 
            onclick="showTab('${item.id}')">
      <span class="nav-icon">${item.icon}</span>
      <span>${item.label}</span>
    </button>
  `).join('');
}

// Ocultar todas las pestañas excepto la seleccionada
function showTab(tabId) {
  state.currentTab = tabId;

  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });

  const targetPanel = document.getElementById(tabId);
  if (targetPanel) {
    targetPanel.classList.add('active');
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === tabId);
  });
}

function renderAllViews() {
  renderContactos();
  renderSelectoresVerificacion();
  renderPedidosVendedor();
  renderClienteBandeja();
  renderClienteCatalogo();
  renderClientePedidos();
  renderClienteAvisos();
  renderOperativoViews();
}

// =========================================================
// VENDEDOR 1: Listado estilo boceto con "Historial v" desplegable
// =========================================================
function renderContactos() {
  const query = document.getElementById('searchContacto').value.toLowerCase();
  const tipo = document.getElementById('filterTipo').value;
  const credito = document.getElementById('filterCredito').value;

  const filtrados = state.contactos.filter(c => {
    const matchText = c.nombre.toLowerCase().includes(query) || c.contacto.toLowerCase().includes(query) || c.telefono.includes(query);
    const matchTipo = tipo === 'todos' || c.estado === tipo;
    const matchCred = credito === 'todos' || c.creditoTipo === credito;
    return matchText && matchTipo && matchCred;
  });

  const container = document.getElementById('contactosList');
  if (filtrados.length === 0) {
    container.innerHTML = `<div class="card"><p class="muted">No se encontraron clientes con esos criterios.</p></div>`;
    return;
  }

  container.innerHTML = filtrados.map(c => {
    const isOpen = state.openHistories.has(c.id);
    return `
      <div class="client-row-card">
        <div class="client-row-main">
          <div class="client-row-info">
            <span class="client-row-name">${c.nombre}</span>
            <span class="client-row-meta">
              ${c.estado} • Crédito: <strong>${c.creditoTipo} ($${c.lineaDisponible})</strong>
            </span>
          </div>
          <button class="btn-historial-toggle ${isOpen ? 'open' : ''}" onclick="toggleHistorialAcordeon(${c.id})">
            Historial <span>${isOpen ? '⌃' : '⌄'}</span>
          </button>
        </div>

        <div class="client-history-drawer ${isOpen ? 'open' : ''}">
          <p style="font-size: 0.88rem; margin-bottom: 6px;">
            <strong>Contacto:</strong> ${c.contacto} (📞 ${c.telefono})
          </p>
          <ul class="simple-list">
            ${c.historial.map(h => `<li>${h}</li>`).join('')}
          </ul>
          <div class="detail-only">
            <strong>Detalle operativo:</strong> Riesgo ${c.riesgo} | Entrega habitual: ${c.tiempoEntrega}.
          </div>
          <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px;">
            <button class="btn btn-accent" onclick="prepararVerificacion(${c.id})">Verificar Crédito y Stock</button>
            ${c.estado !== 'Cliente Activo' ? `<button class="btn btn-outline" onclick="promoverACliente(${c.id})">Promover a Cliente Activo</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function toggleHistorialAcordeon(id) {
  if (state.openHistories.has(id)) {
    state.openHistories.delete(id);
  } else {
    state.openHistories.add(id);
  }
  renderContactos();
}

function promoverACliente(id) {
  const c = state.contactos.find(item => item.id === id);
  if (c) {
    c.estado = 'Cliente Activo';
    renderContactos();
    mostrarToast(`${c.nombre} actualizado a Cliente Activo`);
  }
}

// =========================================================
// VENDEDOR 2, 3 y 4
// =========================================================
function renderSelectoresVerificacion() {
  const selCliente = document.getElementById('verifCliente');
  const selProd = document.getElementById('verifProducto');

  selCliente.innerHTML = state.contactos.map(c => `<option value="${c.id}">${c.nombre} (${c.creditoTipo})</option>`).join('');
  selProd.innerHTML = state.productos.map(p => `<option value="${p.sku}">${p.nombre} - $${p.precio} (Stock: ${p.stock})</option>`).join('');
}

function prepararVerificacion(clienteId) {
  document.getElementById('verifCliente').value = clienteId;
  showTab('vendedor-verificacion');
}

function ejecutarVerificacion() {
  const clienteId = parseInt(document.getElementById('verifCliente').value);
  const sku = document.getElementById('verifProducto').value;
  const cant = parseInt(document.getElementById('verifCantidad').value) || 1;

  const cliente = state.contactos.find(c => c.id === clienteId);
  const prod = state.productos.find(p => p.sku === sku);
  const total = prod.precio * cant;

  const stockOk = prod.stock >= cant;
  const creditoOk = cliente.creditoTipo === 'Contado' || cliente.lineaDisponible >= total;

  const box = document.getElementById('resultadoVerificacion');
  box.innerHTML = `
    <h3>2. Diagnóstico en Tiempo Real</h3>
    <div style="margin: 12px 0; display: flex; flex-direction: column; gap: 8px;">
      <div><strong>Monto Total:</strong> $${total}</div>
      <div>
        <strong>Stock (${prod.stock} disp.):</strong> 
        <span class="badge ${stockOk ? 'badge-success' : 'badge-danger'}">${stockOk ? 'Disponible' : 'Stock Insuficiente'}</span>
      </div>
      <div>
        <strong>Condición Pago (${cliente.creditoTipo}):</strong> 
        <span class="badge ${creditoOk ? 'badge-success' : 'badge-accent'}">
          ${cliente.creditoTipo === 'Contado' ? 'Pago Contado Requerido' : (creditoOk ? `Aprobado (Disp: $${cliente.lineaDisponible})` : `Excede línea ($${cliente.lineaDisponible})`)}
        </span>
      </div>
    </div>
    ${stockOk && creditoOk 
      ? `<button class="btn btn-accent full-width" onclick="concretarVenta(${cliente.id}, '${prod.sku}', ${cant}, ${total})">Concretar Venta Ahora</button>`
      : `<button class="btn btn-navy full-width" onclick="solicitarApoyoOperativo('${cliente.nombre}', '${prod.nombre}')">Solicitar Excepción a Operaciones</button>`
    }
  `;
}

function concretarVenta(clienteId, sku, cant, total) {
  const cliente = state.contactos.find(c => c.id === clienteId);
  const prod = state.productos.find(p => p.sku === sku);

  prod.stock -= cant;
  if (cliente.creditoTipo === 'Aprobado') {
    cliente.lineaDisponible -= total;
  }

  const nuevoId = `ORD-${100 + state.pedidos.length + 1}`;
  state.pedidos.unshift({
    id: nuevoId,
    cliente: cliente.nombre,
    producto: prod.nombre,
    cantidad: cant,
    total,
    estado: 'Confirmado',
    recibidoCliente: true
  });

  state.avisosCliente.unshift({
    id: `AV-${Date.now()}`,
    texto: `Nueva orden ${nuevoId} por $${total} registrada y notificada.`,
    fecha: 'Ahora mismo',
    confirmado: true
  });

  renderAllViews();
  showTab('vendedor-pedidos');
  mostrarToast(`Venta ${nuevoId} concretada y enviada al cliente`);
}

function cambiarEntorno(modo) {
  document.body.classList.remove('env-default', 'env-transito', 'env-local', 'env-detalle');
  document.body.classList.add(`env-${modo}`);
  state.environment = modo;

  const nombres = {
    default: 'Estándar',
    transito: 'En Tránsito (Botones Amplios)',
    local: 'Local (Alto Contraste)',
    detalle: 'Revisión Detallada'
  };

  document.getElementById('vendedorEnvIndicator').textContent = `Modo: ${nombres[modo]}`;
  mostrarToast(`Entorno adaptado a: ${nombres[modo]}`);
}

function renderPedidosVendedor() {
  const tbody = document.getElementById('tablaPedidosVendedor');
  tbody.innerHTML = state.pedidos.map(p => `
    <tr>
      <td><strong>${p.id}</strong></td>
      <td>${p.cliente}</td>
      <td>$${p.total}</td>
      <td><span class="badge ${p.estado === 'Cancelado' ? 'badge-danger' : 'badge-success'}">${p.estado}</span></td>
      <td>${p.recibidoCliente ? '✓ Recibido por cliente' : '⏳ Enviando'}</td>
    </tr>
  `).join('');
}

// =========================================================
// CLIENTE 1: Bandeja de Entrada (Boceto Pantalla 2)
// =========================================================
function filtrarBandejaRemitente(categoria, btnEl) {
  state.bandejaFiltroTipo = categoria;
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  renderClienteBandeja();
}

function alternarOrdenFecha() {
  state.bandejaOrdenAsc = !state.bandejaOrdenAsc;
  renderClienteBandeja();
  mostrarToast(`Ordenado por fecha: ${state.bandejaOrdenAsc ? 'Más antiguos primero' : 'Más recientes primero'}`);
}

function renderClienteBandeja() {
  const query = (document.getElementById('searchBandeja')?.value || '').toLowerCase();
  const list = document.getElementById('bandejaMensajesList');

  const filtrados = state.mensajesCliente
    .filter(m => m.categoria === state.bandejaFiltroTipo)
    .filter(m =>
      m.asunto.toLowerCase().includes(query) ||
      m.remitente.toLowerCase().includes(query) ||
      m.detalle.toLowerCase().includes(query)
    )
    .sort((a, b) => state.bandejaOrdenAsc ? a.timestamp - b.timestamp : b.timestamp - a.timestamp);

  if (filtrados.length === 0) {
    list.innerHTML = `<div class="inbox-block-card"><p class="muted">No hay mensajes en esta sección.</p></div>`;
    return;
  }

  list.innerHTML = filtrados.map(m => `
    <article class="inbox-block-card">
      <div class="flex-between">
        <strong style="color: var(--navy); font-size: 1rem;">${m.asunto}</strong>
        <span class="badge ${m.leido ? 'badge-success' : 'badge-accent'}">
          ${m.leido ? '✓ Recibido y Leído' : 'Nuevo'}
        </span>
      </div>
      <p class="muted" style="font-size: 0.84rem; margin: 4px 0 8px;">
        De: <strong>${m.remitente}</strong> • ${m.fechaTexto}
      </p>
      <p style="font-size: 0.92rem;">${m.detalle}</p>
      ${!m.leido ? `<button class="btn btn-accent" style="margin-top: 10px;" onclick="confirmarLecturaMensaje(${m.id})">Confirmar Recepción</button>` : ''}
    </article>
  `).join('');
}

function confirmarLecturaMensaje(id) {
  const msg = state.mensajesCliente.find(m => m.id === id);
  if (msg) {
    msg.leido = true;
    state.avisosCliente.unshift({
      id: `AV-${Date.now()}`,
      texto: `Confirmaste recepción de: "${msg.asunto}"`,
      fecha: 'Ahora mismo',
      confirmado: true
    });
    renderClienteBandeja();
    renderClienteAvisos();
    mostrarToast('Acuse de recibo confirmado');
  }
}

// =========================================================
// CLIENTE 2, 3 y 4
// =========================================================
function renderClienteCatalogo() {
  const grid = document.getElementById('clienteCatalogoGrid');
  grid.innerHTML = state.productos.map(p => `
    <div class="card">
      <span class="badge badge-navy">${p.sku}</span>
      <h3 style="margin: 8px 0; color: var(--navy);">${p.nombre}</h3>
      <p class="metric-value" style="font-size: 1.4rem;">$${p.precio} <small class="muted" style="font-size:0.8rem;">/ unidad</small></p>
      <p class="muted" style="margin: 6px 0 12px;">Disponibilidad inmediata: ${p.stock} unid.</p>
      <button class="btn btn-accent full-width" onclick="pedidoDirectoCliente('${p.sku}')">Solicitar Pedido</button>
    </div>
  `).join('');
}

function pedidoDirectoCliente(sku) {
  const prod = state.productos.find(p => p.sku === sku);
  const nuevoId = `ORD-${100 + state.pedidos.length + 1}`;
  state.pedidos.unshift({
    id: nuevoId,
    cliente: 'Pepito — Minimarket El Sol',
    producto: prod.nombre,
    cantidad: 2,
    total: prod.precio * 2,
    estado: 'Enviado por Cliente',
    recibidoCliente: true
  });

  renderAllViews();
  showTab('cliente-decisiones');
  mostrarToast(`Orden ${nuevoId} creada. Puedes modificarla o cancelarla aquí.`);
}

function renderClientePedidos() {
  const list = document.getElementById('clientePedidosList');
  list.innerHTML = state.pedidos.map(p => `
    <div class="card">
      <div class="flex-between">
        <div>
          <strong style="color: var(--navy);">${p.id} — ${p.producto}</strong>
          <p class="muted">Cantidad: ${p.cantidad} | Total: $${p.total}</p>
        </div>
        <span class="badge ${p.estado === 'Cancelado' ? 'badge-danger' : 'badge-accent'}">${p.estado}</span>
      </div>
      <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px;">
        <button class="btn btn-outline" onclick="modificarCantidadCliente('${p.id}', 1)" ${p.estado === 'Cancelado' ? 'disabled' : ''}>+1 Unidad</button>
        <button class="btn btn-outline" onclick="modificarCantidadCliente('${p.id}', -1)" ${p.estado === 'Cancelado' || p.cantidad <= 1 ? 'disabled' : ''}>-1 Unidad</button>
        ${p.estado !== 'Cancelado' 
          ? `<button class="btn btn-danger" onclick="cancelarPedidoCliente('${p.id}')">Cancelar Orden</button>`
          : `<button class="btn btn-success" onclick="reactivarPedidoCliente('${p.id}')">Revertir Cancelación</button>`
        }
      </div>
    </div>
  `).join('');
}

function modificarCantidadCliente(orderId, delta) {
  const ord = state.pedidos.find(o => o.id === orderId);
  if (!ord) return;

  const unitPrice = ord.total / ord.cantidad;
  state.lastActionBackup = JSON.parse(JSON.stringify(state.pedidos));

  ord.cantidad += delta;
  ord.total = ord.cantidad * unitPrice;
  ord.estado = 'Modificado por Cliente';

  renderAllViews();
  mostrarToast(`Orden ${orderId} actualizada a ${ord.cantidad} unid.`, true);
}

function cancelarPedidoCliente(orderId) {
  const ord = state.pedidos.find(o => o.id === orderId);
  if (!ord) return;

  state.lastActionBackup = JSON.parse(JSON.stringify(state.pedidos));
  ord.estado = 'Cancelado';

  renderAllViews();
  mostrarToast(`Orden ${orderId} cancelada.`, true);
}

function reactivarPedidoCliente(orderId) {
  const ord = state.pedidos.find(o => o.id === orderId);
  if (ord) {
    ord.estado = 'Reactivado por Cliente';
    renderAllViews();
    mostrarToast(`Orden ${orderId} restaurada con éxito`);
  }
}

function deshacerUltimaAccion() {
  if (state.lastActionBackup) {
    state.pedidos = state.lastActionBackup;
    state.lastActionBackup = null;
    renderAllViews();
    ocultarToast();
    mostrarToast('Acción revertida correctamente');
  }
}

function renderClienteAvisos() {
  const list = document.getElementById('listaAvisosCliente');
  list.innerHTML = state.avisosCliente.map(a => `
    <div class="flex-between" style="padding: 10px; background: var(--bg-app); border-radius: 8px; border: 1px solid var(--border);">
      <div>
        <strong style="font-size: 0.88rem;">✓ ${a.texto}</strong>
        <p class="muted" style="font-size: 0.78rem;">${a.fecha}</p>
      </div>
      <span class="badge badge-success">Verificado</span>
    </div>
  `).join('');
}

// =========================================================
// OPERATIVO 1, 2, 3 y 4
// =========================================================
function registrarContactoOperativo(e) {
  e.preventDefault();
  const nombre = document.getElementById('opNombre').value.trim();
  const telefono = document.getElementById('opTelefono').value.trim();
  const estado = document.getElementById('opEstado').value;
  const credito = parseFloat(document.getElementById('opCredito').value) || 0;

  state.contactos.unshift({
    id: Date.now(),
    nombre,
    contacto: 'Contacto Principal',
    telefono,
    estado,
    creditoTipo: credito > 0 ? 'Aprobado' : 'Contado',
    lineaDisponible: credito,
    tiempoEntrega: '24h',
    costoLogistico: '$4.00',
    riesgo: 'Bajo (Recién validado)',
    historial: ['Registrado hoy por Personal Operativo']
  });

  e.target.reset();
  renderAllViews();
  mostrarToast(`${nombre} registrado y disponible para vendedores`);
}

function solicitarApoyoOperativo(clienteNombre, prodNombre) {
  state.ticketsApoyo.unshift({
    id: `TK-${Math.floor(10 + Math.random() * 89)}`,
    vendedor: 'Vendedor en Campo',
    solicitud: `Validar excepción para ${clienteNombre} (${prodNombre})`,
    estado: 'Abierto'
  });
  renderOperativoViews();
  mostrarToast('Solicitud enviada a mesa operativa');
}

function resolverTicketOperativo(id) {
  const tk = state.ticketsApoyo.find(t => t.id === id);
  if (tk) {
    tk.estado = 'Resuelto';
    renderOperativoViews();
    mostrarToast(`Ticket ${id} resuelto y notificado al vendedor`);
  }
}

function reponerStock(sku) {
  const prod = state.productos.find(p => p.sku === sku);
  if (prod) {
    prod.stock += 20;
    renderAllViews();
    mostrarToast(`+20 unidades añadidas a ${prod.nombre}`);
  }
}

function renderOperativoViews() {
  const ulReg = document.getElementById('listaUltimosRegistros');
  ulReg.innerHTML = state.contactos.slice(0, 4).map(c => `
    <li>
      <span><strong>${c.nombre}</strong> (${c.estado})</span>
      <span class="badge badge-navy">$${c.lineaDisponible}</span>
    </li>
  `).join('');

  const tbEval = document.getElementById('tablaEvaluacionOperativa');
  tbEval.innerHTML = state.contactos.map(c => `
    <tr>
      <td><strong>${c.nombre}</strong></td>
      <td>${c.tiempoEntrega}</td>
      <td>${c.costoLogistico}</td>
      <td>$${c.lineaDisponible}</td>
      <td><span class="badge ${c.riesgo.includes('Medio') ? 'badge-accent' : 'badge-success'}">${c.riesgo}</span></td>
    </tr>
  `).join('');

  const ticketsDiv = document.getElementById('ticketsApoyoList');
  ticketsDiv.innerHTML = state.ticketsApoyo.map(t => `
    <div class="card flex-between">
      <div>
        <strong style="color: var(--navy);">${t.id} — ${t.vendedor}</strong>
        <p class="muted">${t.solicitud}</p>
      </div>
      ${t.estado === 'Abierto' 
        ? `<button class="btn btn-accent" onclick="resolverTicketOperativo('${t.id}')">Aprobar y Notificar</button>`
        : `<span class="badge badge-success">Resuelto</span>`
      }
    </div>
  `).join('');

  const tbInv = document.getElementById('tablaInventarioOperativo');
  tbInv.innerHTML = state.productos.map(p => `
    <tr>
      <td>${p.sku}</td>
      <td><strong>${p.nombre}</strong></td>
      <td>$${p.precio}</td>
      <td><span class="badge ${p.stock < 10 ? 'badge-danger' : 'badge-success'}">${p.stock} unid.</span></td>
      <td><button class="btn btn-outline" onclick="reponerStock('${p.sku}')">+20 Stock</button></td>
    </tr>
  `).join('');
}

// =========================================================
// UTILIDADES DE RETROALIMENTACIÓN (Toast / Undo)
// =========================================================
let toastTimer;
function mostrarToast(mensaje, allowUndo = false) {
  const banner = document.getElementById('toastBanner');
  const msgEl = document.getElementById('toastMessage');
  const undoBtn = document.getElementById('toastUndoBtn');

  msgEl.textContent = mensaje;
  undoBtn.classList.toggle('hidden', !allowUndo);
  banner.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(ocultarToast, 5000);
}

function ocultarToast() {
  document.getElementById('toastBanner').classList.add('hidden');
}