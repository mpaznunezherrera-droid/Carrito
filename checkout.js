const tableBody = document.querySelector('tbody')
const btnComprar = document.getElementById('btnComprar')

function retornarTablaHTML(producto) {
    return `<tr>
                <td>${producto.id}</td>
                <td>${producto.nombre}</td>
                <td>${producto.precio}</td>
                <td>${producto.imegen}<img src="images/icon-fruits-64.png" width="24px"></td>
            </tr>`
}

if(carritoFrutas.length > 0) {
    carritoFrutas.forEach((producto)=> {
        tableBody.innerHTML += retornarTablaHTML(producto)
    });
}

btnComprar.addEventListener('click', ()=> {
    alert('¡Gracias por tu compra!');
    carritoFrutas.length = 0;
    localStorage.removeItem('carritofrutas');
    tableBody.innerHTML =  '' ;

});





