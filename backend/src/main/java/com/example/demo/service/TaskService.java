
package com.example.demo.service;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Task;
import com.example.demo.repository.TaskRepository;
import com.example.demo.exception.ResourceNotFoundException;

@Service
public class TaskService {

    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

 public List<Task> getAllTasks(
         String search,
         String status,
         String priority) {

     // Normalize search
     if (search != null && search.isBlank()) {
         search = null;
     } else if (search != null) {
         search = search.trim();
     }

     status = normalize(status);

     if (status != null) {
         validateStatus(status);
     }

     priority = normalize(priority);

     if (priority != null) {
         validatePriority(priority);
     }

     return repository.searchAndFilter(
             search,
             status,
             priority
     );
 }

    public Task getTaskById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Task not found with id: " + id
                    )
                );
    }

    public Task createTask(Task task) {

        normalizeTask(task);

        validateTask(task);

        task.setId(null);

        return repository.save(task);
    }

    public Task updateTask(Long id, Task task) {

        Task existingTask = getTaskById(id);

        normalizeTask(task);

        validateTask(task);

        existingTask.setTitle(task.getTitle());

        existingTask.setDescription(
                task.getDescription()
        );

        existingTask.setStatus(
                task.getStatus()
        );

        existingTask.setPriority(
                task.getPriority()
        );

        existingTask.setDueDate(
                task.getDueDate()
        );

        return repository.save(existingTask);
    }

    public void deleteTask(Long id) {

        Task task = getTaskById(id);

        repository.delete(task);
    }

    private String normalize(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim().toUpperCase(Locale.ROOT);
    }

    private void normalizeTask(Task task) {

        if (task.getTitle() != null) {
            task.setTitle(task.getTitle().trim());
        }

        if (task.getStatus() != null) {
            task.setStatus(
                    normalize(task.getStatus())
            );
        }

        if (task.getPriority() != null) {
            task.setPriority(
                    normalize(task.getPriority())
            );
        }
    }

    private void validateTask(Task task) {

        validateStatus(task.getStatus());

        validatePriority(task.getPriority());
    }

    private void validateStatus(String status) {

        if (status == null ||
            !List.of(
                "PENDING",
                "IN_PROGRESS",
                "COMPLETED"
            ).contains(status)) {

            throw new IllegalArgumentException(
                "Invalid status. Use PENDING, IN_PROGRESS or COMPLETED"
            );
        }
    }

    private void validatePriority(String priority) {

        if (priority == null ||
            !List.of(
                "LOW",
                "MEDIUM",
                "HIGH"
            ).contains(priority)) {

            throw new IllegalArgumentException(
                "Invalid priority. Use LOW, MEDIUM or HIGH"
            );
        }
    }

}
