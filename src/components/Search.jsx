import { useDispatch, useSelector } from 'react-redux';
import { setSearchText, setSearching, setSearchInputValue } from '../actions/uiActions';
import { debounce } from '../utils/debounce';
import { useRef } from 'react';
import styles from './Search.module.css';

export const Search = () => {
	const dispatch = useDispatch();
	const { isSearching, searchInputValue } = useSelector((state) => state.ui);

	const debouncedSearch = useRef(
		debounce((value) => {
			dispatch(setSearchText(value));
		}, 300),
	).current;

	const onChange = ({ target }) => {
		const value = target.value;
		dispatch(setSearchInputValue(value));
		debouncedSearch(value);
	};

	const handleSearchingClick = () => {
		if (isSearching) {
			dispatch(setSearchInputValue(''));
			dispatch(setSearchText(''));
			dispatch(setSearching(false));
		} else {
			if (searchInputValue.trim()) {
				dispatch(setSearching(true));
			}
		}
	};

	return (
		<div className={styles.searchContainer}>
			<input
				className={styles.input}
				type="text"
				placeholder="Введите текст задачи..."
				value={searchInputValue}
				onChange={onChange}
			/>

			<button className={styles.button} onClick={handleSearchingClick}>
				{isSearching ? 'Отменить поиск' : 'Поиск задач'}
			</button>
		</div>
	);
};
