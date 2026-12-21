package com.kanban;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tasks")
public class TaskEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable=false) private String title;
    @Column(length=4000) private String description;
    @Enumerated(EnumType.STRING) private Priority priority = Priority.MEDIUM;
    private String assignee;
    @Column(nullable=false) private Instant createdAt = Instant.now();
    private LocalDate dueDate;
    @Column(length=2000) private String labels;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private ColumnName columnName = ColumnName.TODO;
    @Column(nullable=false) private Integer position = 0;
    @OneToMany(mappedBy="task", cascade=CascadeType.ALL, orphanRemoval=true)
    @OrderBy("createdAt ASC")
    private List<CommentEntity> comments = new ArrayList<>();

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getTitle(){return title;} public void setTitle(String title){this.title=title;}
    public String getDescription(){return description;} public void setDescription(String description){this.description=description;}
    public Priority getPriority(){return priority;} public void setPriority(Priority priority){this.priority=priority;}
    public String getAssignee(){return assignee;} public void setAssignee(String assignee){this.assignee=assignee;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant createdAt){this.createdAt=createdAt;}
    public LocalDate getDueDate(){return dueDate;} public void setDueDate(LocalDate dueDate){this.dueDate=dueDate;}
    public String getLabels(){return labels;} public void setLabels(String labels){this.labels=labels;}
    public ColumnName getColumnName(){return columnName;} public void setColumnName(ColumnName columnName){this.columnName=columnName;}
    public Integer getPosition(){return position;} public void setPosition(Integer position){this.position=position;}
    public List<CommentEntity> getComments(){return comments;} public void setComments(List<CommentEntity> comments){this.comments=comments;}
}
