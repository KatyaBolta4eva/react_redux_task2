import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTodos } from './actions/todoAction/getTodosRequest';
import { Field } from './components/Field';
import { List } from './components/List';
import './App.css';

function App() {
	const dispatch = useDispatch();
	const { items: toDos } = useSelector((state) => state.todos);

	useEffect(() => {
		dispatch(getTodos());
	}, [dispatch]); // or []

	return (
		<>
			<h1 className="app-title">TODO List</h1>
			<Field />
			<List toDos={toDos} />
		</>
	);
}

export default App;
