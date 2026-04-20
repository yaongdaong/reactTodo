import React, { useState } from "react";
function TodoApp() {
    // ===생성===
    // 상태-입력창에입력되는값
    const [input, setInput] = useState("");
    // 상태-할일목록배열
    const [todos, setTodos] = useState([]);
    // 함수-새할일추가
    const addTodo = () => {
        // 예외처리-입력값이없으면함수종료(trim으로공백제거)
        if (input.trim() === "") return;
        // 객체-새할일(속성id,text,completed)
        const newTodo = { id: Date.now(), text: input, completed: false };
        // 할일목록배열에기존배열복사후새할일추가\
        setTodos([...todos, newTodo]);
        // 입력창비우기
        setInput("");
    };
    // ===삭제===
    // 버튼에서id값을받아서할일목록의id와비교한후다른것만남긴다(filter)
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    // ===수정===
    // 상태1.수정여부(기본값false)
    const [isEditing, setIsEditing] = useState(false);
    // 상태2.수정내용(기본값{}빈객체)
    const [editTodo, setEditTodo] = useState({});
    // 함수1.수정버튼클릭,원래할일목록을수정내용에추가,수정여부true
    const clickEdit = (todo) => {
        setEditTodo({ ...todo });
        setIsEditing(true);
    };
    // 함수2.수정입력창,수정내용에수정내용추가,입력값업데이트
    const inputEdit = (e) => {
        setEditTodo({ ...editTodo, text: e.target.value });
    };
    // 함수3.수정저장,할일목록에수정목록값업데이트(배열돌면서id가일치할떄),수정여부false
    const saveEdit = () => {
        setTodos((prev) => prev.map((todo) => (todo.id === editTodo.id ? editTodo : todo)));
        setIsEditing(false);
    };
    // ===완료체크===
    // 할일목록에서배열돌면서id체크후일치하면배열복사후완료상태반대로전환
    const isComplete = (id) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    return (
        // css(div):정렬(textAlign),여백(marginTop50)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            {/* 제목 */}
            <h1>TodoList10</h1>
            {/* 수정여부true:수정입력창/저장/취소, false:할일입력창/추가 */}
            {isEditing ? (
                <div>
                    {/* ===수정=== */}
                    {/* 입력창 value:input, onChange로 입력이벤트발생시setInput에상태업데이트 */}
                    <input type="text" value={editTodo.text} onChange={inputEdit} />
                    {/* 버튼클릭시addTodo함수실행 */}
                    <button onClick={saveEdit}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    {/* ===쓰기=== */}
                    {/* 입력창 value:input, onChange로 입력이벤트발생시setInput에상태업데이트 */}
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                    {/* 버튼클릭시addTodo함수실행 */}
                    <button onClick={addTodo}>추가</button>
                </div>
            )}

            {/* ===읽기=== */}
            {/* ul-li로 목록으로데이터불러오기, todos.map으로배열하나씩꺼내서나열 */}
            {/* css(ul):여백(margin20auto,padding0),너비(maxWidth500,width90%),listStyle:none */}
            <ul style={{ margin: "20px auto", padding: 0, maxWidth: "500px", width: "90%", listStyle: "none" }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems),여백(marginBottom10,padding10),기타(gap12,bg:f9f9f9,borderRadius8)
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
                        {/* 완료체크박스checked로완료상태,onChange로완료함수 */}
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => isComplete(todo.id)}
                            style={{ cursor: "pointer" }}
                        />
                        {/* span으로글자클릭하면글자연하게,취소선,커서포인터 */}
                        <span
                            onClick={() => isComplete(todo.id)}
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#ccc" : "#333",
                                cursor: "pointer",
                            }}>
                            {todo.text}
                        </span>
                        {/* 수정버튼추가,파라미터todo자체 */}
                        <button
                            onClick={() => {
                                clickEdit(todo);
                            }}>
                            수정
                        </button>
                        {/* id값으로삭제 */}
                        <button
                            onClick={() => {
                                deleteTodo(todo.id);
                            }}>
                            삭제
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;
