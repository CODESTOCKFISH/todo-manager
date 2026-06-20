import React from "react";
import TodoItem from "./TodoItem";
export default function TodoList({todos,onToggle,onDelete,onUpdate}){
  return(<ul>{todos.map(t=><TodoItem key={t._id} todo={t} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate}/>)}</ul>);
}