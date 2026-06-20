import React,{useState} from "react";
export default function TodoItem({todo,onToggle,onDelete,onUpdate}){
  const [edit,setEdit]=useState(false);
  const [title,setTitle]=useState(todo.title);
  return(<li style={{display:'flex',justifyContent:'space-between'}}>
    <div>
      <input type="checkbox" checked={todo.completed} onChange={()=>onToggle(todo._id)}/>
      {edit? <input value={title} onChange={e=>setTitle(e.target.value)}/> : <span>{todo.title}</span>}
    </div>
    <div>
      {edit? <button onClick={()=>{onUpdate(todo._id,{title});setEdit(false);}}>Save</button> : <button onClick={()=>setEdit(true)}>Edit</button>}
      <button onClick={()=>onDelete(todo._id)}>Delete</button>
    </div>
  </li>);
}