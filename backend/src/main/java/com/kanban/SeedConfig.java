package com.kanban;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SeedConfig {
    @Bean
    CommandLineRunner seed(TaskRepository tasks) {
        return args -> {
            if(tasks.count()>0) return;
            TaskEntity task=new TaskEntity();
            task.setTitle("Plan MVP launch"); task.setDescription("Define the smallest useful release.");
            task.setPriority(Priority.HIGH); task.setAssignee("Alex"); task.setColumnName(ColumnName.TODO); task.setPosition(0); task.setLabels("Planning,MVP");
            task.setDueDate(java.time.LocalDate.now().plusDays(7));
            tasks.save(task);
            TaskEntity task2=new TaskEntity();
            task2.setTitle("Build board shell"); task2.setDescription("Create the fixed four-column experience.");
            task2.setPriority(Priority.MEDIUM); task2.setAssignee("Sam"); task2.setColumnName(ColumnName.IN_PROGRESS); task2.setPosition(0); task2.setLabels("Frontend");
            tasks.save(task2);
        };
    }
}
