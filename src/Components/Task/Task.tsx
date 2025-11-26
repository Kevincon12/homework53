import React from 'react';

interface TaskProps {
    id: number;
    text: string;
}

const Task:React.FC<TaskProps> = ({id, text}) => {
    return (
        <div className='taskDiv'>
            <p className='taskTextInDiv'>{text}</p>
        </div>
    );
};

export default Task;