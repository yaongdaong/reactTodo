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
    // 수정기능
    // 객체-수정여부
    const [isEditing, setIsEditing] = useState(false);
    // 객체-수정내용
    const [editTodo, setEditTodo] = useState({});
    // 함수-수정버튼클릭(클릭시원래내용가져오기,수정상태true)
    const editClick = (todo) => {
        setIsEditing(true);
        setEditTodo({ ...todo });
    };
    // 함수-수정내용입력(입력시수정내용에반영)
    const editInput = (e) => {
        setEditTodo({ ...editTodo, text: e.target.value });
    };
    // 함수-수정내용저장(원래아이디수정아이디비교해서같으면수정내용으로업데이트)
    const editSave = () => {
        setTodos(todos.map((todo) => (todo.id === editTodo.id ? editTodo : todo)));
        setIsEditing(false);
    };

    // ** 완료체크 **
    const isComplete = (id) => {
        // 할일목록에서배열돌면서id체크하고, todo값을펼쳐서완료된것만completed값을반대로변경
        setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };

    return (
        // css(div):졍렬(textAlign),여백(marginTop:50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>TodoList5</h1>
            {isEditing ? (
                <div>
                    <input type="text" value={editTodo.text} onChange={editInput} />
                    <button onClick={editSave}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                    <button onClick={addTodo}>추가</button>
                </div>
            )}
            {/* css(ul):여백(margin:20auto,padding:0),너비(maxWidth:500,width:90%),기타(listStyle:none) */}
            <ul style={{ margin: "20px auto", padding: 0, listStyle: "none", maxWidth: "500px", width: "90%" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems),여백(marginBottom:10,padding10),기타(gap12,bg:f9f9f9,bdrs8)
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "10px",
                            marginBottom: "10px",
                            backgroundColor: "#f9f9f9",
                            gap: "10px",
                            borderRadius: "5px",
                        }}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => isComplete(todo.id)}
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
                        <button onClick={() => editClick(todo)}>수정</button>
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
