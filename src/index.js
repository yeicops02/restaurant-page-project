import "./styles.css";
import {cargarHomePage} from "./home.js"
import { cargarMenu } from "./menu.js";
import {cargarContactoPage} from "./contact.js";

//Selección de elementos
const contenedor = document.querySelector('#content')
const botonHome = document.querySelector('.nav__button-home')
const botonMenu = document.querySelector('.nav__button-menu')
const botonContacto = document.querySelector('.nav__button-contact')


//Elementos creados dinamicamente, se devuelven en objetos y se usa destructuring para ingresarlos al DOM
const {divMainHome} = cargarHomePage();
const {divMainMenu} = cargarMenu();
const {divMainContacto} = cargarContactoPage();


//Carga inicial del index.html
contenedor.appendChild(divMainHome)
botonHome.classList.add('isActive')


//Listeners
botonHome.addEventListener('click', () => {
    if(botonMenu.classList.contains('isActive') || botonContacto.classList.contains('isActive')){
        [botonMenu, botonContacto].forEach(btn => btn.classList.remove('isActive'));
        botonHome.classList.add('isActive')
    }

    if(contenedor.firstElementChild.classList.contains('div-main-menu') || contenedor.firstElementChild.classList.contains('div-main-contacto')){
        contenedor.firstElementChild.remove()
        contenedor.append(divMainHome)
    }
})

botonMenu.addEventListener('click', () => {
    if(botonHome.classList.contains('isActive') || botonContacto.classList.contains('isActive')) {
        botonHome.classList.remove('isActive')
        botonContacto.classList.remove('isActive')

        botonMenu.classList.add('isActive')
    }


    if(contenedor.firstElementChild.classList.contains('div-main-home') || contenedor.firstElementChild.classList.contains('div-main-contacto')){
        contenedor.firstElementChild.remove()
        contenedor.append(divMainMenu)
    } 
        

})

botonContacto.addEventListener('click', () => {
    if(botonHome.classList.contains('isActive') || botonMenu.classList.contains('isActive')){
        botonHome.classList.remove('isActive')
        botonMenu.classList.remove('isActive')

        botonContacto.classList.add('isActive')
    }

    if(contenedor.firstElementChild.classList.contains('div-main-home') || contenedor.firstElementChild.classList.contains('div-main-menu')) {
        contenedor.firstElementChild.remove()
        contenedor.append(divMainContacto)
    }
})

