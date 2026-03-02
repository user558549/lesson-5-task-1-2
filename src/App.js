import { useState, useEffect } from "react";
import styles from "./App.module.css";
import Loader from "./Loader";
import { useForm } from "react-hook-form";
import { TaskCard } from "./TaskCard";

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [isLoader, setIsLoader] = useState(true);
	const [changeTask, setchangeTask] = useState("");
	const [isSortTodos, setIsSortTodos] = useState(false);
	const [search, setSearch] = useState("");
	const [originalStateTodos, setOriginalStateTodos] = useState([]);

	const { register, handleSubmit, reset } = useForm();

	async function getTodos() {
		setIsLoader(true);
		try {
			await new Promise((resolve) => setTimeout(resolve, 2000));

			const response = await fetch("http://localhost:3005/todos");
			const json = await response.json();
			setTodos(json);
			setOriginalStateTodos([...json]);
		} catch (err) {
			console.log(err);
		} finally {
			setIsLoader(false);
		}
	}

	const SortTaskAlphabetically = () => {
		const localArraySortTodos = [...todos];
		if (!isSortTodos) {
			const sortTodosAlhabet = localArraySortTodos.sort((objOne, objTwo) =>
				objOne.description.localeCompare(objTwo.description),
			);
			setTodos([...sortTodosAlhabet]);
			setIsSortTodos(true);
		} else {
			setTodos([...originalStateTodos]);
			setIsSortTodos(false);
		}
	};

	useEffect(() => {
		getTodos(setTodos, setIsLoader);
	}, []);

	const createTodo = async (data) => {
		try {
			await fetch("http://localhost:3005/todos", {
				method: "POST",
				headers: { "Content-Type": "application/json;charset=utf-8" },
				body: JSON.stringify({
					name: data.taskName,
					description: data.task,
				}),
			});
			await getTodos();
		} catch (err) {
			console.log(err);
		}
		reset();
	};

	const renameTask = async (id) => {
		try {
			await fetch(`http://localhost:3005/todos/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json;charset=utf-8" },
				body: JSON.stringify({
					description: changeTask,
				}),
			});
			await getTodos();
		} catch (err) {
			console.log(err);
		}
		setchangeTask("");
	};

	const deleteTask = async (id) => {
		try {
			await fetch(`http://localhost:3005/todos/${id}`, {
				method: "DELETE",
			});
			await getTodos();
		} catch (err) {
			console.log(err);
		}
	};

	const searchTask = ({ target: { value } }) => {
		setSearch(value);
		if (value === "") {
			const arrayNotFindTask = todos.map((objTask) => {
				return { ...objTask, statusSearch: false };
			});
			setTodos([...arrayNotFindTask]);
			return;
		}

		const arrayFindTask = todos.map((objTask) => {
			if (objTask.description.toLowerCase().includes(value.toLowerCase())) {
				return { ...objTask, statusSearch: true };
			} else {
				return objTask;
			}
		});
		setTodos([...arrayFindTask]);
	};

	return (
		<>
			<label>Поиск задачи</label>
			<input type="text" value={search} onChange={searchTask} />

			<button onClick={() => SortTaskAlphabetically()}>
				{isSortTodos
					? "Вернуть изначальный порядок"
					: "Сортировать задачи по алфавиту"}
			</button>
			{isSortTodos && (
				<p>
					Включена сортировка по алфавиту, обновите страницу, чтобы вернуться к
					изначальному порядку
				</p>
			)}
			<form onSubmit={handleSubmit(createTodo)} className={styles.form}>
				<label>Имя задачи:</label>
				<input type="text" {...register("taskName")} />
				<label>Внести новую задачу:</label>
				<input type="text" {...register("task")} />
				<button type="submit">Добавить задачу</button>
			</form>
			<div className={styles.container}>
				{isLoader ? (
					<Loader />
				) : (
					<ul className={styles.container_ul}>
						{todos.map((todo) => (
							<TaskCard
								key={todo.id}
								todo={todo}
								deleteTask={() => deleteTask(todo.id)}
								renameTask={() => renameTask(todo.id)}
								setchangeTask={setchangeTask}
							/>
						))}
					</ul>
				)}
			</div>
		</>
	);
};
