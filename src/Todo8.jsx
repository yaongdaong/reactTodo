import React, { useState } from "react";
function TodoApp() {
    // ===== create =====
    // 상테-입력값(문자열)
    const [input, setInput] = useState("");
    // 상태-할일목록배열
    const [todos, setTodos] = useState([]);
    // 함수-할일생성
    const addTodo = () => {
        // 입력값공백이면함수종료(trim으로공백제거)
        if (input.trim() === "") return;
        // 객체-새할일(속성설정id,text,completed)
        const newTodo = { id: Date.now(), text: input, completed: false };
        // 할일목록에 새할일 추가
        setTodos([...todos, newTodo]);
        // 입력창초기화
        setInput("");
    };
    // ===== delete ====
    // 버튼의id값을받아서할일목록의id와비교해서다른것만남긴다(prev를쓰는이유는최신데이터를반영하기위해서)
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    // ===== 수정 =====
    // 상태1.수정여부
    const [isEditing, setIsEditing] = useState(false);
    // 상태2.수정내용
    const [editingTodo, setEditingTodo] = useState({});
    // 함수1.수정버튼클릭시수정내용에원래값가져오고,수정여부true
    const handleEditClick = (todo) => {
        setEditingTodo({ ...todo });
        setIsEditing(true);
    };
    // 함수2.수정값입력시수정내용에수정값가져오고,입력값붙이기
    const handleEditInput = (e) => {
        setEditingTodo({ ...editingTodo, text: e.target.value });
    };
    // 함수3.수정저장클릭시배열돌면서아이디값이랑같으면할일목록에데이터업데이트,수정여부false
    const handleEditSave = () => {
        setTodos((prev) => prev.map((todo) => (todo.id === editingTodo.id ? editingTodo : todo)));
        setIsEditing(false);
    };
    // ===== 완료체크 =====
    // 할일목록에서배열돌면서id체크하고일치하면todo객체복사후todo.complete값을반대로함
    const isComplete = (id) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    // 화면렌더링
    return (
        // css(div):정렬(textAlign),어백(marginTop50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            {/*  ===== create ===== */}
            {/* 제목 */}
            <h1>TodoList8</h1>
            {/* 수정여부?수정중이면수정입력창/저장/취소,수정아니면입력창/추가 */}
            {isEditing ? (
                <div>
                    {/* 수정입력창 value:수정값.text, onChange:handleEditingInput */}
                    <input value={editingTodo.text} onChange={handleEditInput} />
                    {/* 버튼클릭시 함수실행 */}
                    <button onClick={handleEditSave}>저장</button>
                    {/* 버튼클릭시 함수실행 */}
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    {/* 입력창-value는input값,입력이벤트발생시 setInput이상태변경 */}
                    <input
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                        }}
                    />
                    {/* 버튼클릭시 addTodo함수실행 */}
                    <button onClick={addTodo}>추가</button>
                </div>
            )}

            {/* ====== read ===== */}
            {/* ul-li으로 목록생성, todos.map으로 배열을하나씩꺼내서 목록불러오기 */}
            {/* css(ul):여백(margin20auto,padding:0),너비(maxWidth500,width:90%),기타(listStyle:none) */}
            <ul style={{ listStyle: "none", margin: "20px auto", padding: "10px", maxWidth: "500px", width: "90%" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems),여백(marginBottom:10,padding10),기타(gap12,bg:f9f9f9,bdrs8)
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
                        {/* checkbox로 완료여부체크 checked로 완료상태저장,onClick으로 완료함수실행*/}
                        <input type="checkbox" checked={todo.completed} onChange={() => isComplete(todo.id)} />
                        {/* span으로 글자클릭하면 글자연하게,취소선추가 */}
                        <span
                            onClick={() => isComplete(todo.id)}
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#ccc" : "#333",
                            }}>
                            {todo.text}
                        </span>
                        {/* ===== 수정 ===== */}
                        <button onClick={() => handleEditClick(todo)}>수정</button>
                        {/* ===== delete ===== */}
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
