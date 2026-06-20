const API="http://localhost:5000/api/todos";

export const fetchTodos=async()=> (await fetch(API)).json();
export const createTodo=async(body)=> (await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})).json();
export const deleteTodo=async(id)=> (await fetch(`${API}/${id}`,{method:"DELETE"})).json();
export const toggleTodo=async(id)=> (await fetch(`${API}/${id}/toggle`,{method:"PATCH"})).json();
export const updateTodo=async(id,body)=> (await fetch(`${API}/${id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})).json();
