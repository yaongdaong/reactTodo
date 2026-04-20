import React, { useState } from "react";
function TodoApp() {
    //  === 생성 ===
    // 입력값객체(input):지금 입력창에 쓰고 있는 글자
    const [input, setInput] = useState("");
    // 할일목록객체(todos):할 일 목록 배열
    const [todos, setTodos] = useState([]);
    // 생성함수
    const addTodo = () => {
        // 입력값 검사:공백만 입력하면 추가 안함,입력값없을때함수중단
        if (input.trim() === "") return;
        // 객체하나의 할 일 객체 생성:id → 고유값 (겹치면 안됨),text → 입력한 내용,completed → 나중에 체크용
        const newTodo = { id: Date.now(), text: input, completed: false };
        // 할일목록에새로운할일객체추가:배열에 추가,React는 기존 배열을 직접 수정하면 안됨,대신 새로운 배열 만들어야 함,복사 + 추가” 느낌
        setTodos([...todos, newTodo]);
        // 입력값비우기
        setInput("");
    };
    // === 삭제 === (filter함수로 기존배열id와 삭제할id를비교해서 다른것만 남겨라)
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    // === 수정 ===
    // 수정여부상태
    const [isEditing, setIsEditing] = useState(false);
    // 수정중할일
    const [editTodo, setEditTodo] = useState({});
    // 수정버튼클릭시
    const editClick = (todo) => {
        // 수정값을 불러온다
        setEditTodo({ ...todo });
        // 수정여부true
        setIsEditing(true);
    };
    // 수정값입력시
    const editInput = (e) => {
        // 수정객체에원래목록을불러오고입력값을갖다붙인다
        setEditTodo({ ...editTodo, text: e.target.value });
    };
    // 수정저장
    const editSave = () => {
        // map함수로 배열을돌면서id값이일치하면수정데이터로교체
        setTodos((prev) => prev.map((todo) => (todo.id === editTodo.id ? editTodo : todo)));
        // 수정여부false
        setIsEditing(false);
    };
    // 완료체크:할일목록에서배열돌면서id체크하고, todo값을펼쳐서(기존배열복사)완료된것만completed값을반대로변경
    const isComplete = (id) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    return (
        // css(div):정렬(textAlign),여백(marginTop50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>TodoList6</h1>
            {isEditing ? (
                <div>
                    {/* === 수정 === */}
                    <input type="text" value={editTodo.text} onChange={editInput} />
                    {/* 수정값저장 */}
                    <button onClick={editSave}>저장</button>
                    {/* 수정취소 */}
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    {/* === 생성 === */}
                    {/* 사용자가 글자 입력->onChange 실행됨->setInput으로 상태 변경->value={input}이 다시 렌더링됨 */}
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                    {/* 버튼누르면 addTodo 실행 */}
                    <button onClick={addTodo}>추가</button>
                </div>
            )}
            {/* === 읽기 === */}
            {/* css(ul):여백(margin20auto,padding0),너비(maxWidth:500,width:90%),기타(listStyle:none) */}
            <ul style={{ margin: "20px auto", padding: 0, listStyle: "none", maxWidth: "500px", width: "90%" }}>
                {/* 리스트 출력 */}
                {/*todos.map(...)배열 하나씩 꺼내서 화면으로 바꿔줌, key={todo.id}:React가 리스트 구분하려고 필요함 (필수) */}
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItmes),여백(marginBottom:10,padding10),기타(gap12,bg:f9f9f9,bdrs8)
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
                        {/* 완료체크박스 */}
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => isComplete(todo.id)}
                            style={{ cursor: "pointer" }}
                        />
                        {/* 완료체크되면줄긋고글자색연하게 */}
                        <span
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#ccc" : "#333",
                                cursor: "pointer",
                                flexGrow: 1,
                            }}
                            onClick={() => isComplete(todo.id)}>
                            {todo.text}
                        </span>

                        {/* === 수정 === */}
                        <button onClick={() => editClick(todo)}>수정</button>
                        {/* === 삭제 === */}
                        <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
