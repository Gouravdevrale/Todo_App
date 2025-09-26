import ListGroupItem from "./ListGroupItem"

const ListGroup = ({ todos, removeTodo, editTodo }) => {
    
    if(todos.length === 0) {
        return <p style={{textAlign: "center", margin: "2rem 0"}} className="text-center">No Todos Found</p>
    }

    return (
        <ul className="list-group">
            {
                todos.map(todo => {
                    return <ListGroupItem key={todo.id} todo={todo} removeTodo={removeTodo} editTodo={editTodo} />
                })
            }
        </ul>
    )
}


export default ListGroup