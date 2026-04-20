import React, { useState } from "react";
function TodoApp() {
    // 입력값저장
    const [input, setInput] = useState("");
    // 목록저장
    const [todos, setTodos] = useState([]);
    // 할일추가
    const addTodo = () => {
        // 입력창빈칸이면아무것도안함
        if (input.trim() === "") return;
        // 새로운할일객체만들기
        const newTodo = { id: Date.now(), text: input, completed: false };
        // 할일목록에추가
        setTodos([...todos, newTodo]);
        // 입력창초기화
        setInput("");
    };
    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    // 수정기능
    // 수정여부확인
    const [isEditing, setIsEditing] = useState(false);
    // 수정내용저장
    const [editTodo, setEditTodo] = useState({});
    // 수정버튼클릭시수정모드true,수정할내용가져오기
    const clickEdit = (todo) => {
        setIsEditing(true);
        setEditTodo({ ...todo });
    };
    // 수정창입력시입력값으로수정내용업데이트
    const inputEdit = (e) => {
        setEditTodo({ ...editTodo, text: e.target.value });
    };
    // 저장버튼클릭시전체목록돌면서id일치여부확인해서할일목록에현재입력값추가,수정모드false
    const saveEdit = () => {
        setTodos(todos.map((todo) => (todo.id === editTodo.id ? editTodo : todo)));
        setIsEditing(false);
    };

    // 완료체크
    const isComplete = (id) => {
        setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };

    // 화면그리기
    return (
        // css(div):정렬(textAlign:center),여백(marginTop:50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            {/* 제목 */}
            <h1>TodoList2</h1>
            {/* 입력창 onChange로입력값잡아서setInput으로입력값업데이트후에value값으로전달 */}
            {isEditing ? (
                <div>
                    <input type="text" value={editTodo.text} onChange={inputEdit} />
                    <button onClick={saveEdit}>저장</button>
                    {/* 파라미터가있을때는()=>꼴로함수만들어야함 */}
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                    <button onClick={addTodo}>추가</button>
                </div>
            )}
            {/* css(ul):여백(margin:20px auto,padding:0),너비(widht:90%,maxWidth:500),기타(listStyle:none) */}
            <ul style={{ listStyle: "none", padding: 0, maxWidth: "500px", margin: "20px auto", width: "90%" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems:center),여백(marginBottom:10,padding:10),기타(gap:12,bg:f9f9f9,bdrs:8)
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "10px",
                            gap: "12px",
                            backgroundColor: "#f9f9f9",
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
                            onClick={() => isComplete(todo.id)}
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                cursor: "pointer",
                                color: todo.completed ? "#888" : "333",
                                flexGrow: 1,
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
