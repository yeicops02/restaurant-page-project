import img1 from "./images/img1.webp";
import img2 from "./images/img2.webp";
import img3 from "./images/img3.webp";
import img4 from "./images/img4.webp";
import img5 from "./images/img5.webp";
import img6 from "./images/img6.webp";
import img7 from "./images/img7.webp";
import img8 from "./images/img8.webp";
import img9 from "./images/img9.webp";

export function cargarMenu() {
    const divMainMenu = document.createElement('div')
    divMainMenu.className = 'div-main-menu'


    const divContenedor = document.createElement('div')
    divContenedor.className = 'block-container'

    const title = document.createElement('h2')
    title.textContent = 'Platillos'
    title.className = 'title-platillos'



    const card = document.createElement('article')
    card.className = 'card'

    const div = document.createElement('div')
    div.className = 'card__container-img'

    const imagen = document.createElement('img')
    imagen.src = img1
    imagen.className = 'card__img'

    const tituloFood = document.createElement('p')
    tituloFood.textContent = 'Pollo Crujiente'
    tituloFood.className = 'card__titulo'


    const description = document.createElement('p')
    description.textContent = 'Es un platillo irresistible que combina una textura dorada y crocante por fuera con una carne suave y jugosa por dentro. Su preparación consiste en piezas de pollo marinadas con una mezcla de especias y hierbas aromáticas que realzan su sabor, luego se empanizan cuidadosamente y se fríen hasta obtener una capa crujiente perfecta.'
    description.className = 'card__text'

    const button = document.createElement('button')
    button.setAttribute('type', 'button')
    button.className = 'card__button'
    button.textContent = '$375.00'

    div.appendChild(imagen)
    card.append(div, tituloFood, description, button)


    /************************************************************************* */

    const card2 = document.createElement('article')
    card2.className = 'card'

    const div2 = document.createElement('div')
    div2.className = 'card__container-img'

    const imagen2 = document.createElement('img')
    imagen2.src = img2
    imagen2.className = 'card__img'


    const tituloFood2 = document.createElement('p')
    tituloFood2.textContent = 'Tacos al Pastor'
    tituloFood2.className = 'card__titulo'


    const description2 = document.createElement('p')
    description2.textContent = 'Son una verdadera joya de la cocina mexicana. Preparados con carne de cerdo marinada en una mezcla de chiles, achiote y especias, se cocinan lentamente en un trompo hasta obtener una textura jugosa y un sabor inconfundible. Cada porción se sirve en tortillas de maíz calientes, acompañadas con piña, cebolla y cilantro, creando una combinación perfecta de sabores dulces, salados y picantes.'
    description2.className = 'card__text'

    const button2 = document.createElement('button')
    button2.setAttribute('type', 'button')
    button2.className = 'card__button'
    button2.textContent = '$250.00'

    div2.appendChild(imagen2)
    card2.append(div2, tituloFood2, description2, button2)
    
      /************************************************************************* */

    const card3 = document.createElement('article')
    card3.className = 'card'

    const div3 = document.createElement('div')
    div3.className = 'card__container-img'

    const imagen3 = document.createElement('img')
    imagen3.src = img3
    imagen3.className = 'card__img'


    const tituloFood3 = document.createElement('p')
    tituloFood3.textContent = 'Ramen'
    tituloFood3.className = 'card__titulo'


    const description3 = document.createElement('p')
    description3.textContent = 'Plato tradicional japonés que combina sabores intensos y texturas reconfortantes. Se prepara con una base de caldo aromático, elaborado a fuego lento con ingredientes como huesos, especias y salsa de soya, lo que le da un sabor profundo y lleno de carácter. En este caldo se sirven fideos suaves y elásticos, acompañados con carne de cerdo, huevo marinado, cebollín y vegetales frescos.'
    description3.className = 'card__text'

    const button3 = document.createElement('button')
    button3.setAttribute('type', 'button')
    button3.className = 'card__button'
    button3.textContent = '$300.00'

    div3.appendChild(imagen3)
    card3.append(div3, tituloFood3, description3, button3)
    

    /************************************************************************* */

    const card4 = document.createElement('article')
    card4.className = 'card'

    const div4 = document.createElement('div')
    div4.className = 'card__container-img'

    const imagen4 = document.createElement('img')
    imagen4.src = img4
    imagen4.className = 'card__img'


    const tituloFood4 = document.createElement('p')
    tituloFood4.textContent = 'Espagueti a la Pomodoro'
    tituloFood4.className = 'card__titulo'


    const description4 = document.createElement('p')
    description4.textContent = 'El espagueti al pomodoro es un clásico de la gastronomía italiana que destaca por su sencillez y su sabor auténtico. Preparado con una deliciosa salsa de tomate natural, ajo, albahaca fresca y un toque de aceite de oliva, este platillo ofrece una combinación perfecta entre lo fresco y lo aromático. Los fideos se cocinan al dente para conservar su textura ideal y se mezclan con la salsa hasta absorber todo su sabor.'
    description4.className = 'card__text'

    const button4 = document.createElement('button')
    button4.setAttribute('type', 'button')
    button4.className = 'card__button'
    button4.textContent = '$270.00'

    div4.appendChild(imagen4)
    card4.append(div4, tituloFood4, description4, button4)
    
  /************************************************************************* */

    const card5 = document.createElement('article')
    card5.className = 'card'


    const div5 = document.createElement('div')
    div5.className = 'card__container-img'

    const imagen5 = document.createElement('img')
    imagen5.src = img5
    imagen5.className = 'card__img'


    const tituloFood5 = document.createElement('p')
    tituloFood5.textContent = 'Ribeye con salsa de vino tinto'
    tituloFood5.className = 'card__titulo'


    const description5 = document.createElement('p')
    description5.textContent = 'El Ribeye con salsa de vino tinto es una experiencia gourmet que combina la jugosidad de uno de los cortes más selectos con el sabor profundo y elegante del vino. Nuestro ribeye se asa a la perfección, resaltando su marmoleo natural que le otorga una textura tierna y un sabor inigualable. La carne se baña con una reducción de vino tinto, hierbas finas y un toque de mantequilla, creando una salsa rica y aromática que realza cada bocado.'
    description5.className = 'card__text'

    const button5 = document.createElement('button')
    button5.setAttribute('type', 'button')
    button5.className = 'card__button'
    button5.textContent = '$500.00'

    div5.appendChild(imagen5)
    card5.append(div5, tituloFood5, description5, button5)
    
  /************************************************************************* */

    const card6 = document.createElement('article')
    card6.className = 'card'

    const div6 = document.createElement('div')
    div6.className = 'card__container-img'

    const imagen6 = document.createElement('img')
    imagen6.src = img6
    imagen6.className = 'card__img'


    const tituloFood6 = document.createElement('p')
    tituloFood6.textContent = 'Sushi'
    tituloFood6.className = 'card__titulo'


    const description6 = document.createElement('p')
    description6.textContent = 'El sushi es una exquisita expresión de la gastronomía japonesa que combina frescura, equilibrio y arte en cada bocado. Elaborado con arroz sazonado con vinagre, pescado fresco y vegetales cuidadosamente seleccionados, este platillo ofrece una experiencia llena de sabor y textura. Su presentación colorida y delicada refleja la armonía y precisión características de la cocina oriental.'
    description6.className = 'card__text'

    const button6 = document.createElement('button')
    button6.setAttribute('type', 'button')
    button6.className = 'card__button'
    button6.textContent = '$400.00'

    div6.appendChild(imagen6)
    card6.append(div6, tituloFood6, description6, button6)
    

  /************************************************************************* */

    const card7 = document.createElement('article')
    card7.className = 'card'

    const div7 = document.createElement('div')
    div7.className = 'card__container-img'

    const imagen7 = document.createElement('img')
    imagen7.src = img7
    imagen7.className = 'card__img'


    const tituloFood7 = document.createElement('p')
    tituloFood7.textContent = 'Arroz Chino'
    tituloFood7.className = 'card__titulo'


    const description7 = document.createElement('p')
    description7.textContent = 'El arroz chino es un platillo clásico de la cocina oriental que destaca por su sabor único y su combinación de ingredientes frescos. Preparado con arroz salteado al wok, verduras crujientes, huevo, soya y un toque de aceite de ajonjolí, cada bocado ofrece una mezcla perfecta de aromas y texturas. Su equilibrio entre lo dulce, salado y umami lo convierte en una opción deliciosa y muy popular.'
    description7.className = 'card__text'

    const button7 = document.createElement('button')
    button7.setAttribute('type', 'button')
    button7.className = 'card__button'
    button7.textContent = '$220.00'

    div7.appendChild(imagen7)
    card7.append(div7, tituloFood7, description7, button7)
    
  /************************************************************************* */

    const card8 = document.createElement('article')
    card8.className = 'card'

    const div8 = document.createElement('div')
    div8.className = 'card__container-img'

    const imagen8 = document.createElement('img')
    imagen8.src = img8
    imagen8.className = 'card__img'


    const tituloFood8 = document.createElement('p')
    tituloFood8.textContent = 'Hamburguesa Clásica'
    tituloFood8.className = 'card__titulo'


    const description8 = document.createElement('p')
    description8.textContent = 'La hamburguesa es un clásico irresistible que combina sabor, textura y frescura en cada mordida. Preparada con carne 100% de res jugosa y sazonada, se sirve en un pan suave y ligeramente tostado, acompañada de queso fundido, lechuga fresca, jitomate y una mezcla especial de salsas. Su equilibrio entre lo crujiente, lo tierno y lo jugoso la convierte en una opción favorita para cualquier ocasión.'
    description8.className = 'card__text'

    const button8 = document.createElement('button')
    button8.setAttribute('type', 'button')
    button8.className = 'card__button'
    button8.textContent = '$300.00'

    div8.appendChild(imagen8)
    card8.append(div8, tituloFood8, description8, button8)
    

  /************************************************************************* */

    const card9 = document.createElement('article')
    card9.className = 'card'


    const div9 = document.createElement('div')
    div9.className = 'card__container-img'

    const imagen9 = document.createElement('img')
    imagen9.src = img9
    imagen9.className = 'card__img'


    const tituloFood9 = document.createElement('p')
    tituloFood9.textContent = 'Pizza Italiana'
    tituloFood9.className = 'card__titulo'


    const description9 = document.createElement('p')
    description9.textContent = 'La pizza italiana es un ícono de la gastronomía mundial, reconocida por su masa delgada, bordes dorados y sabor auténtico. Se elabora con una base de salsa de tomate natural, queso mozzarella derretido y los ingredientes más frescos, como albahaca, jamón, pepperoni o vegetales de temporada. Su cocción al horno resalta los aromas y logra una textura perfecta: crujiente por fuera y suave por dentro.'
    description9.className = 'card__text'

    const button9 = document.createElement('button')
    button9.setAttribute('type', 'button')
    button9.className = 'card__button'
    button9.textContent = '$350.00'

    div9.appendChild(imagen9)
    card9.append(div9, tituloFood9, description9, button9)
    
    divContenedor.append(card, card2, card3, card4, card5, card6, card7, card8, card9)
    divMainMenu.append(title, divContenedor)
    return {divMainMenu}
}