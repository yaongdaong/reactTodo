import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  // 수정 관련 상태 추가
  const [isEditing, setIsEditing] = useState(false); // 수정 모드 여부
  const [currentTodo, setCurrentTodo] = useState({}); // 현재 수정 중인 Todo 객체

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = { id: Date.now(), text: inputValue, completed: false };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // --- 수정 기능 함수들 ---
  
  // 1. 수정 버튼 클릭 시 (수정 모드 진입)
  const handleEditClick = (todo) => {
    setIsEditing(true);
    setCurrentTodo({ ...todo });
  };

  // 2. 수정창에서 글자 입력 시
  const handleEditInputChange = (e) => {
    setCurrentTodo({ ...currentTodo, text: e.target.value });
  };

  // 3. 수정 완료(저장) 버튼 클릭 시
  const handleUpdateTodo = () => {
    setTodos(todos.map((todo) => 
      todo.id === currentTodo.id ? currentTodo : todo
    ));
    setIsEditing(false); // 수정 모드 종료
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>투두리스트 (수정 기능 포함) ✍️</h2>
      
      {/* 상황에 따라 입력창이 바뀜 (추가 모드 vs 수정 모드) */}
      {isEditing ? (
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            value={currentTodo.text}
            onChange={handleEditInputChange}
            style={{ padding: '8px', width: '60%' }}
          />
          <button onClick={handleUpdateTodo} style={{ marginLeft: '5px' }}>저장</button>
          <button onClick={() => setIsEditing(false)} style={{ marginLeft: '5px' }}>취소</button>
        </div>
      ) : (
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="할 일을 입력하세요"
            style={{ padding: '8px', width: '70%' }}
          />
          <button onClick={addTodo} style={{ marginLeft: '5px' }}>추가</button>
        </div>
      )}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
  <li key={todo.id} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
    {/* 1. 체크박스 추가 */}
    <input
      type="checkbox"
      checked={todo.completed} // 완료 상태면 체크됨
      onChange={() => toggleComplete(todo.id)} // 클릭 시 상태 반전
      style={{ cursor: 'pointer' }}
    />

    {/* 2. 텍스트 표시 (체크박스와 연동) */}
    <span
      style={{
        textDecoration: todo.completed ? 'line-through' : 'none',
        color: todo.completed ? '#888' : '#000', // 완료 시 회색으로 흐리게
        flexGrow: 1,
        cursor: 'pointer'
      }}
      onClick={() => toggleComplete(todo.id)} // 글자를 눌러도 체크되게 하면 더 편해요!
    >
      {todo.text}
    </span>

    <button onClick={() => handleEditClick(todo)}>수정</button>
    <button onClick={() => deleteTodo(todo.id)} style={{ color: 'red' }}>삭제</button>
  </li>
))}
      </ul>
    </div>
  );
}

export default App;