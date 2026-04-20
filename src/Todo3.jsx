import React, { useState } from "react";
function TodoApp() {
    const [input, setInput] = useState("");
    const [todos, setTodos] = useState([]);
    const addTodo = () => {
        if (input.trim() === "") return;
        const newTodo = { id: Date.now(), text: input, completed: false };
        setTodos([...todos, newTodo]);
        setInput("");
    };
    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };
    // 수정
    // [객체]
    // 수정여부확인
    const [isEditing, setIsEditing] = useState(false);
    // 수정내용임시저장(수정객체전체가져와서{}사용)
    const [editTodo, setEditTodo] = useState({});
    // [함수]
    // 수정버튼클릭(원래내용가져오기,수정여부true)
    const clickEdit = (todo) => {
        setIsEditing(true);
        setEditTodo({ ...todo });
    };
    // 수정내용입력...editTodo (기존 내용 복사),text: e.target.value (특정 내용 덮어쓰기)
    const inputEdit = (e) => {
        setEditTodo({ ...editTodo, text: e.target.value });
    };
    // 저장버튼클릭(아이디값일치하면수정데이터로교체)
    const saveEdit = () => {
        setTodos(todos.map((todo) => (todo.id === editTodo.id ? editTodo : todos)));
        setIsEditing(false);
    };

    // 완료체크
    const isComplete = (id) => {
        setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };

    return (
        // css(div):정렬(textAlign:center),여백(margTop:50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>TodoList3</h1>
            {isEditing ? (
                <div>
                    <input type="text" value={editTodo.text} onChange={inputEdit} />
                    <button onClick={saveEdit}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                    <button onClick={addTodo}>추가</button>
                </div>
            )}
            {/* css(ul):여백(margin:20px auto,padding:0),너비(maxWidth:500,width:90%),기타(listStyle:none) */}
            <ul style={{ listStyle: "none", margin: "20px auto", maxWidth: "500px", padding: 0, width: "90%" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems:center),여백(marginBottom:10,padding:10),기타(gap:12,bg:f9f9f9,bdrs:8)
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            backgroundColor: "#f9f9f9",
                            padding: "10px",
                            marginBottom: "10px",
                            borderRadius: "8px",
                        }}>
                        <input
                            type="checkbox"
                            onChange={() => isComplete(todo.id)}
                            checked={todo.completed}
                            style={{ cursor: "pointer" }}
                        />
                        <span
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#888" : "#333",
                                cursor: "pointer",
                                flexGrow: 1,
                            }}
                            onClick={() => {
                                isComplete(todo.id);
                            }}>
                            {todo.text}
                        </span>
                        <button onClick={() => clickEdit(todo)}>수정</button>
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
