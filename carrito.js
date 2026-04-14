const agregarAlCarrito = (frutaId)=> {
    if (frutaId > 0) {
        let resultado = productos.find ((producto)=> producto.id === parseInt(frutaId))
        if (resultado !== undefined) {
            carritoFrutas.push(resultado)
            almacenarCarrito(carritoFrutas)
        }
    }
}

const almacenarCarrito = (carritoFrutas)=> {
    if (carritoFrutas.length > 0) {
        localStorage.setItem("carritoFrutas", JSON.stringify(carritoFrutas))
    }
}

const recuperarCarrito = ()=> {
    return JSON.parse(localStorage.getItem("carritoFrutas")) || []
   // if(localStorage.getItem("carritoFrutas")) {
        //return JSON.parse(localStorage.getItem("carritoFrutas"))
   // } else {
      //  return []
   // }
}

const carritoFrutas = recuperarCarrito()




