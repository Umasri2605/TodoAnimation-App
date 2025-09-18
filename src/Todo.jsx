import React from 'react'

function Todo(props) {
  const [anc,SetAnc]=React.useState("entry")   
    
  function delTodoFn(id){
        SetAnc("exit");
        setTimeout(()=>{
            props.deleteTodo(props.id)
        },1000)
    } 
    return (
        <div className={anc}>
            <li className=" p-3 border border-secondary rounded mb-2 bg-secondary list-unstyled h5 text-white">
                {props.title}
               <button onClick={()=>{delTodoFn(props.id)}} className='btn btn-danger'>Del Todo</button>
            </li>
        </div>
    )
}

export default Todo
