// Base de datos de productos (luego puedes reemplazar esto con una base de datos real)
const productos = [
    {
        id: 1,
        nombre: "Gorro Crochet",
        precio: 2.99,
        categoria: "vestimenta",
        descripcion: "Gorro tejido a crochet, suave y colorido.",
        imagen: "https://i.pinimg.com/736x/b4/e4/67/b4e467b41b67df1a4786b8ef53bff8cf.jpg"
    },
    {
        id: 2,
        nombre: "Gorro Crochet",
        precio: 3.49,
        categoria: "vestimenta",
        descripcion: "Gorro tejido a crochet, combina con diferentes estilos.",
        imagen: "https://i.pinimg.com/736x/76/2c/05/762c05cee6895be8be70168990aa812a.jpg"
    },
    {
        id: 3,
        nombre: "Gorra Crochet",
        precio: 3.99,
        categoria: "vestimenta",
        descripcion: "Gorra hecha a crochet.",
        imagen: "https://i.pinimg.com/736x/2e/a3/01/2ea3012e62d224d6865126f70b4de7be.jpg"
    },
    {
        id: 4,
        nombre: "Bufanda Crochet",
        precio: 3.49,
        categoria: "vestimenta",
        descripcion: "Bufanda cálida tejida a mano.",
        imagen: "https://i.pinimg.com/1200x/d2/2b/b6/d22bb6933850b30cc4b549a2256e288b.jpg"
    },
    {
        id: 5,
        nombre: "Bolso Crochet",
        precio: 2.79,
        categoria: "vestimenta",
        descripcion: "Bolso tejido, ideal para el día a día.",
        imagen: "https://i.pinimg.com/736x/5e/8d/9d/5e8d9dbee29d1e2c701fa7ec03420806.jpg"
    },
    {
        id: 6,
        nombre: "Pantuflas Crochet",
        precio: 4.29,
        categoria: "calzado",
        descripcion: "Pantuflas cómodas hechas a crochet.",
        imagen: "https://i.pinimg.com/1200x/d2/58/67/d258673f394993f6ac9bd56932cb0317.jpg"
    },
    {
        id: 7,
        nombre: "Cartera Crochet",
        precio: 5.99,
        categoria: "vestimenta",
        descripcion: "Cartera tejida a mano, resistente y elegante.",
        imagen: "https://i.pinimg.com/1200x/04/21/5c/04215c8f04d8d9f66f72299cc44a04e4.jpg"
    },
    {
        id: 8,
        nombre: "Colgante de Pared",
        precio: 7.99,
        categoria: "accesorios",
        descripcion: "Ideal para colgar plantas y adornos que mejoran el aspecto del hogar.",
        imagen: "https://i.pinimg.com/736x/cd/f0/c6/cdf0c698d03d79d11afc6d3127693aaf.jpg"
    },
    {
        id: 9,
        nombre: "Traje de baño Crochet",
        precio: 4.99,
        categoria: "vestimenta",
        descripcion: "Traje de baño veraniego tejido a crochet.",
        imagen: "https://i.pinimg.com/736x/92/53/c0/9253c0664397767b2cf3f75fbf418c59.jpg"
    },
    {
        id: 10,
        nombre: "Botas Crochet",
        precio: 6.49,
        categoria: "calzado",
        descripcion: "Estas botas son muy cómodas.",
        imagen: "https://i.pinimg.com/736x/5d/2d/26/5d2d26acf8005034f99a5e7be5ed2041.jpg"
    },
    {
        id: 11,
        nombre: "botas Crochet",
        precio: 2.49,
        categoria: "calzado",
        descripcion: "Botas altas.",
        imagen: "https://i.pinimg.com/736x/8e/1f/82/8e1f82eb136f832189d8254344f5f7b5.jpg"
    },
    {
        id: 12,
        nombre: "Monedero Crochet",
        precio: 1.99,
        categoria: "accesorios",
        descripcion: "Ideal cuando solo quieres llevar lo personal.",
        imagen: "https://i.pinimg.com/736x/b9/ab/3c/b9ab3c34502de37a1246d16ed59d78ef.jpg"
    },
    {
        id: 13,
        nombre: "Alfombra Crochet",
        precio: 5.49,
        categoria: "accesorios",
        descripcion: "Alfombras ideales para tus espacios.",
        imagen: "https://i.pinimg.com/736x/6a/52/79/6a52792e6105a8ec44f930d288f2bf7a.jpg"
    },
    {
        id: 14,
        nombre: "Alfombra Crochet",
        precio: 8.99,
        categoria: "accesorios",
        descripcion: "Alfombra ideal para decorar tu hogar.",
        imagen: "https://i.pinimg.com/736x/11/95/82/1195825ee619f5ac1d3929b5df67cf3b.jpg"
    },
    {
        id: 15,
        nombre: "bolso Crochet",
        precio: 3.99,
        categoria: "vestimenta",
        descripcion: "Para que tu estilo sea unico.",
        imagen: "https://i.pinimg.com/1200x/a2/fa/cd/a2facd148b510fb4fa14c98daf97a05a.jpg"
    },
    {
        id: 16,
        nombre: "Juego de baño Crochet",
        precio: 3.99,
        categoria: "accesorios",
        descripcion: "juegos de baño, comedor y cocina todo lo que necesitas.",
        imagen: "https://i.pinimg.com/736x/d2/c5/cf/d2c5cf4171bb04cd7fec5deee43b2831.jpg"
    }
];

// Función para mostrar productos
function mostrarProductos(categoria = 'todos') {
    const contenedor = document.getElementById('productos');
    contenedor.innerHTML = '';

    const productosFiltrados = categoria === 'todos' 
        ? productos 
        : productos.filter(producto => producto.categoria === categoria);

    productosFiltrados.forEach(producto => {
        const productoElement = document.createElement('div');
        productoElement.className = 'producto';
        productoElement.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img">
            <div class="producto-info">
                <h3 class="producto-titulo">${producto.nombre}</h3>
                <p class="producto-desc">${producto.descripcion}</p>
            </div>
        `;
        contenedor.appendChild(productoElement);
    });
}

// Filtrado por categoría
document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filtro-btn.active').classList.remove('active');
        btn.classList.add('active');
        mostrarProductos(btn.dataset.categoria);
    });
});

// Mostrar todos los productos al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos();
});