let nombre = "";
let vidas = 3;
let nivel = 1;

function mostrarVidas(){
    let corazones = "";

    for(let i=0;i<vidas;i++){
        corazones += "❤️";
    }

    return corazones;
}

function iniciarJuego(){

    nombre =
    document.getElementById("nombreJugador").value;

    if(nombre === ""){
        alert("Escribe tu nombre");
        return;
    }

    cargarNivel1();
}

function perderVida(){

    vidas--;

    if(vidas <= 0){
        derrota();
    }
}

function cargarNivel1(){

    document.getElementById("juego").innerHTML = `

    <h1>Bosque Lúgubre</h1>

    <p class="vidas">${mostrarVidas()}</p>

    <img src="img/bosque.jpg">

    <p>
    ${nombre}, entras a un bosque oscuro.
    Escuchas ruidos extraños entre los árboles.
    </p>

    <p>¿Qué haces?</p>

    <button onclick="nivel2()">
    Seguir por el sendero iluminado
    </button>

    <button onclick="errorBosque()">
    Entrar a la niebla oscura
    </button>

    `;
}

function errorBosque(){

    perderVida();

    if(vidas > 0){
        cargarNivel1();
        alert("La niebla estaba llena de criaturas. Pierdes una vida.");
    }
}

function nivel2(){

    document.getElementById("juego").innerHTML = `

    <h1>Mina de Oro</h1>

    <p class="vidas">${mostrarVidas()}</p>

    <img src="img/mina.jpg">

    <p>
    Encuentras una mina abandonada llena de oro.
    Pero algunas partes están a punto de derrumbarse.
    </p>

    <p>¿Qué haces?</p>

    <button onclick="errorMina()">
    Correr dentro de la mina
    </button>

    <button onclick="nivel3()">
    Avanzar lentamente y con cuidado
    </button>

    `;
}

function errorMina(){

    perderVida();

    if(vidas > 0){
        nivel2();
        alert("Un derrumbe casi te aplasta. Pierdes una vida.");
    }
}

function nivel3(){

    document.getElementById("juego").innerHTML = `

    <h1>Jefe Final: Gnomo Guardián</h1>

    <p class="vidas">${mostrarVidas()}</p>

    <img src="img/gnomo.jpg">

    <p>
    Un poderoso gnomo protege el tesoro.
    Debes decidir tu estrategia.
    </p>

    <button onclick="victoria()">
    Usar la Llave Dorada encontrada en la mina
    </button>

    <button onclick="errorGnomo()">
    Atacar sin pensar
    </button>

    `;
}

function errorGnomo(){

    perderVida();

    if(vidas > 0){
        nivel3();
        alert("El gnomo te derrota fácilmente. Pierdes una vida.");
    }
}

function victoria(){

    document.getElementById("juego").innerHTML = `

    <h1>🏆 VICTORIA 🏆</h1>

    <img src="img/victoria.jpg">

    <h2>
    ¡Felicidades ${nombre}!
    </h2>

    <p>
    Has derrotado al Gnomo Guardián y encontrado
    el Tesoro Dorado.
    </p>

    <button onclick="location.reload()">
    Jugar otra vez
    </button>

    `;
}

function derrota(){

    document.getElementById("juego").innerHTML = `

    <h1>☠ GAME OVER ☠</h1>

    <img src="img/derrota.jpg">

    <p>
    Has perdido todas tus vidas.
    La aventura terminó.
    </p>

    <button onclick="location.reload()">
    Intentar otra vez
    </button>

    `;
}