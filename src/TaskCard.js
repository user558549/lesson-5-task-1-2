import styles from "./TaskCard.module.css";
import { useState } from "react";

export const TaskCard = ({ todo, renameTask, deleteTask, setchangeTask }) => {
	const [value, setValue] = useState("");

	const changeValue = ({ target: { value } }) => {
		setValue(value);
		setchangeTask(value);
	};

	return (
		<li className={`${styles.li_style} ${styles.task_card}`}>
			<p>{`${todo.name}:`}</p>
			<p className={todo.statusSearch ? styles.find_todo : ""}>
				{todo.description}
			</p>
			<input
				type="text"
				placeholder="Введите новую задачу"
				value={value}
				onChange={changeValue}
			/>
			<button onClick={renameTask}>Редактировать задачу</button>
			<button onClick={deleteTask}>Удалить задачу</button>
		</li>
	);
};
