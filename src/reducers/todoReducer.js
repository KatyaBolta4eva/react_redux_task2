const initialState = {
	items: [],
	isLoading: false,
	isCreating: false,
	isUpdating: false,
	isDeleting: false,
};

export const todoReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'GET_TODOS_REQUEST':
			return { ...state, isLoading: true };

		case 'GET_TODOS_SUCCESS':
			return { ...state, isLoading: false, items: action.payload };

		case 'ADD_TODO_REQUEST':
			return { ...state, isCreating: true };

		case 'ADD_TODO_SUCCESS':
			return { ...state, isCreating: false, items: [...state.items, action.payload] };

		case 'UPDATE_TODO_REQUEST':
			return { ...state, isUpdating: true };

		case 'UPDATE_TODO_SUCCESS':
			return {
				...state,
				isUpdating: false,
				items: state.items.map((todo) =>
					todo.id === action.payload.id ? action.payload : todo,
				),
			};

		case 'DELETE_TODO_REQUEST':
			return { ...state, isDeleting: true };

		case 'DELETE_TODO_SUCCESS':
			return {
				...state,
				isDeleting: false,
				items: state.items.filter((todo) => todo.id !== action.payload),
			};

		default:
			return state;
	}
};
