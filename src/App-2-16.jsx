import { useState, useEffect } from 'react'
import personService from './services/persons.js'
import Notification from './components/Notification.jsx'

const Person = ({ person, handleDelete }) => {
  return (
    <div>{person.name} {person.number}<button onClick={() => handleDelete(person.id)}>delete</button>
    </div>
  )
}

const Persons = ({ persons, handleDelete }) => {
  return (
    <div>{persons.map(person => <Person key={person.name} person={person} handleDelete={handleDelete} />)}</div>
  )
}

const NewPerson = ({ addPerson, newName, handleNameChange, newNumber, handleNumberChange }) => {
  return (
    <form onSubmit={addPerson}>
      <div>
        name: <input value={newName} onChange={handleNameChange} />
      </div>
      <div>
        number: <input value={newNumber} onChange={handleNumberChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}




const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('') 
  const [notification, setNotification] = useState(null)
  useEffect(() => {
    personService
      .getAll()
      .then(response => {setPersons(response.data)})
  }, [])
  const addPerson = (event) => {
    event.preventDefault()
    const nameExists = persons.some(person => person.name == newName)
    if (nameExists) {
      alert(`${newName} is already added to phonebook`)
      return
    }
    const personObject = {
      name: newName,
      number: newNumber
    }
    personService
      .create(personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
      })

      setNotification(`Added ${newName}`)
      setTimeout(() => {setNotification(null)}, 1000)
  }
  const handleDelete = id => {
    if (!window.confirm(`Delete ${persons.find(person => person.id == id).name} ${persons.find(person => person.id == id).number}?`)) {
      return
    }
    personService
      .deletePerson(id)
      .then(response => {
        setPersons(persons.filter(person => person.id !== id))
      })

      setNotification(`Deleted ${persons.find(person => person.id == id).name}`)
      setTimeout(() => {setNotification(null)}, 1000)
  }
  
  const handleNameChange = (event) => {setNewName(event.target.value)}
  const handleNumberChange = (event) => {setNewNumber(event.target.value)}
  
  
  return (
<div>
      <Notification message={notification} />
      <h2>Phonebook</h2>

      <h3>Add a new</h3>

      <NewPerson 
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>

      <Persons persons={persons} handleDelete={handleDelete} />
    </div>
  )
}

export default App