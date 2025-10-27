export const getTodos = () => (dispatch) => {
	dispatch({ type: 'GET_TODOS_REQUEST' });

	fetch('http://localhost:3000/toDos')
		.then((loadedData) => loadedData.json())
		.then((todos) => {
			dispatch({
				type: 'GET_TODOS_SUCCESS',
				payload: todos,
			});
		});
};
