
package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Task;
import com.example.demo.service.TaskService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskService service;

    // Constructor Injection
    public TaskController(TaskService service) {
        this.service = service;
    }

    //Get All Tasks with Search and Filters
    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks(

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            String status,

            @RequestParam(required = false)
            String priority) {

        List<Task> tasks = service.getAllTasks(
                search,
                status,
                priority
        );

        return ResponseEntity.ok(tasks);
    }

    //Get Task By ID
    @GetMapping("/{id}")
    public ResponseEntity<Task> getTaskById(
            @PathVariable Long id) {

        Task task = service.getTaskById(id);

        return ResponseEntity.ok(task);
    }

    //Create New Task
    @PostMapping
    public ResponseEntity<Task> createTask(
            @Valid @RequestBody Task task) {

        Task savedTask = service.createTask(task);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedTask);
    }

    //Update Existing Task
    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(

            @PathVariable Long id,

            @Valid @RequestBody Task task) {

        Task updatedTask = service.updateTask(id, task);

        return ResponseEntity.ok(updatedTask);
    }

    //Delete Task
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Long id) {

        service.deleteTask(id);

        return ResponseEntity
                .noContent()
                .build();
    }

}
