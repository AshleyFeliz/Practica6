const express = require('express')
const app = express()

app.use(express.json())

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos)
})

// GET - Obtener un producto por id
app.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const producto = productos.find(p => p.id === id)

    if (!producto) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json(producto)
})


// ============================================================
// PRÁCTICA 6: Rutas CRUD de la API
// ============================================================

// POST - Crear un producto
app.post('/productos', (req, res) => {
    const { nombre, descripcion, precio } = req.body || {}

    if (
        typeof nombre !== 'string' || nombre.trim() === '' ||
        typeof descripcion !== 'string' || descripcion.trim() === '' ||
        precio === undefined || precio === null || precio === ''
    ) {
        return res.status(400).json({
            mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
        })
    }

    const precioNumerico = parseFloat(precio)
    if (!Number.isFinite(precioNumerico) || precioNumerico <= 0) {
        return res.status(400).json({ mensaje: 'El precio debe ser un número mayor que cero' })
    }

    const id = Math.max(0, ...productos.map(producto => producto.id)) + 1
    const nuevoProducto = { id, nombre, descripcion, precio: precioNumerico }
    productos.push(nuevoProducto)

    res.status(201).json(nuevoProducto)
})

// PUT - Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const indice = productos.findIndex(producto => producto.id === id)

    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    const { nombre, descripcion, precio } = req.body || {}
    if (
        typeof nombre !== 'string' || nombre.trim() === '' ||
        typeof descripcion !== 'string' || descripcion.trim() === '' ||
        precio === undefined || precio === null || precio === ''
    ) {
        return res.status(400).json({
            mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
        })
    }

    const precioNumerico = parseFloat(precio)
    if (!Number.isFinite(precioNumerico) || precioNumerico <= 0) {
        return res.status(400).json({ mensaje: 'El precio debe ser un número mayor que cero' })
    }

    const productoActualizado = { id: productos[indice].id, nombre, descripcion, precio: precioNumerico }
    productos[indice] = productoActualizado

    res.status(200).json(productoActualizado)
})

// DELETE - Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const indice = productos.findIndex(producto => producto.id === id)

    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    const [productoEliminado] = productos.splice(indice, 1)
    res.status(200).json({
        mensaje: 'Producto eliminado',
        producto: productoEliminado
    })
})

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})
