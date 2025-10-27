const initialState = {
	isSorting: false,
	searchText: '',
	isSearching: false,
	newTask: '',
	editingTaskId: null,
	editText: '',
	searchInputValue: '',
};

export const uiReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'SET_SORTING':
			return {
				...state,
				isSorting: action.payload,
			};

		case 'SET_SEARCH_TEXT':
			return {
				...state,
				searchText: action.payload,
			};

		case 'SET_SEARCHING':
			return {
				...state,
				isSearching: action.payload,
			};

		case 'SET_NEW_TASK':
			return {
				...state,
				newTask: action.payload,
			};

		case 'SET_EDITING_TASK':
			return {
				...state,
				editingTaskId: action.payload,
			};

		case 'SET_EDIT_TEXT':
			return {
				...state,
				editText: action.payload,
			};

		case 'SET_SEARCH_INPUT_VALUE':
			return {
				...state,
				searchInputValue: action.payload,
			};

		default:
			return state;
	}
};
