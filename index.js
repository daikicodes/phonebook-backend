const express = require('express')

const app = express()

const morgan = require('morgan')

const cors = require('cors')

app.use(cors())

app.use(express.json())


morgan.token('body', function (req, res) { return JSON.stringify(req.body)})

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

app.use(express.static('dist'))

let persons = [
    { 
      "id": 1,
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": 2,
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": 3,
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": 4,
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]


// 

app.get('/info', (request, response) => {

    const date = new Date()

    const info = `
        <p>Phonebook has info for ${persons.length} people</p>
        <p>${date}</p>
    `

    response.send(info)

})

// get all

app.get('/api/persons', (request, response) => {

    response.json(persons)

})

// get single

app.get('/api/persons/:id', (request, response) => {

    const id = Number(request.params.id)
    const person = persons.find(person => person.id === id)
    

    if (!person) {
        return response.status(404).end()
    }

    response.json(person)

})

// delete single

app.delete('/api/persons/:id', (request, response) => {

    const id = Number(request.params.id)
    persons = persons.filter(person => person.id !== id)

    response.status(204).end()

})

// create single

const generateId = () => {

    const randomId = Math.floor(Math.random() * (1000000 - 100000)) + 100000
    return randomId

}

app.post('/api/persons/', (request, response) => {

    const body = request.body
    
    const nameExists = persons.find(person => person.name === body.name)

    if (!body.name) {
        return response
                    .status(400)
                    .json({ error: 'name missing' })
    }

    if (!body.number) {
        return response
                    .status(400)
                    .json({ error: 'number missing' })
    }

    if (nameExists) {
        return response
                    .status(400)
                    .json({ error: 'name must be unique' })
    }

    const person = {
        id: generateId(),
        name: body.name,
        number: body.number

    }

    persons = persons.concat(person)
    
    response.json(person)

})



const PORT = 3001

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})