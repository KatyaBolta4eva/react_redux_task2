import { setEditingTask, setEditText } from '../actions/uiActions';
import { useDispatch, useSelector } from 'react-redux';
import { updateTodos, deleteTodos } from '../actions/todoAction';
import styles from './Task.module.css';

export const Task = ({ id, todo }) => {
	const dispatch = useDispatch();
	const { isUpdating, isDeleting } = useSelector((state) => state.todos);
	const { editingTaskId, editText } = useSelector((state) => state.ui);

	const isEditing = editingTaskId === id;

	const handleEditClick = () => {
		dispatch(setEditingTask(id));
		dispatch(setEditText(todo));
	};

	const handleEditTextChange = ({ target }) => {
		dispatch(setEditText(target.value));
	};

	const handleSaveClick = () => {
		dispatch(updateTodos(id, editText));
		dispatch(setEditingTask(null));
	};

	const handleCancelClick = () => {
		dispatch(setEditingTask(null));
	};

	const handleDeleteClick = () => {
		dispatch(deleteTodos(id));
	};

	return (
		<>
			{isEditing ? (
				<div className={styles.editContainer}>
					<input
						className={styles.editInput}
						key={id}
						value={editText}
						onChange={handleEditTextChange}
					/>
					<button
						className={styles.button}
						disabled={isUpdating}
						onClick={handleSaveClick}
					>
						Сохранить
					</button>
					<button
						className={styles.button}
						disabled={isUpdating}
						onClick={handleCancelClick}
					>
						Отмена
					</button>
				</div>
			) : (
				<div className={styles.taskContainer}>
					<div>{todo}</div>
					<button className={styles.button} onClick={handleEditClick}>
						Редактировать
					</button>
					<button
						className={styles.button}
						disabled={isDeleting}
						onClick={handleDeleteClick}
					>
						Удалить задание
					</button>
				</div>
			)}
		</>
	);
};
