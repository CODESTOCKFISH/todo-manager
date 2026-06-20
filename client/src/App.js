import React,{useState,useEffect} from "react";
import { fetchTodos,createTodo,deleteTodo,toggleTodo,updateTodo } from "./api";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

export default function App(){
  const [todos,setTodos]=useState([]);
  useEffect(()=>{load();},[]);

  async function load(){ setTodos(await fetchTodos()); }
  async function add(t){ setTodos([await createTodo(t),...todos]); }
  async function remove(id){ await deleteTodo(id); setTodos(todos.filter(t=>t._id!==id)); }
  async function toggle(id){ const u=await toggleTodo(id); setTodos(todos.map(t=>t._id===id?u:t)); }
  async function updateItem(id,body){ const u=await updateTodo(id,body); setTodos(todos.map(t=>t._id===id?u:t)); }

  return(<div className="container">
    <h1>Todo Manager</h1>
    <AddTodo onAdd={add}/>
    <TodoList todos={todos} onToggle={toggle} onDelete={remove} onUpdate={updateItem}/>
  </div>);
}
