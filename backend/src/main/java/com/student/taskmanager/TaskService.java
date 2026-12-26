
package com.student.taskmanager;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    // Get all tasks
    public List<Task> getAllTasks() {

        return taskRepository.findAll();

    }

    // Get task by ID
    public Task getTaskById(Long id) {

        return taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Task not found"
                ));

    }

    // Add new task
    public Task addTask(Task task) {

        // Set default priority
        if (task.getPriority() == null ||
                task.getPriority().isBlank()) {

            task.setPriority("Medium");

        }

        // Default completed status
        task.setCompleted(false);

        return taskRepository.save(task);

    }

    // Update existing task
    public Task updateTask(Long id, Task updatedTask) {

        Task existingTask = getTaskById(id);

        existingTask.setTitle(updatedTask.getTitle());

        existingTask.setDescription(updatedTask.getDescription());

        existingTask.setCompleted(updatedTask.isCompleted());

        existingTask.setPriority(
            updatedTask.getPriority() == null ||
            updatedTask.getPriority().isBlank()
                ? "Medium"
                : updatedTask.getPriority()
        );

        existingTask.setDueDate(updatedTask.getDueDate());

        return taskRepository.save(existingTask);

    }

    // Delete task
    public void deleteTask(Long id) {

        Task task = getTaskById(id);

        taskRepository.delete(task);

    }

}
