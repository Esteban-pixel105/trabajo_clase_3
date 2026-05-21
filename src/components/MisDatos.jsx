function MisDatos(){

    const productos= [
        {nombre:"Tv",id:1,precio:15000},
        {nombre:"Celular",id:2,precio:50000},
        {nombre:"loqueseaxd",id:3,precio:10000}
    ];

    const listaProductos = productos.map(producto => 
        <li key={producto.id}>
            {producto.nombre} - {producto.precio}
        </li>
    );

    return (
        <ul>
            {listaProductos}
        </ul>
    )
}

export default MisDatos;