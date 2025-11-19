class Banco {
  saldoDisponible = 0;
  // monto que ingresa el usuario
  montoUsser = 0;
  // movimientos -> ahorrar y retirar|arreglo con tipo -> ahorros y retiros, monto, fecha
  movimientos = [];

  constructor() {
    this.saldoDisponible = 0;
    this.montoUsser = 0;
    this.movimientos = [];
    this.cargar();
    this.actualizar();
  }

  // para guardar en el local storage
  guardar() {
    localStorage.setItem('banco', JSON.stringify({
      saldoDisponible: this.saldoDisponible,
      movimientos: this.movimientos
    }));
  }
// si se actualiza, los datos quedan guardados 
  // si ya hay datos guardados, ps cargarlos
  cargar() {
    const datos = JSON.parse(localStorage.getItem('banco'));
    if (datos) {
      this.saldoDisponible = datos.saldoDisponible;
      this.movimientos = datos.movimientos;
    }
  }
  
  // agregar ahorro o retiro
  agregar(tipo, monto) {
    // unshift -> es como una pila, lo emte al inicio del arregloo
    this.movimientos.unshift({ 
      tipo, 
      monto, 
      fecha: new Date().toLocaleString('es-MX') 
    });
    // guardar el movimiento
    this.guardar();
  }

  // para q de click en llas tarjetas
  seleccionar(valor) {
    this.montoUsser += valor;
    // actuzliza el saldo
    this.actualizar();
  }

// pal btn ahorrar
  ahorrar() {
    if (this.montoUsser === 0) return;

    // agregar el ahorro
    this.saldoDisponible += this.montoUsser;
    this.agregar('ahorro', this.montoUsser);

    // limpiar el monto
    this.montoUsser = 0;

    this.actualizar();
  }

// pal btn retirar
  retirar() {
    if (this.montoUsser === 0) return;

    // validacion de salgo negativo
    if (this.montoUsser > this.saldoDisponible) {
      alert('Saldo insuficiente');
      return;
    }

    // quitarle lo q retire
    this.saldoDisponible -= this.montoUsser;
    this.agregar('retiro', this.montoUsser);

    // limpiar el monto
    this.montoUsser = 0;
    this.actualizar();
  }

  // pa actualizar el monto
  actualizar() {
    // saldo y monto usser actual
    document.getElementById('dinero').textContent = `$${this.saldoDisponible}`;
    document.getElementById('montoUsser').textContent = `$${this.montoUsser}`;

    // desactiar btn si el monto es 0
    document.getElementById('btnAhorrar').disabled = this.montoUsser === 0;
    document.getElementById('btnRetirar').disabled = this.montoUsser === 0 || this.saldoDisponible === 0;

    // hacer el historial de ahorro y retiro
    const historial = document.getElementById('historial');
    historial.innerHTML = '';

    this.movimientos.forEach(m => {
      const li = document.createElement('li');
      li.textContent = `${m.tipo.toUpperCase()} || $${m.monto} || ${m.fecha}`;
      historial.appendChild(li);
    });

  }
}

// instanciar la clase 
const bank = new Banco();

// para q funcione las trarjetas del dinero
document.querySelectorAll('.tarjeta').forEach(card => {
  // sacar lo del h3
  card.addEventListener('click', () => {
    // saca el texto
    const texto = card.querySelector('h3').innerText;
    // saca el valor 
    const valor = parseInt(texto.replace('$', ''));
    bank.seleccionar(valor);
  });
});

// botpnes
document.getElementById('btnAhorrar').addEventListener('click', () => bank.ahorrar());
document.getElementById('btnRetirar').addEventListener('click', () => bank.retirar());