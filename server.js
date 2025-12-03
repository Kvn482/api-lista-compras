const express = require('express')
const cors = require("cors")
const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
    res.send('Backend funcionando ✔')
})

const productos = [
    { id: "1", productName: "KEVIN", checked: true },
    { id: "2", productName: "ANA", checked: false }
]

app.get('/productos', (req, res) => {
    res.json(productos)
})

app.post('/productos', (req, res) => {
    const { id, productName, checked } = req.body;

    if (!productName || !id) {
        return res.status(400).json({ error: "Faltan datos" });
    }

    const nuevoProducto = { id, productName, checked: checked || false };
    productos.push(nuevoProducto);

    res.json({
        mensaje: "Producto agregado correctamente",
        producto: nuevoProducto
    });
});

app.put('/productos', (req, res) => {
    const { id } = req.body
    const index = productos.findIndex(item => item.id === id)

    productos[index]['checked'] = !productos[index]['checked']

    res.json({
        mensaje: `Producto ${productos[index]['checked'] ? 'checkeado' : 'uncheckeado'} correctamente`,
        id: id
    });
})

app.delete('/productos', (req, res) => {
    const { id } = req.body
    const index = productos.findIndex(item => item.id === id)

    productos.splice(index, 1)

    res.json({
        mensaje: `Producto eliminado correctamente`,
        id: id
    });
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
