package com.example.demo.service;

import com.example.demo.model.Task;
import com.example.demo.repository.TaskRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service  // used to encapsulate business logic in a Spring application
public class TaskService {
    private final TaskRepository repo;

    public TaskService(TaskRepository repo) {
        this.repo = repo;
    }

    public List<Task> getAllTasks(){
        return repo.findAll();
    }

    public Task addTask(Task task){
        return repo.save(task);
    }

    public Boolean updateTask(Long id, Task updatedTask) {
        Task t = repo.findById(id).map(task -> {
            task.setTitle(updatedTask.getTitle());
            task.setDescription(updatedTask.getDescription());
            task.setCompleted(updatedTask.isCompleted());
            return repo.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found"));
        if(t != null) return true;
        return false;
    }

    public Boolean deleteTask(Long id) {
        try {
            repo.deleteById(id);
            return true;
        }
        catch (Exception e){
            return false;
        }
    }
}