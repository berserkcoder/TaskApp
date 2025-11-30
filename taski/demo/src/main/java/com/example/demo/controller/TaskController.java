package com.example.demo.controller;

import com.example.demo.model.Task;
import com.example.demo.service.TaskService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000") // allow frontend access
@RestController  // used to create RESTful web services
@RequestMapping("/api/tasks") // defines the base URL for the controller
public class TaskController {
    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Task>> getTask(){
        try {
            List<Task> tasks = service.getAllTasks();
            return ResponseEntity.ok(tasks);
        } catch (Exception e) {
            // Something went wrong on the server
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping
    public ResponseEntity<Task> addTask(@RequestBody Task task){
        try {
            Task added = service.addTask(task);
            if(added != null) return ResponseEntity.ok(added);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            // Something went wrong on the server
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Boolean> updateTask(@PathVariable Long id,@RequestBody Task task){
        Boolean updated = service.updateTask(id,task);
        if(updated) return new ResponseEntity<>(updated,HttpStatus.OK);
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Boolean> deleteTask(@PathVariable Long id){
        Boolean deleted = service.deleteTask(id);
        if(deleted) return new ResponseEntity<>(deleted,HttpStatus.OK);
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }
}