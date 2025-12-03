export default function TodoInput(props) {
    // Destructure props for cleaner access
    const { handleAddTodos, todoValue, setTodoValue } = props
    
    return (
        <header>
            {/* Input field for new todo */}
            <input
                value={todoValue}
                onChange={(e) => setTodoValue(e.target.value)}
                placeholder="Enter todo..."
            />

            {/* Button to add todo */}
            <button
                onClick={() => {
                    handleAddTodos(todoValue)  // Add todo to list
                    setTodoValue('')           // Clear input
                }}
            >
                Add
            </button>
        </header>
    )
}
