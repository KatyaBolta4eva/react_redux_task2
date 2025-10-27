import { useDispatch, useSelector } from 'react-redux';
import { addTodos } from '../actions/todoAction/addTodosRequest';
import { setNewTask } from '../actions/uiActions/';
import styles from './Field.module.css';

export const Field = () => {
	const dispatch = useDispatch();

	const { isCreating } = useSelector((state) => state.todos);
	const { newTask } = useSelector((state) => state.ui);

	const handleChange = ({ target }) => {
		dispatch(setNewTask(target.value));
	};

	const handleAddTodos = () => {
		if (!newTask.trim()) return;
		dispatch(addTodos(newTask));
		dispatch(setNewTask(''));
	};

	return (
		<div className={styles.fieldContainer}>
			<input
				className={styles.input}
				value={newTask}
				onChange={handleChange}
				type="text"
				placeholder="Введите новое задание..."
			/>
			<button
				className={styles.addButton}
				disabled={isCreating}
				onClick={handleAddTodos}
			>
				Добавить новую задачу
			</button>
		</div>
	);
};
