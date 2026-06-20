import React,{useState} from "react";
export default function AddTodo({onAdd}){
  const [title,setTitle]=useState("");
  function submit(e){ e.preventDefault(); if(!title.trim())return; onAdd({title}); setTitle(""); }
  return(<form className="add-form" onSubmit={submit}>
    <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Add todo"/>
    <button>Add</button>
  </form>);
}