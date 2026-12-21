package com.kanban;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="http://localhost:5173")
public class ApiController {
    private final TaskRepository tasks;
    private final CommentRepository comments;

    public ApiController(TaskRepository tasks, CommentRepository comments) {
        this.tasks=tasks; this.comments=comments;
    }

    public record TaskRequest(@NotBlank String title, String description, Priority priority,
                              String assignee, LocalDate dueDate, String labels, @NotNull ColumnName column) {}
    public record MoveRequest(@NotNull ColumnName column, @NotNull Integer position) {}
    public record OrderRequest(Map<ColumnName,List<Long>> columns) {}
    public record CommentRequest(@NotBlank String body) {}

    @GetMapping("/board")
    @Transactional(readOnly=true)
    public Map<String,Object> board() {
        Map<String,Object> out=new LinkedHashMap<>();
        out.put("columns", Arrays.stream(ColumnName.values()).map(c -> {
            Map<String,Object> column=new LinkedHashMap<>();
            column.put("id",c.name()); column.put("title",columnTitle(c));
            column.put("count",tasks.findByColumnNameOrderByPositionAsc(c).size());
            return column;
        }).toList());
        out.put("tasks", tasks.findAll().stream().sorted(Comparator.comparing(TaskEntity::getColumnName).thenComparing(TaskEntity::getPosition)).map(this::taskView).toList());
        return out;
    }

    @PostMapping("/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String,Object> create(@Valid @RequestBody TaskRequest request) {
        TaskEntity task=new TaskEntity();
        apply(task,request); task.setCreatedAt(Instant.now());
        task.setPosition(nextPosition(request.column()));
        return taskView(tasks.save(task));
    }

    @PutMapping("/tasks/{id}")
    public Map<String,Object> update(@PathVariable Long id,@Valid @RequestBody TaskRequest request) {
        TaskEntity task=tasks.findById(id).orElseThrow(() -> notFound("Task",id));
        apply(task,request); return taskView(tasks.save(task));
    }

    @DeleteMapping("/tasks/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        TaskEntity task=tasks.findById(id).orElseThrow(() -> notFound("Task",id));
        tasks.delete(task);
    }

    @PutMapping("/tasks/{id}/move")
    public Map<String,Object> move(@PathVariable Long id,@RequestBody MoveRequest request) {
        TaskEntity task=tasks.findById(id).orElseThrow(() -> notFound("Task",id));
        task.setColumnName(request.column()); task.setPosition(request.position()); return taskView(tasks.save(task));
    }

    @PutMapping("/board/order")
    @Transactional
    public Map<String,Object> order(@RequestBody OrderRequest request) {
        if (request.columns()==null || Arrays.stream(ColumnName.values()).anyMatch(c -> !request.columns().containsKey(c))) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"All four columns are required");
        Set<Long> seen=new HashSet<>();
        for (ColumnName column:ColumnName.values()) {
            List<Long> ids=request.columns().get(column);
            if(ids==null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Column is required");
            for(int i=0;i<ids.size();i++) {
                Long id=ids.get(i);
                if(!seen.add(id)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Duplicate task");
                TaskEntity task=tasks.findById(id).orElseThrow(() -> notFound("Task",id));
                task.setColumnName(column); task.setPosition(i); tasks.save(task);
            }
        }
        long taskCount=tasks.count();
        if(seen.size()!=taskCount) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Every task must be included");
        return board();
    }

    @PostMapping("/tasks/{id}/comments")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String,Object> addComment(@PathVariable Long id,@Valid @RequestBody CommentRequest request) {
        TaskEntity task=tasks.findById(id).orElseThrow(() -> notFound("Task",id));
        CommentEntity comment=new CommentEntity(); comment.setBody(request.body()); comment.setCreatedAt(Instant.now()); comment.setTask(task);
        return commentView(comments.save(comment));
    }

    @PutMapping("/comments/{id}")
    public Map<String,Object> updateComment(@PathVariable Long id,@Valid @RequestBody CommentRequest request) {
        CommentEntity comment=comments.findById(id).orElseThrow(() -> notFound("Comment",id));
        comment.setBody(request.body()); return commentView(comments.save(comment));
    }

    @DeleteMapping("/comments/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteComment(@PathVariable Long id) {
        CommentEntity comment=comments.findById(id).orElseThrow(() -> notFound("Comment",id));
        comments.delete(comment);
    }

    private void apply(TaskEntity task,TaskRequest r){
        task.setTitle(r.title()); task.setDescription(r.description()); task.setPriority(r.priority()==null?Priority.MEDIUM:r.priority());
        task.setAssignee(r.assignee()); task.setDueDate(r.dueDate()); task.setLabels(r.labels()); task.setColumnName(r.column());
    }
    private int nextPosition(ColumnName column){return tasks.findByColumnNameOrderByPositionAsc(column).size();}
    private Map<String,Object> taskView(TaskEntity t){
        Map<String,Object> m=new LinkedHashMap<>(); m.put("id",t.getId()); m.put("title",t.getTitle()); m.put("description",t.getDescription());
        m.put("priority",t.getPriority().name()); m.put("assignee",t.getAssignee()); m.put("createdAt",t.getCreatedAt());
        m.put("dueDate",t.getDueDate()); m.put("labels",t.getLabels()==null?List.of():Arrays.stream(t.getLabels().split(",")).map(String::trim).filter(s->!s.isEmpty()).toList());
        m.put("column",t.getColumnName().name()); m.put("position",t.getPosition());
        List<Map<String,Object>> comments=t.getComments().stream().map(this::commentView).toList();
        m.put("comments",comments);
        m.put("latestComment",comments.isEmpty()?null:comments.getLast());
        return m;
    }
    private Map<String,Object> commentView(CommentEntity c){
        return Map.of("id",c.getId(),"body",c.getBody(),"createdAt",c.getCreatedAt());
    }
    private String columnTitle(ColumnName c){
        return switch(c){case TODO->"To Do";case IN_PROGRESS->"In Progress";case TESTING->"Testing";case DONE->"Done";};
    }
    private ResponseStatusException notFound(String type,Long id){return new ResponseStatusException(HttpStatus.NOT_FOUND,type+" not found: "+id);}
}
