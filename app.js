// Datos actualizados con tus clientes y proyectos reales
const dataClientes = [
    { 
        id: 1, 
        nombre: "Aceros de Grijalva", 
        proyectos: [
            { nombre: "Punto de Venta", avance: 80 },
            { nombre: "Cotizador Web", avance: 95 },
            { nombre: "Kardex", avance: 90 },
            { nombre: "Curso Web", avance: 50 }
        ]
    },
    { 
        id: 2, 
        nombre: "La Y Griega", 
        proyectos: [
            { nombre: "Cambio de Precios en Cascada", avance: 30 },
            { nombre: "Corte Efectivo", avance: 90 },
            { nombre: "Códigos de Barras", avance: 30 }
        ]
    },
    { 
        id: 3, 
        nombre: "El Gallito", 
        proyectos: [
            { nombre: "Kiosco de Facturación", avance: 80 },
            { nombre: "Portal de Gastos", avance: 80 },
            { nombre: "Contabilidad", avance: 90 },
            { nombre: "Nómina", avance: 70 },
            { nombre: "Ofertas", avance: 95 },
            { nombre: "Recorte de la Base de Datos", avance: 0, estado: "Pendiente" }
        ]
    }
];

// Configuración de la Gráfica
const ctx = document.getElementById('chartClientes').getContext('2d');
const gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, '#f97316'); 
gradient.addColorStop(1, '#ea580c');

const chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: dataClientes.map(c => c.nombre),
        datasets: [{
            label: 'Total de Proyectos',
            data: dataClientes.map(c => c.proyectos.length),
            backgroundColor: gradient,
            borderRadius: 8,
            hoverBackgroundColor: '#fb923c'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f97316',
                bodyColor: '#f1f5f9',
                padding: 12,
                cornerRadius: 10
            }
        },
        scales: {
            y: { 
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: '#94a3b8', stepSize: 1 }
            },
            x: { 
                grid: { display: false },
                ticks: { color: '#94a3b8' }
            }
        },
        onClick: (evt, element) => {
            if (element.length > 0) {
                const index = element[0].index;
                mostrarProyectos(dataClientes[index]);
            }
        }
    }
});

function mostrarProyectos(cliente) {
    const contenedor = document.getElementById('detalleCliente');
    const lista = document.getElementById('listaProyectos');
    const titulo = document.getElementById('nombreCliente');

    titulo.innerText = cliente.nombre;
    lista.innerHTML = '';

    cliente.proyectos.forEach(p => {
        // Manejo especial para proyectos pendientes
        const porcentajeMostrado = p.estado === "Pendiente" ? "0" : p.avance;
        const etiquetaAvance = p.estado === "Pendiente" ? "Pendiente" : `${p.avance}%`;

        lista.innerHTML += `
            <div class="glass-card p-6 rounded-2xl border-l-4 border-orange-500 hover:translate-y-[-5px] transition-all duration-300">
                <h3 class="text-lg font-semibold text-white mb-4 h-12 flex items-center">${p.nombre}</h3>
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs text-slate-400 uppercase tracking-widest font-medium">Progreso</span>
                    <span class="text-sm font-bold ${p.avance >= 90 ? 'text-green-400' : 'text-orange-400'}">${etiquetaAvance}</span>
                </div>
                <div class="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div class="bg-orange-500 h-full rounded-full transition-all duration-1000" style="width: ${porcentajeMostrado}%"></div>
                </div>
            </div>
        `;
    });

    contenedor.classList.remove('hidden');
    setTimeout(() => {
        contenedor.classList.remove('scale-95', 'opacity-0');
        contenedor.classList.add('scale-100', 'opacity-100');
    }, 10);
    contenedor.scrollIntoView({ behavior: 'smooth' });
}

function cerrarDetalle() {
    const contenedor = document.getElementById('detalleCliente');
    contenedor.classList.add('scale-95', 'opacity-0');
    setTimeout(() => contenedor.classList.add('hidden'), 300);
}