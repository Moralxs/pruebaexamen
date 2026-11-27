const express = require(express)
const fs = require(fs)
const pc = require(picocolors)

const app = express()
const port = 5082

const incidencias = require("./DATOS_API/incidencias.json")
const clientes = require("./DATOS_API/clientes.json")

app.use(express.json())

app.use((req, res, next) => {
    res.on("finish", ()=> {
        const status = res.statusCode()
        const statusColors = status < 400 ? pc.green(status) : pc.red(status)
        const metodo = pc.bold(pc.cyan(req.method))
        const url = pc.white(req.url)
        console.log(`[${metodo}] ${url} -> Estado: ${statusColors}`)
        next()
    });
});

app.get('/api/incidencias', (req, res)=> {
    res.json(incidencias)
});

app.get('/api/clientes', (req, res)=>{
    res.json(clientes)
});

app.get('/api/incidencias/:id', (req, res)=>{
    const id = req.params.id
    const incidencia = incidencias.find(c => c.id === id)
    if(!incidencia){
        res.status(404).json({error:"Incidencia no encontrada"})
    }
    res.json(incidencia)

});

app.get('/api/clientes/:id', (req, res)=>{
    const id = Number(req.params.id)
    const cliente = clientes.find(c => c.id === id)
    
    if(!cliente){
        res.status(404).json({error:"cliente no encontrado"})
    }

    res.json(cliente)
});

app.post('/api/incidencias', (req, res)=>{
    const nuevaIncidencia = {
        codigo: 'H' +String(incidencias.length + 1).padStart(3,'0'),
        titulo: req.body.titulo
    }
    incidencias.push(nuevaIncidencia)

    fs.writeFileSystem("./DATOS_API/incidencias.json", JSON.stringify(incidencias, null, 2))
    res.status(201).json(nuevaIncidencia)
})

app.post('/api/clientes', (req, res)=>{
    const nuevoClientes = {
        id: clientes.length + 1,
        nombre: req.body.nombre
    }

    clientes.push(nuevoClientes)

    fs.writeFileSystem("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2))

    res.status(201).json(nuevoClientes)
});

app.put('/api/incidencias/:id', (req,res)=>{
    const id = req.params.id
    const incidencia = incidencias.findIndex(c => c.id === id)
    if(!incidencia){
        res.status(404).json({error:"Incidencia no encontrada"})
    }
    incidencias[incidencia] = {
        id: id,
        titulo: req.body.titulo || incidencias[incidencia].titulo
    }

    fs.writeFileSystem("./DATOS_API/incidencias.json", JSON.stringify(incidencias, null, 2))

    res.json(incidencias[incidencia])

});


add.put('/api/clientes/:id', (req,res) => {
    const id = req.params.id
    const index = clientes.findIndex(c => c.id === id)
    if(!index){
        res.status(404).json({error:"index no encontrado"})
    }

    clientes[index] = {
        id: id, 
        nombre: req.body.nombre || clientes[index].nombre
    }

    fs.writeFileSystem("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2))

    res.json(clientes[index])
})

add.delete('/api/incidencias/:id', (req, res) =>{
    const id = req.params.id
    const index = incidencias.findIndex(c => c.id === id)

    if(!index){
        res.status(404).json({error:"Index no encontrado"})
    }

    incidencias.splice(index,1)

    fs.writeFileSystem("./DATOS_API/incidencias.json", JSON.stringify(incidencias,null,2))

    res.json({mensaje:"incidencia borrada"})
})

app.delete('/api/clientes/:id', (req,res)=>{
    const id = req.params.id
    const index = clientes.findIndex(c => c.id === id)

    if(!index){
        res.status(404).json({error:"index no encontrado"})
    }

    clientes.splice(index, 1)

    fs.writeFileSystem("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2))
})

app.use((res)=>{
    res.status(404).send("<H1> Error 404 </H1>")
})

app.listen(port, ()=> {
    console.log(pc.green('Escuchando en el puerto: ${port} '))
})