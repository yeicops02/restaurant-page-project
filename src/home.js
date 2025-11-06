export function cargarHomePage () {
        const divMainHome = document.createElement('div')
        divMainHome.className = 'div-main-home'
        
        const tituloPrincipal = document.createElement('h1')
        tituloPrincipal.className = 'content__title'
        tituloPrincipal.textContent = 'Duchin Wolf'
    
    
        const parrafo_1 = document.createElement('p')
        parrafo_1.className = 'content__first-text'
        parrafo_1.textContent = `El restaurante Dchuin Wolf es un lugar único que combina elegancia, sabor y una
                atmósfera acogedora inspirada en la naturaleza salvaje. Su diseño interior mezcla materiales rústicos como
                la madera y la piedra con una iluminación cálida que invita a disfrutar de una experiencia gastronómica
                relajada y sofisticada. Desde el momento en que los clientes cruzan la puerta, son recibidos por un ambiente
                que evoca la libertad y el espíritu del lobo, símbolo de fuerza y comunidad, valores que definen la esencia
                del lugar.`
    
        const parrafo_2 = document.createElement('p')
        parrafo_2.className = 'content__second-text'
        parrafo_2.textContent = `La propuesta culinaria de Dchuin Wolf se basa en la fusión de sabores
                tradicionales con un toque contemporáneo. Cada platillo es elaborado con ingredientes frescos y locales,
                destacando carnes a la parrilla, pastas artesanales y postres caseros que deleitan incluso a los paladares
                más exigentes. Además, el restaurante ofrece una selecta carta de vinos y cocteles de autor que complementan
                a la perfección cada comida. Dchuin Wolf no solo es un sitio para comer, sino un espacio para compartir
                momentos memorables alrededor de una mesa llena de sabor y creatividad.`
        
        divMainHome.append(tituloPrincipal, parrafo_1, parrafo_2)
        return {divMainHome}


    
} 