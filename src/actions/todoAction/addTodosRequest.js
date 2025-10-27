export const addTodos = (text) => (dispatch) => {
	dispatch({ type: 'ADD_TODO_REQUEST' });
	fetch('http://localhost:3000/toDos', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json;charset=utf-8' },
		body: JSON.stringify({ todo: text }),
	})
		.then((res) => res.json())
		.then((newTodo) => {
			dispatch({ type: 'ADD_TODO_SUCCESS', payload: newTodo });
		});
};
