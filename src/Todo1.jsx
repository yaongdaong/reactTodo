import React, { useState } from "react";
// TodoApp 컴포넌트: 전체 할 일 관리 기능을 담당하는 메인 조각
function TodoApp() {
    // [1] 상태(State) 관리
    // input: 사용자가 현재 입력창에 타이핑 중인 글자
    const [input, setInput] = useState("");
    // todos: 추가된 할 일 객체들이 담긴 리스트(배열)
    const [todos, setTodos] = useState([]);
    // [2] 할 일 추가 로직
    const addTodo = () => {
        // 예외 처리: 입력값이 비어있거나 공백만 있다면 실행 중단
        // (참고: input.trim() 처럼 함수 형태로 호출해야 정확히 작동합니다!)
        if (input.trim() === "") return;
        // 새로운 할 일 데이터 객체 생성
        // id는 고유 식별자, text는 내용, completed는 완료 여부
        const newTodo = {
            id: Date.now(),
            text: input,
            completed: false,
        };
        // [불변성 유지] 리액트는 기존 배열을 직접 건드리지 않고,
        // 전개 연산자(...)를 사용해 기존 내용을 복사한 새 배열을 만들어 업데이트해야 화면이 바뀝니다.
        setTodos([...todos, newTodo]);
        // 입력이 완료되었으니 입력창을 비워줌
        setInput("");
    };
    // 삭제(할일목록들에서id값비교해서받아온id값이랑다른것만남긴다(filter))
    const deleteTodo = (id) => {
        // setTodos(todos.filter((todo) => todo.id !== id));
        // react상태는비동기라서 prev(이전값)을 기준으로처리하는게더안정적
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };
    // [수정 기능 관련 상태 및 로직]
    // 1. 현재 수정 중인 상태인지 확인 (true: 수정 폼 표시, false: 일반 목록 표시)
    const [isEditing, setIsEditing] = useState(false);
    // 2. 수정 중인 할 일(Todo)의 임시 저장소
    // (수정 취소를 대비해 원본 배열을 바로 건드리지 않고, 이 객체에서 편집을 진행합니다.)
    const [currentTodo, setCurrentTodo] = useState({});
    // 3. [수정] 버튼 클릭 시 호출: 수정 모드로 전환하고 선택한 데이터를 복사
    const editClick = (todo) => {
        setIsEditing(true); // 수정 UI로 변경
        setCurrentTodo({ ...todo }); // 선택한 Todo의 내용을 복사하여 독립된 상태로 관리
    };
    // 4. 수정창에 글자 입력 시 호출: 임시 저장소(currentTodo)의 내용 업데이트
    const inputEdit = (e) => {
        // 기존 객체 속성은 유지하면서 text 값만 실시간으로 변경
        setCurrentTodo({ ...currentTodo, text: e.target.value });
    };
    // 5. [저장] 버튼 클릭 시 호출: 변경된 내용을 전체 목록에 반영하고 종료
    const saveEdit = () => {
        // 전체 목록(todos)을 순회하며, ID가 일치하는 항목만 수정된 데이터로 교체
        setTodos(todos.map((todo) => (todo.id === currentTodo.id ? currentTodo : todo)));
        // 수정 완료 후 초기 상태로 복귀
        setIsEditing(false);
    };
    // 완료체크
    const isComplete = (id) => {
        setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    };
    // [3] UI 렌더링 (화면에 그려지는 부분)
    return (
        // css(div):정렬(textAlign),여백(marginTop)
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>오늘의 할 일1</h1>
            {/* 입력창: 가상돔(State)과 입력창의 값(Value)을 동기화(연결)함 */}
            {isEditing ? (
                <div>
                    <input
                        type="text"
                        value={currentTodo.text}
                        onChange={inputEdit} // 글자를 칠 때마다 input 상태 업데이트
                    />{" "}
                    <button onClick={saveEdit}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </div>
            ) : (
                <div>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)} // 글자를 칠 때마다 input 상태 업데이트
                        placeholder="할 일을 입력하세요"
                    />{" "}
                    {/* [버튼 클릭 이벤트 처리]
            사용자가 '추가' 버튼을 누르면 위에서 정의한 addTodo 함수가 실행됩니다.
            이때 input에 담긴 글자가 todos 배열로 옮겨가며 화면이 업데이트됩니다.*/}
                    <button onClick={addTodo}>추가</button>
                </div>
            )}
            {/* 목록 출력: 배열에 담긴 데이터를 하나씩 리스트 아이템으로 변환 */}
            {/* css(ul):여백(margin:20px auto,padding:0),너비(width:90%,maxWidth:500px),기타(listStyle:none) */}
            <ul
                style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "20px auto", // 위아래 여백 20px, 좌우는 auto로 설정하여 중앙 정렬
                    maxWidth: "500px", // 목록의 최대 너비를 적절히 제한 (가장 중요!)
                    width: "90%", // 화면이 작아질 때를 대비해 유연하게 설정
                }}>
                {todos.map((todo) => (
                    // css(li):정렬(display:flex,alignItems:center),여백(marginBottom:10,padding:10),기타(gap:12,bg:f9f9f9,bdrs:8)
                    <li
                        key={todo.id}
                        style={{
                            marginBottom: "10px",
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "10px",
                            backgroundColor: "#f9f9f9", // 각 항목에 배경색을 살짝 주면 더 깔끔해요
                            borderRadius: "8px",
                        }}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => isComplete(todo.id)}
                            style={{ cursor: "pointer" }}
                        />
                        <span
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                color: todo.completed ? "#888" : "#000",
                                flexGrow: 1,
                                cursor: "pointer",
                            }}
                            onClick={() => isComplete(todo.id)}>
                            {todo.text}
                        </span>
                        {/* 버튼들을 감싸는 div 추가 (정렬 관리 용이) */}
                        <div style={{ display: "flex", gap: "5px" }}>
                            <button onClick={() => editClick(todo)}>수정</button>
                            <button onClick={() => deleteTodo(todo.id)}>삭제</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
// 이 컴포넌트를 다른 파일(예: App.js)에서 불러와 쓸 수 있도록 내보냄
export default TodoApp;
