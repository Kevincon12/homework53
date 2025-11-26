import React, { useState } from 'react'
import './App.css'
import AddTaskForm from "./Components/AddTaskForm/AddTaskForm.tsx";
import Task from "./Components/Task/Task.tsx";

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

  const makeNewTask: () => void = () => {
      if (!currentInput) return;
      const newTaskPut = {
          id: Date.now(),
          text: currentInput
      }

      setCurrentTask([...currentTask, newTaskPut]);
      setCurrentInput('');
  };

  const deleteTask = (id: number) => {
      const copyCurrentTask = [...currentTask];
      const index = copyCurrentTask.findIndex((item) => item.id === id);
      copyCurrentTask.splice(index, 1);
      setCurrentTask(copyCurrentTask);
  }

  return (
    <>
        <AddTaskForm
        currentInput={currentInput}
        updateTask={updateTask}
        makeNewTask={makeNewTask}
        ></AddTaskForm>

        {currentTask.map((task) => (
            <Task
                key={task.id}
                id={task.id}
                text={task.text}
                onDelete={() => deleteTask(task.id)}
            />
        ))}
    </>
  )
};

export default App
