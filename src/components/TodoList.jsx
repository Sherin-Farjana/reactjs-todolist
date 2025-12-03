import React from 'react'
import TodoCard from './TodoCard'

export default function TodoList(props) {
    const { todos } = props  // Destructure todos from props

    return (
        <ul className='main'>
            {/* Map over todos and render a TodoCard for each */}
            {todos.map((todo, todoIndex) => {
                return (
                    <TodoCard
                        {...props}       // Pass all necessary props to TodoCard
                        key={todoIndex}  // Unique key for each item
                        index={todoIndex} // Pass index for edit/delete
                    >
                        <p>{todo}</p>    {/* Display todo text */}
                    </TodoCard>
                )
            })}
        </ul>
    )
}
