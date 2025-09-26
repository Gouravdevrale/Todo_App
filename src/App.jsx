import { useState } from "react"
import Form from "./components/Form"
import ListGroup from "./components/ListGroup"
import Navbar from "./components/Navbar"

function App() {

  const[todos,setTodos] =useState( [
    // {
    //   id: 1,
    //   text: "Something"
    // }, {
    //   id: 2,
    //   text: "Something 2"
    // }
    // , {
    //   id: 3,
    //   text: "Something 3"
    // }
  ])

  // Edit State
  const[edit, setEdit]=useState({
    todo: {},
    isEdited: false
  })


  // ----------------Delete Functionality-----------------
  const removeTodo =(id) =>{
    setTodos(todos.filter((todo) => {
      if(todo.id !== id)
      return todo
    }));
  }

  // ------------------Add Functionalty------------------
  const addTodo =(newTodo)=>{
     setTodos([newTodo,...todos])
    
  }

  //----------------Edit Functionalty--------------
  const editTodo=(todo)=>{
   setEdit({
    todo: todo,
    isEdited: true
   })
  }

  //------------------update Functionalty----------
  const updateTodo =(updatedtodo)=>{
    // setTodos(todos.map((todo)=>{
    //   if(todo.id===updatedtodo.id){
    //     return updatedtodo
    //   }else{
    //     return todo
    //   }
    // }))

    //---------------OR-------
    setTodos(todos.map(todo=>todo.id===updatedtodo.id?updatedtodo:todo))

    setEdit({

      todo:{},
      isEdited:false
    })

  }


  return (
    <>
      <Navbar  todos={todos} />
      <div className="container">
        <Form addTodo={addTodo} edit={edit} updateTodo={updateTodo} />
        <ListGroup todos={todos} removeTodo={removeTodo} editTodo={editTodo} />
      </div>
    </>
  )
}


export default App