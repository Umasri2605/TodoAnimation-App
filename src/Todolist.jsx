import React from 'react'
import Todo from './Todo'
function Todolist() {
var [newtask,setNewTask]=React.useState("");
 var[todos,setTodos]=React.useState([
    {
        title:"Get Car",
        id:"p1",
        status:false,
    },
    {
        title:"Pay Bills",
        id:"p2",
        status:true,
    },
    {
        title:"Purchase Grocery",
        id:"p3",
        status:false,
    },
    {
        title:"Buy Clothes",
        id:"p4",
        status:true,
    },
    {
        title:"Go to Trip",
        id:"p5",
        status:false,
    },
 ]);
 function AddTodo(){
    setTodos((prevTodo)=>{
        return[...prevTodo,{
            title:newtask,
            id:`t${todos.length+1}`,
            status:false,
        }]
    })
 };
 function deleteTodo(id){
    setTodos((prevTodo)=>{
       var temp=prevTodo.filter((todo)=>{
        if(todo.id!==id){
            return true;
        }
       })  
        return temp;
    })
    
 }
  return (
    <div>
      <h3>Todolist</h3>
      <div className='d-flex'>
        <input type="text" className='form-control' onChange={(e)=>{setNewTask(e.target.value)}}/>
        <button onClick={()=>{AddTodo()}} className='btn btn-success'>AddTodo</button>
      </div>
      <br></br>
      <ul className='entry'>
      {
        todos.map((todo)=>{
            return <Todo {...todo} key={todo.title} deleteTodo={deleteTodo}></Todo> 
        })
      }
      </ul>  
    </div>
  )
}

export default Todolist
