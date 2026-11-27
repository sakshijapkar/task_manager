
package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

    @Query("""
        SELECT t FROM Task t
        WHERE
        (:search IS NULL OR
         LOWER(t.title) LIKE LOWER(CONCAT('%', :search, '%')))
        AND
        (:status IS NULL OR t.status = :status)
        AND
        (:priority IS NULL OR t.priority = :priority)
        """)
    List<Task> searchAndFilter(
            @Param("search") String search,
            @Param("status") String status,
            @Param("priority") String priority
    );

}
