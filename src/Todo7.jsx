import React, { useState } from "react";
function TodoApp() {
    // ===== CREATE ======
    // 상태 - 입력창에 입력되는 값 (문자열)
    const [input, setInput] = useState("");
    // 상태 - 할 일 목록 배열
    const [todos, setTodos] = useState([]);
    // 함수 - 할 일 추가
    const addTodo = () => {
        // 1. 입력값이 공백이면 함수 종료 (추가 방지)-> trim()으로 공백 제거 후 검사
        if (input.trim() === "") return;
        // 2. 새로운 할 일 객체 생성-id:고유값,text:입력값,completed:완료 여부 (기본 false)
        const newTodo = { id: Date.now(), text: input, completed: false };
        // 3. 기존 todos 배열에 새로운 객체 추가-> 불변성 유지 (기존 배열 수정 X)
        setTodos([...todos, newTodo]);
        // 4. 입력창 초기화
        setInput("");
    };
    // ===== DELETE =====배열에 있는 각각의 id랑, 내가 누른 id를 비교해서 같은 건 제거
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    // ===== UPDATE =====
    // 상태1. 수정여부
    const [isEditing, setIsEditing] = useState(false);
    // 상태2. 수정내용
    const [editingTodo, setEditingTodo] = useState({});
    // 함수1. 수정버튼클릭시 수정내용에 원래내용가져오고 수정상태true
    const handleEditClick = (todo) => {
        setEditingTodo({ ...todo });
        setIsEditing(true);
    };
    // 함수2. 수정입력중일때 수정내용에 수정내용가져오고, 입력값 붙이기
    const handleEditInput = (e) => {
        setEditingTodo({ ...editingTodo, text: e.target.value });
    };
    // 함수3. 수정저장버튼누르면 map으로 배열돌면서 아이디값같은거 할일목록에 내용업데이트,수정상태false
    const handleEditSave = () => {
        setTodos((prev) => prev.map((todo) => (todo.id === editingTodo.id ? editingTodo : todo)));
        setIsEditing(false);
    };
    // ===== 완료체크 =====
    const isComplete = (id) => {
        // 할일목록에서배열돌며id비교(아이디값이같으면원래목록에서복사해서completed값을반대로만듦)
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    // ===== READ =====
    return (
        // css(div):정렬(textAlign),여백(marginTop50)
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
            {/* 제목 */}
            <h1>TodoList7</h1>
            {/* === 수정 === */}
            {/* 수정중이면수정입력창,저장/취소버튼, 수정중아니면입력창,추가버튼 */}
            {isEditing ? (
                <div>
                    {/* 수정입력창value는 입력내용.text, onChange함수는 handleEditInput */}
                    <input type="text" value={editingTodo.text} onChange={handleEditInput} />
                    <button onClick={handleEditSave}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    {/* 입력창(value: input 상태값과 연결 (양방향 바인딩),onChange: 입력될 때마다 input 상태 업데이트) */}
                    <input
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                        }}
                    />
                    {/* 추가버튼(버튼누르면addTodo함수실행) */}
                    <button onClick={addTodo}>추가</button>
                </div>
            )}

            {/* 리스트출력:todos 배열을 map으로 순회,각 todo를 <li>로 출력,key는 고유값(id) 사용 */}
            {/* css(ul):여백(margin20auto,padding:0),너비(maxWidth500,width90%),기타(liststyle:none) */}
            <ul style={{ margin: "20px auto", padding: 0, maxWidth: "500px", width: "90%", listStyle: "none" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems),여백(marginBottom10,padding10),기타(gap12,bg:f9f9f9,bdrs8)
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "10px",
                            backgroundColor: "#f9f9f9",
                            gap: "10px",
                            marginBottom: "10px",
                            borderRadius: "5px",
                        }}>
                        {/* ===== 완료체크 ===== */}
                        {/* 체크박스 checked로 complete상태와 onChange로 complete함수실행*/}
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => isComplete(todo.id)}
                            style={{ cursor: "pointer" }}
                        />
                        {/* span으로 글자클릭되면 글자연하게,취소선만들기,flexGrow:1-남는공간차지하기 */}
                        <span
                            onClick={() => isComplete(todo.id)}
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#ccc" : "#333",
                                cursor: "pointer",
                                flexGrow: 1,
                            }}>
                            {todo.text}
                        </span>
                        {/* ===== 수정 ===== */}
                        <button onClick={() => handleEditClick(todo)}>수정</button>
                        {/* ==== DELETE ===== */}
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
