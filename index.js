const express = require('express')

const app = express()

let employees = [
  { id: 1, name: 'Juan' },
  { id: 2, name: 'Ana' }
]

app.get('/', (req, res) => {
  res.send('API funcionando 😎')
})

app.get('/employees', (req, res) => {
  res.json(employees)
})

app.post('/employees', (req, res) => {
  employees.push({ id: 3, name: 'Nuevo' })
  res.send('Empleado creado 🔥')
})

app.put('/employees', (req, res) => {
  res.send('Actualizando empleados 🔥')
})

app.delete('/employees', (req, res) => {
  res.send('Eliminando empleados 🔥')
})

app.listen(3000, () => {
  console.log('Server running 🔥')
})