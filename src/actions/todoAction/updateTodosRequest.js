export const updateTodos = (id, text) => (dispatch) => {
	dispatch({ type: 'UPDATE_TODO_REQUEST' });
	fetch(`http://localhost:3000/toDos/${id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json;charset=utf-8' },
		body: JSON.stringify({ todo: text }),
	})
		.then((res) => res.json())
		.then((updatedTodo) => {
			dispatch({ type: 'UPDATE_TODO_SUCCESS', payload: updatedTodo });
		});
};
