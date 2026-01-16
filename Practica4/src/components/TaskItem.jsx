function TaskItem({ id, task }) {
  return (
    <li key={id}>
      <strong>{task.title}</strong> -{" "}
      {task.completed ? "Hecha" : "Por hacer"}
    </li>
  )
}

export default TaskItem;