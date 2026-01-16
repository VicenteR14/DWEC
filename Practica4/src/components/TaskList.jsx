import TaskItem from "./TaskItem.jsx";

function TaskList({tasks}) {
  return(
    <>
      <ul>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </>
  )
}

export default TaskList;