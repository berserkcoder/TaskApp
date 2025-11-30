import React from "react";

const TaskItem = ({ task, onDelete, onToggle, onEdit }) => {
  return (
    <div className="flex justify-between items-center p-3 border rounded mb-2 bg-white shadow">
      <label className="flex items-start gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="mt-1"
        />

        <div>
          <div
            className={
              task.completed
                ? "line-through text-gray-500 font-medium"
                : "font-medium"
            }
          >
            {task.title}
          </div>

          {task.description && (
            <div className="text-sm text-gray-600">
              {task.description}
            </div>
          )}
        </div>
      </label>

      <div className="flex gap-2">
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="bg-red-500 text-white px-3 py-1 rounded"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;

