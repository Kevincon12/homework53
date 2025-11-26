import React from "react";

interface AddTaskFormProps {
    currentInput: string;
    updateTask: React.ChangeEventHandler<HTMLInputElement>;
    makeNewTask: () => void;
}


const AddTaskForm:React.FC<AddTaskFormProps> = ({currentInput, updateTask, makeNewTask}) => {
    return (
        <form
            className='form'
            onSubmit={(e) => {
                e.preventDefault();
                makeNewTask();
            }}>

            <input
                className='input'
                placeholder='Add new task'
                type='text'
                onChange={updateTask}
                value={currentInput}
            />

            <button className='mainBtn' type='submit'>Add</button>
        </form>
    );
};

export default AddTaskForm;