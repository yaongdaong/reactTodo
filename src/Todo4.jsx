import React, { useState } from "react";
function TodoApp() {
    const [input, setInput] = useState("");
    const [todos, setTodos] = useState([]);
    const addTodo = () => {
        if (input.trim === "") return;
        const newTodo = { id: Date.now(), text: input, completed: false };
        setTodos([...todos, newTodo]);
        setInput("");
    };
    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    // ** 수정기능 **
    // 객체-수정여부
    const [isEditing, setIsEditing] = useState(false);
    // 객체-수정내용
    const [editTodo, setEditTodo] = useState({});
    // 함수-수정클릭(수정버튼누르면원래내용가져오기,수정여부true)
    // 수정버튼을 클릭하면 수정할 원래내용가져와야하므로 버튼과 함수에 todo 파라미터가 있어야한다.
    const clickEdit = (todo) => {
        setEditTodo({ ...todo });
        setIsEditing(true);
    };
    // 함수-수정입력(수정입력발생하면입력내용을수정내용에다저장)
    const inputEdit = (e) => {
        setEditTodo({ ...editTodo, text: e.target.value });
    };
    // 함수-수정저장(수정,원래아이디비교해서같으면수정내용으로교체,수정여부false)
    const saveEdit = () => {
        setTodos(todos.map((todo) => (todo.id === editTodo.id ? editTodo : todo)));
        setIsEditing(false);
    };

    // *** 완료체크 ***
    const isComplete = (id) => {
        setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    return (
        // css(div):정렬(textAlign:center),여백(marginTop:50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>TodoList4</h1>
            {/* 수정중이면입력창에원래내용가져오고저장/취소버튼,수정아니면추가버튼 */}
            {isEditing ? (
                <div>
                    {/* editTodo객체에는 여러개가 있으므로 수정할text만 가져와야한다 */}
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
            <ul style={{ padding: 0, margin: "20px auto", maxWidth: "500px", width: "90%", listStyle: "none" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems:center),여백(marginBottom:10,padding:10),기타(gap:12,bg:f9f9f9,bdrs:8)
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "10px",
                            backgroundColor: "#f9f9f9",
                            gap: "10px",
                            marginBottom: "10px",
                        }}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => {
                                isComplete(todo.id);
                            }}
                            style={{ cursor: "pointer" }}
                        />
                        <span
                            onClick={() => {
                                isComplete(todo.id);
                            }}
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#888" : "#333",
                                cursor: "pointer",
                                flexGrow: 1,
                            }}>
                            {todo.text}
                        </span>
                        {/* 수정버튼추가 */}
                        <button onClick={() => clickEdit(todo)}>수정</button>
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
