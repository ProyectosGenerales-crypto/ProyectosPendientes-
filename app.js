// Configuración de Datos Reales
const dataClientes = [
    { 
        id: 1, 
        nombre: "Aceros de Grijalva", 
        proyectos: [
            { nombre: "Punto de Venta", avance: 80, revision: "2026-02-04" },
            { nombre: "Cotizador Web", avance: 95, revision: "2026-02-04" },
            { nombre: "Kardex", avance: 90, revision: "2026-02-04" },
            { nombre: "Curso Web", avance: 50, revision: "2026-02-04" }
        ]
    },
    { 
        id: 2, 
        nombre: "La Y Griega", 
        proyectos: [
            { nombre: "Cambio de Precios en Cascada", avance: 30, revision: "2026-02-04" },
            { nombre: "Corte Efectivo", avance: 90, revision: "2026-02-04" },
            { nombre: "Códigos de Barras", avance: 30, revision: "2026-02-04" }
        ]
    },
    { 
        id: 3, 
        nombre: "El Gallito", 
        proyectos: [
            { nombre: "Kiosco de Facturación", avance: 80, revision: "2026-02-04" },
            { nombre: "Portal de Gastos", avance: 80, revision: "2026-02-04" },
            { nombre: "Contabilidad", avance: 90, revision: "2026-02-04" },
            { nombre: "Nómina", avance: 70, revision: "2026-02-04" },
            { nombre: "Ofertas", avance: 95, revision: "2026-02-04" },
            { nombre: "Recorte de Base de Datos", avance: 0, estado: "Pendiente", revision: "Sin revisión" }
        ]
    }
];

// Inicializar Gráfica
const ctx = document.getElementById('chartClientes').getContext('2d');
const gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, '#f97316'); 
gradient.addColorStop(1, '#ea580c');

const chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: dataClientes.map(c => c.nombre),
        datasets: [{
            label: 'Proyectos Activos',
            data: dataClientes.map(c => c.proyectos.length),
            backgroundColor: gradient,
            borderRadius: 12,
            hoverBackgroundColor: '#fb923c'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: '#1e293b', padding: 12, cornerRadius: 10 }
        },
        scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', stepSize: 1 } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
        },
        onClick: (evt, element) => {
            if (element.length > 0) {
                const index = element[0].index;
                mostrarProyectos(dataClientes[index]);
            }
        }
    }
});

// Lógica de visualización de proyectos
function mostrarProyectos(cliente) {
    const contenedor = document.getElementById('detalleCliente');
    const lista = document.getElementById('listaProyectos');
    const titulo = document.getElementById('nombreCliente');
    const numWhatsApp = "525611592742";

    titulo.innerText = cliente.nombre;
    lista.innerHTML = '';

    cliente.proyectos.forEach(p => {
        const porc = p.estado === "Pendiente" ? 0 : p.avance;
        const textoAvance = p.estado === "Pendiente" ? "Pendiente" : `${p.avance}%`;
        const colorTexto = p.avance >= 90 ? 'text-green-400' : 'text-orange-400';
        
        const msj = encodeURIComponent(`Hola, solicito seguimiento del proyecto: ${p.nombre} (${cliente.nombre}). Avance actual: ${textoAvance}.`);

        lista.innerHTML += `
            <div class="glass-card p-6 rounded-2xl flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300">
                <div>
                    <h3 class="text-lg font-bold text-white mb-1">${p.nombre}</h3>
                    <p class="text-[10px] text-slate-500 uppercase tracking-tighter mb-4">Última revisión: ${p.revision}</p>
                    
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-[11px] text-slate-400 font-semibold uppercase">Progreso</span>
                        <span class="text-sm font-black ${colorTexto}">${textoAvance}</span>
                    </div>
                    <div class="w-full bg-slate-800 rounded-full h-2 mb-6 overflow-hidden">
                        <div class="bg-orange-500 h-full rounded-full transition-all duration-1000" style="width: ${porc}%"></div>
                    </div>
                </div>

                <a href="https://wa.me/${numWhatsApp}?text=${msj}" target="_blank" 
                   class="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-2.5 rounded-xl text-xs font-bold transition-transform active:scale-95 shadow-lg shadow-green-900/20">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.891 11.893-11.891 3.181 0 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.481 8.403 0 6.556-5.332 11.893-11.893 11.893-2.007 0-3.967-.505-5.71-1.473l-6.083 1.589zm5.886-3.546c1.459.865 3.041 1.323 4.673 1.323 5.125 0 9.297-4.172 9.297-9.299 0-2.484-.969-4.82-2.73-6.582-1.759-1.759-4.096-2.73-6.58-2.73-5.125 0-9.297 4.172-9.297 9.299 0 1.774.505 3.491 1.462 4.968l-.962 3.515 3.61-.944z"/></svg>
                    SOLICITAR AVANCE
                </a>
            </div>
        `;
    });

    contenedor.classList.remove('hidden');
    setTimeout(() => {
        contenedor.classList.remove('scale-95', 'opacity-0');
        contenedor.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function cerrarDetalle() {
    const contenedor = document.getElementById('detalleCliente');
    contenedor.classList.add('scale-95', 'opacity-0');
    setTimeout(() => contenedor.classList.add('hidden'), 300);
}