const express = require('express')
const app = express()

app.use(express.json())

let employees = [
  { id: 1, name: "Juan", role: "Developer" },
  { id: 2, name: "Ana", role: "Designer" }
]

// Obtener todos los empleados
app.get('/employees', (req, res) => {
  res.json({
    total: employees.length,
    data: employees
  })
})

// Obtener un empleado por ID
app.get('/employees/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const employee = employees.find(e => e.id === id)

  if (!employee) {
    return res.status(404).json({ message: "Empleado no encontrado" })
  }

  res.json(employee)
})

// Crear empleado
app.post('/employees', (req, res) => {
  const { name, role } = req.body

  if (!name || !role) {
    return res.status(400).json({ message: "Nombre y rol son obligatorios" })
  }

  const newEmployee = {
    id: employees.length + 1,
    name,
    role
  }

  employees.push(newEmployee)

  res.status(201).json(newEmployee)
})

// Actualizar empleado completo
app.put('/employees/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const { name, role } = req.body

  const employee = employees.find(e => e.id === id)

  if (!employee) {
    return res.status(404).json({ message: "Empleado no encontrado" })
  }

  if (name) employee.name = name
  if (role) employee.role = role

  res.json(employee)
})

// Eliminar empleado
app.delete('/employees/:id', (req, res) => {
  const id = parseInt(req.params.id)

  const exists = employees.some(e => e.id === id)

  if (!exists) {
    return res.status(404).json({ message: "Empleado no existe" })
  }

  employees = employees.filter(e => e.id !== id)

  res.json({ message: "Empleado eliminado correctamente" })
})

// Ruta de prueba
app.get('/', (req, res) => {
  res.send("API funcionando correctamente")
})

app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000")
})