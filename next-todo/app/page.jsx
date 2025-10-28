"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    const loadTodos = async () => {
      const res = await fetch(`${API_URL}/todos`);
      const data = await res.json();
      setTodos(data);
    };
    loadTodos();
  }, [API_URL]);

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" });
    const res = await fetch(`${API_URL}/todos`);
    const data = await res.json();
    setTodos(data);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
            Tasks
          </h1>
          <Link 
            href="/add" 
            className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 font-medium flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            Add New Task
          </Link>
        </div>

        <div className="space-y-4">
          {todos.map((todo) => (
            <div 
              key={todo.id} 
              className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-slate-800 mb-2">
                    {todo.title}
                  </h2>
                  <p className="text-slate-600 mb-3">
                    {todo.description}
                  </p>
                  <span 
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      todo.completed 
                        ? "bg-green-100 text-green-700" 
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {todo.completed ? "✓ Completed" : "○ Pending"}
                  </span>
                </div>
                
                <div className="flex gap-3">
                  <Link 
                    href={`/edit/${todo.id}`} 
                    className="text-blue-600 hover:text-blue-800 font-medium hover:underline transition-colors"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => deleteTodo(todo.id)} 
                    className="text-red-600 hover:text-red-800 font-medium hover:underline transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <p className="text-lg">No tasks yet. Create your first one!</p>
          </div>
        )}
      </div>
    </div>
  );
}