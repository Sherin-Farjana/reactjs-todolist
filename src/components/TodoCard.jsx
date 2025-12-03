import React from 'react'

export default function TodoCard(props) {
    // Destructure props for cleaner access
    const { children, handleDeleteTodo, index, handleEditTodo } = props

    return (
        // Single todo item container
        <li className='todoItem'>
            {/* Render todo text */}
            {children}

            {/* Action buttons: edit + delete */}
            <div className='actionsContainer'>
                {/* Edit todo */}
                <button onClick={() => handleEditTodo(index)}>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>

                {/* Delete todo */}
                <button onClick={() => handleDeleteTodo(index)}>
                    <i className="fa-regular fa-trash-can"></i>
                </button>
            </div>
        </li>
    )
}
