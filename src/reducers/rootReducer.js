import { combineReducers } from 'redux';
import { todoReducer } from './todoReducer';
import { uiReducer } from './uiReducer';

export const rootReducer = combineReducers({
	todos: todoReducer,
	ui: uiReducer,
});
