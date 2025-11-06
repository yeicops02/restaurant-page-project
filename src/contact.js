import icono1 from "./images/icono1.svg";
import icono2 from "./images/icono2.svg";
import icono3 from "./images/icono3.svg";
import icono4 from "./images/icono4.svg";


export function cargarContactoPage () {

    const divMainContacto = document.createElement('div')
    divMainContacto.className = 'div-main-contacto'

    const titulo =  document.createElement('h2')
    titulo.textContent = 'Contáctanos'
    titulo.className = 'container__titulo'

    const description =  document.createElement('p')
    description.textContent = `En Dchuin Wolf, nos encanta escuchar a nuestros clientes. Si tienes alguna pregunta, sugerencia o deseas realizar una reservación, no dudes en ponerte en contacto con nosotros. Nuestro equipo estará encantado de atenderte y ofrecerte la mejor experiencia posible.
    
    Puedes visitarnos en nuestro restaurante, llamarnos por teléfono o enviarnos un mensaje a través del formulario de contacto. ¡Tu opinión es muy importante para nosotros! En Dchuin Wolf, cada detalle cuenta y tu satisfacción es nuestra prioridad.`
    description.className = 'container__description'

    const tituloSecundario =  document.createElement('h3')
    tituloSecundario.className = 'container__leyenda'
    tituloSecundario.textContent = 'Información de Contacto'


    const containerCard = document.createElement('div')
    containerCard.className = 'container__card'

    const card =  document.createElement('article')
    card.className = 'card'
    const icono =  document.createElement('img')
    icono.className = 'card__svg'
    icono.src = icono1

    const parrafo =  document.createElement('p')
    parrafo.textContent = 'Teléfono'
    parrafo.className = 'card__medio'

    const contacto = document.createElement('p')
    contacto.textContent = '+1 (555) 123-4567'
    contacto.className = 'card__contacto'


    const card2 =  document.createElement('article')
    card2.className = 'card'

    const icono_2 =  document.createElement('img')
    icono_2.className = 'card__svg'
    icono_2.src = icono2

    const parrafo2 =  document.createElement('p')
    parrafo2.textContent = 'E-mail'
    parrafo2.className = 'card__medio'

    const contacto2 = document.createElement('p')
    contacto2.textContent = 'contac@duchinwolf.com'
    contacto2.className = 'card__contacto'


    const card3 =  document.createElement('article')
    card3.className = 'card'

    const icono_3 =  document.createElement('img')
    icono_3.className = 'card__svg'
    icono_3.src = icono3
    const parrafo3 =  document.createElement('p')
    parrafo3.textContent = 'Ubicación'
    parrafo3.className = 'card__medio'
    const contacto3 = document.createElement('p')
    contacto3.textContent = 'Av. P.º de la Reforma 509-Piso 56, Cuauhtémoc, 06500 Ciudad de México, CDMX'
    contacto3.className = 'card__contacto'


    const card4 =  document.createElement('article')
    card4.className = 'card'
    const icono_4 =  document.createElement('img')
    icono_4.className = 'card__svg'
    icono_4.src = icono4
    const parrafo4 =  document.createElement('p')
    parrafo4.textContent = 'Horario'
    parrafo4.className = 'card__medio'
    const contacto4 = document.createElement('p')
    contacto4.textContent = `Lunes - Sábado: 12:00 PM - 10:00PM`
    contacto4.className = 'card__contacto'


    card.append(icono, parrafo, contacto)
    card2.append(icono_2, parrafo2, contacto2)
    card3.append(icono_3, parrafo3, contacto3)
    card4.append(icono_4, parrafo4, contacto4)
    containerCard.append(card, card2, card3, card4)
    
    divMainContacto.append(titulo, description, tituloSecundario, containerCard)

    return {divMainContacto}
}