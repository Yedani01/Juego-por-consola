import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


import Main from "./main.js";
// import { mostrar_alerta,mostrar_consola} from "./Metodos.js";
// class Persona extends Main{
//     #nombre;
//     #apellido;
//     #edad;
//     #sexo;



//     constructor(nombre,apellido,edad,sexo){
//         super();
//         this.#nombre = nombre;
//         this.#apellido = apellido;
//         this.#edad = edad;
//         this.#sexo = sexo;

//     }
//     setNombre(nombre){
//         this.#nombre = nombre;

//     }
//     getNombre(){
//         return this.#nombre;
//     }


    
//     mostrar(){
//         console.log(`nombre:${this.#nombre},apellido ${this.#apellido},Edad:${this.#edad},sexo:${this.#sexo}`);
//     }
//     #saludar(){//metodo privado #
//         console.log("Hola")
//     }
//     setNombre(nombre){
//         this.#nombre = nombre;
        
//     }

// }

// let Persona1 = new Persona("Yedani","Tecla",21,"F");
// Persona1.mostrar();
// Persona1.setNombre("test");
// Persona1.mostrar();
// mostrar_alerta();
// Persona1.mostrar_info();
// mostrar_consola();
// // let objecto = new Main();
// // objecto.mostrar_info();



let goku = 1000;
let vegeta = 1000;

const ataqueGoku = () => {
    vegeta -= 400;
    console.log(`¡Goku ataca! Vida de Vegeta: ${vegeta}`);
}

const ataqueVegeta = () => {
    goku -= 400;
    console.log(`¡Vegeta ataca! Vida de Goku: ${goku}`);
}

while (goku > 0 && vegeta > 0) {
    ataqueGoku();
    if (vegeta <= 0) {
        console.log("¡Goku gana!");
        break;
    }
    ataqueVegeta();
    if (goku <= 0) {
        console.log("¡Vegeta gana!");
        break;
    }
}


