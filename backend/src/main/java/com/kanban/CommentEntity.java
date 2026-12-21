package com.kanban;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="comments")
public class CommentEntity {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    @Column(nullable=false,length=4000) private String body;
    @Column(nullable=false) private Instant createdAt = Instant.now();
    @JsonIgnore @ManyToOne(optional=false,fetch=FetchType.LAZY) @JoinColumn(name="task_id")
    private TaskEntity task;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getBody(){return body;} public void setBody(String body){this.body=body;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant createdAt){this.createdAt=createdAt;}
    public TaskEntity getTask(){return task;} public void setTask(TaskEntity task){this.task=task;}
}
