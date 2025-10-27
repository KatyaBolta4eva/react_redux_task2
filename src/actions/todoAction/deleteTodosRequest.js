export const deleteTodos = (id) => (dispatch) => {
	dispatch({ type: 'DELETE_TODO_REQUEST' });
	fetch(`http://localhost:3000/toDos/${id}`, { method: 'DELETE' })
		.then((rawResponse) => rawResponse.json())
		.then(() => {
			dispatch({ type: 'DELETE_TODO_SUCCESS', payload: id });
		});
};
