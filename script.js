let grafico;

document
.getElementById("calcular")
.addEventListener("click", calcular);

function calcular(){

    let capital = Number(document.getElementById("capital").value);

    let aporte = Number(document.getElementById("aporte").value);

    let tasa = Number(document.getElementById("tasa").value);

    let anios = Number(document.getElementById("anios").value);

    if(capital<=0 || tasa<=0 || anios<=0){

        alert("Completa correctamente todos los campos.");

        return;

    }

    let saldo = capital;

    let datos=[];

    let etiquetas=[];

    for(let i=1;i<=anios;i++){

        saldo = saldo * (1+tasa/100);

        saldo += aporte*12;

        datos.push(saldo.toFixed(2));

        etiquetas.push("Año "+i);

    }

    let aportado = capital + (aporte*12*anios);

    let interes = saldo-aportado;

    document.getElementById("capitalFinal").innerHTML=
    "$"+saldo.toFixed(2);

    document.getElementById("aportado").innerHTML=
    "$"+aportado.toFixed(2);

    document.getElementById("ganancia").innerHTML=
    "$"+interes.toFixed(2);

    if(grafico){

        grafico.destroy();

    }

    let ctx=document.getElementById("graficoCapital");

    grafico=new Chart(ctx,{

        type:"line",

        data:{

            labels:etiquetas,

            datasets:[{

                label:"Crecimiento del Capital",

                data:datos,

                borderColor:"#d4af37",

                backgroundColor:"rgba(212,175,55,.15)",

                borderWidth:3,

                fill:true,

                tension:.4

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    labels:{

                        color:"white"

                    }

                }

            },

            scales:{

                x:{

                    ticks:{

                        color:"white"

                    }

                },

                y:{

                    ticks:{

                        color:"white"

                    }

                }

            }

        }

    });

}/*=========================================
            BUSCADOR
=========================================*/

const botonBuscar = document.getElementById("searchButton");

botonBuscar.addEventListener("click", buscarTema);

function buscarTema(){

    let texto = document
    .getElementById("searchInput")
    .value
    .toLowerCase()
    .trim();

    if(texto.includes("finanza")){

        document
        .getElementById("finanzas")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;

    }

    if(texto.includes("gestion") || texto.includes("dinero")){

        document
        .getElementById("gestion")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;

    }

    if(texto.includes("invert")){

        document
        .getElementById("invertir")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;

    }

    if(texto.includes("historia")){

        document
        .getElementById("historia")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;

    }

    if(texto.includes("calculadora") ||
       texto.includes("interes")){

        document
        .getElementById("herramientas")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;

    }

    if(texto.includes("quiz")){

        document
        .getElementById("quiz")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;

    }

    alert("No se encontró ese tema.");

}

/*=========================================
        BOTÓN ARRIBA
=========================================*/

const btnTop=document.getElementById("btnTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        btnTop.style.display="block";

    }else{

        btnTop.style.display="none";

    }

});

btnTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================================
        ANIMACIONES
=========================================*/

const elementos=document.querySelectorAll(

"section"

);

elementos.forEach(sec=>{

    sec.classList.add("animar");

});

const aparecer=()=>{

    elementos.forEach(sec=>{

        const posicion=sec.getBoundingClientRect().top;

        if(posicion<window.innerHeight-120){

            sec.classList.add("visible");

        }

    });

}

window.addEventListener("scroll",aparecer);

aparecer();

/*=========================================
        MENÚ ACTIVO
=========================================*/

const secciones=document.querySelectorAll("section");

const links=document.querySelectorAll(".menu a");

window.addEventListener("scroll",()=>{

    let actual="";

    secciones.forEach(sec=>{

        const top=sec.offsetTop-150;

        const alto=sec.offsetHeight;

        if(pageYOffset>=top){

            actual=sec.getAttribute("id");

        }

    });

    links.forEach(link=>{

        link.classList.remove("activo");

        if(link.getAttribute("href")==="#"+actual){

            link.classList.add("activo");

        }

    });

});/*=====================================
            QUIZ
=====================================*/

const preguntas = [

{

pregunta:"¿Qué es un presupuesto?",

opciones:[

"Una deuda",

"Un plan para administrar ingresos y gastos",

"Una inversión",

"Un préstamo"

],

correcta:1

},

{

pregunta:"¿Qué porcentaje recomienda la regla 50/30/20 para ahorrar?",

opciones:["10%","15%","20%","40%"],

correcta:2

},

{

pregunta:"¿Qué significa diversificar?",

opciones:[

"Comprar una sola acción",

"Invertir todo en criptomonedas",

"Invertir en distintos activos",

"Ahorrar menos"

],

correcta:2

},

{

pregunta:"¿Qué es el interés compuesto?",

opciones:[

"Intereses sobre intereses",

"Un impuesto",

"Un préstamo",

"Un gasto"

],

correcta:0

},

{

pregunta:"¿Qué representa un activo?",

opciones:[

"Algo que genera valor",

"Una deuda",

"Un gasto",

"Una multa"

],

correcta:0

},

{

pregunta:"¿Cuál es el objetivo del fondo de emergencia?",

opciones:[

"Comprar un auto",

"Viajar",

"Cubrir imprevistos",

"Invertir en bolsa"

],

correcta:2

},

{

pregunta:"¿Qué inversión suele tener menor riesgo?",

opciones:[

"Criptomonedas",

"Plazo fijo",

"Acciones",

"Forex"

],

correcta:1

},

{

pregunta:"¿Qué significa ahorrar?",

opciones:[

"Gastar todo",

"Guardar dinero para el futuro",

"Pedir préstamos",

"Comprar acciones"

],

correcta:1

},

{

pregunta:"¿Qué es un ingreso?",

opciones:[

"Dinero que recibes",

"Una deuda",

"Un gasto",

"Un impuesto"

],

correcta:0

},

{

pregunta:"¿Qué es invertir?",

opciones:[

"Gastar",

"Guardar debajo del colchón",

"Poner el dinero a trabajar",

"Pedir dinero"

],

correcta:2

}

];

let indice=0;

let puntos=0;

const pregunta=document.getElementById("pregunta");

const respuestas=document.getElementById("respuestas");

const numero=document.getElementById("numeroPregunta");

const puntaje=document.getElementById("puntaje");

const barra=document.getElementById("barraProgreso");

const resultado=document.getElementById("resultadoFinal");

const reiniciar=document.getElementById("reiniciarQuiz");

mostrarPregunta();

function mostrarPregunta(){

const actual=preguntas[indice];

pregunta.innerHTML=actual.pregunta;

numero.innerHTML=indice+1;

barra.style.width=((indice+1)/preguntas.length*100)+"%";

respuestas.innerHTML="";

actual.opciones.forEach((opcion,i)=>{

const boton=document.createElement("button");

boton.innerHTML=opcion;

boton.onclick=()=>responder(i);

respuestas.appendChild(boton);

});

}

function responder(opcion){

if(opcion===preguntas[indice].correcta){

puntos++;

puntaje.innerHTML=puntos;

}

indice++;

if(indice<preguntas.length){

mostrarPregunta();

}else{

finalizarQuiz();

}

}

function finalizarQuiz(){

pregunta.innerHTML="¡Quiz Finalizado!";

respuestas.innerHTML="";

barra.style.width="100%";

let mejor=localStorage.getItem("mejorQuiz")||0;

if(puntos>mejor){

localStorage.setItem("mejorQuiz",puntos);

mejor=puntos;

}

resultado.innerHTML=`

<h2>Obtuviste ${puntos} de ${preguntas.length}</h2>

<h3>Mejor Puntaje: ${mejor}</h3>

`;

reiniciar.style.display="block";

}

reiniciar.onclick=()=>{

indice=0;

puntos=0;

puntaje.innerHTML=0;

resultado.innerHTML="";

reiniciar.style.display="none";

mostrarPregunta();

};/*=========================
        MODO CLARO
==========================*/

const tema=document.getElementById("themeToggle");

tema.onclick=()=>{

document.body.classList.toggle("light-mode");

}

/*=========================
        MENÚ
==========================*/

const menu=document.querySelector(".menu");

const toggle=document.querySelector(".menu-toggle");

toggle.onclick=()=>{

menu.classList.toggle("active");

}

/*=========================
        FAQ
==========================*/

document.querySelectorAll(".faq-question")

.forEach(btn=>{

btn.onclick=()=>{

const respuesta=btn.nextElementSibling;

respuesta.style.display=

respuesta.style.display==="block"

?

"none"

:

"block";

}

});

/*=========================
        CONTACTO
==========================*/

document

.getElementById("contactForm")

.addEventListener("submit",

function(e){

e.preventDefault();

document

.getElementById("mensajeEnviado")

.innerHTML=

"✅ Gracias por contactarte con MONETRA.";

this.reset();

});

/*=========================
        CONTADORES
==========================*/

const contadores=document.querySelectorAll(".contador");

contadores.forEach(contador=>{

const actualizar=()=>{

const objetivo=+contador.dataset.target;

const actual=+contador.innerText;

const incremento=Math.ceil(objetivo/100);

if(actual<objetivo){

contador.innerText=actual+incremento;

setTimeout(actualizar,20);

}else{

contador.innerText=objetivo;

}

}

actualizar();

});