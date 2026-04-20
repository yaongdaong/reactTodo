import React, { useState } from "react";
function TodoApp() {
    // ===== create =====
    // 상태-입력창의값
    const [input, setInput] = useState("");
    // 상태-할일목록배열
    const [todos, setTodos] = useState([]);
    // 함수-할일추가
    const addTodo = () => {
        // 예외처리-입력값공백이면함수종료
        if (input.trim() === "") return;
        // 객체-새할일(속성:id,text,completed)
        const newTodo = { id: Date.now(), text: input, completed: false };
        // 할일목록에새할일추가(불변성유지위해전개연산자를이용해기존배열복사한새배열에다가할일추가)
        setTodos([...todos, newTodo]);
        // 입력창비우기
        setInput("");
    };
    // ===== delete =====
    // filter함수로 조건이 true인것(id값이다른것)만 남기고 나머진 버린다
    // prev로 최신데이터를 반영
    // 괄호안의prev,todo는입력값이름, =>뒤의 prev,todo는 그이름으로하는일
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    // ===== 수정 =====
    // 상태1.수정여부
    const [isEditing, setIsEditing] = useState(false);
    // 상태2.수정내용
    const [editingTodo, setEditingTodo] = useState({});
    // 함수1.수정클릭시수정내용에원래할일목록붙여넣기,수정여부true
    const clickEdit = (todo) => {
        setEditingTodo({ ...todo });
        setIsEditing(true);
    };
    // 함수2.수정입력시수정내용에수정목록붙여넣고,입력값으로업데이트
    const inputEdit = (e) => {
        setEditingTodo({ ...editingTodo, text: e.target.value });
    };
    // 함수3.수정저장시원래내용에배열돌면서수정id,원래id비교해서붙여넣고,수정여부false
    const saveEdit = () => {
        setTodos((prev) => prev.map((todo) => (todo.id === editingTodo.id ? editingTodo : todo)));
        setIsEditing(false);
    };
    // ===== 완료여부체크 =====
    // 할일목록에서배열돌면서id값체크후일치하면원래객체복사해서완료상태반대로바꾸기
    const isComplete = (id) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    // 화면렌더링
    return (
        // css(div):정렬(textAlign),여백(marginTop50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            {/* 제목 */}
            <h1>Todolist9</h1>
            {/* 수정여부?맞으면수정입력창/저장/취소, 틀리면입력창/추가 */}
            {isEditing ? (
                <div>
                    {/* ===== 수정 ===== */}
                    <input type="text" value={editingTodo.text} onChange={inputEdit} />
                    <button onClick={saveEdit}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    {/* ===== create ===== */}
                    {/* 입력창 value는input, onChange는 입력이벤트발생시 setInput으로 상태업데이트 후 value값전달 */}
                    <input value={input} onChange={(e) => setInput(e.target.value)} />
                    {/* 버튼클릭시 addTodo함수실행 */}
                    <button onClick={addTodo}>추가</button>
                </div>
            )}

            {/* ===== read ===== */}
            {/* ul-li로 목록형으로 할일목록불러오기, todos.map으로 배열을하나씩꺼내서 나열 */}
            {/* css(ul):여백(margin20auto,padding0),너비(maxWidth500,width90%),기타(listStyle:none) */}
            <ul style={{ margin: "20px auto", padding: 0, maxWidth: "500px", width: "90%", listStyle: "none" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems),여백(marginBottom10,padding10),기타(gap12,bg:f9f9f9,bdrs8)
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            marginBottom: "10px",
                            padding: "10px",
                            gap: "12px",
                            backgroundColor: "#f9f9f9",
                            borderRadius: "8px",
                        }}>
                        {/* 완료체크박스,checked로완료상태,onChange로완료함수실행 */}
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => isComplete(todo.id)}
                            style={{ cursor: "pointer" }}
                        />
                        {/* span으로 글자누르면글자색연하게,취소선추가 */}
                        <span
                            onClick={() => isComplete(todo.id)}
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#ccc" : "#333",
                                cursor: "pointer",
                            }}>
                            {todo.text}
                        </span>
                        {/* ===== 수정 ===== */}
                        <button onClick={() => clickEdit(todo)}>수정</button>
                        {/* ===== delete ===== */}
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
