import { useEffect, useState } from "react"




const Form = ({addTodo, edit, updateTodo}) => {

const[text, setText] =useState("");

const handleSubmit=(e)=>{
    e.preventDefault()
    // addTodo({id: crypto.randomUUID(), text:text})   for add 
    if(!edit.isEdited){
        addTodo({id: crypto.randomUUID(),
         text:text})
    }else{
        updateTodo({id:edit.todo.id,
            text:text
        })
    }
   
    setText("")
}

// ---------------For Edit UseEffect--------------
useEffect(()=>{
    setText(edit.todo.text)
},[edit])

    return (
        <form onSubmit={(e)=>handleSubmit(e)} >
            <input value={text} onChange={(e)=>setText(e.target.value)} type="text" placeholder="Enter Any Text" required  />
             
            <button>Submit</button>
        </form>
    )
}

export default Form