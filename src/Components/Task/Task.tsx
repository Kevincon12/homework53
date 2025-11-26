import React from 'react';

interface TaskProps {
    id: number;
    text: string;
    onDelete: React.MouseEventHandler;
}

const Task:React.FC<TaskProps> = ({id, text, onDelete}) => {
    return (
        <div className='taskDiv'>
            <p className='taskTextInDiv'>{text}</p>
            <button className="btn btn-delete" onClick={onDelete}>Delete</button>
        </div>
    );
};

export default Task;