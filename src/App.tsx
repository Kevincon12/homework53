import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTaskForm from "./Components/AddTaskForm/AddTaskForm.tsx";

const App = () => {
  const [currentTask, setCurrentTask] = useState([
      {id: 1, text: 'Buy milk'},
      {id: 2, text: 'Go to grandma'},
      {id: 3, text: 'Waatch film'}
  ]);


  const [currentInput, setCurrentInput] = useState('');

  const updateTask: React.ChangeEventHandler<HTMLInputElement> = (e) => {
      setCurrentInput(e.target.value);
  }

  return (
    <>
        <AddTaskForm>

        </AddTaskForm>
    </>
  )
};

export default App
