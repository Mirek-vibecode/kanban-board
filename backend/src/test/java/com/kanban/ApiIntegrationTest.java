package com.kanban;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ApiIntegrationTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper mapper;
    @Autowired TaskRepository tasks;

    @Test
    void boardHasFixedColumnsAndTasks() throws Exception {
        mvc.perform(get("/api/board")).andExpect(status().isOk())
            .andExpect(jsonPath("$.columns.length()").value(4))
            .andExpect(jsonPath("$.columns[0].title").value("To Do"))
            .andExpect(jsonPath("$.columns[0].count").exists())
            .andExpect(jsonPath("$.columns[3].title").value("Done"));
    }

    @Test
    void taskCrudAndValidation() throws Exception {
        mvc.perform(post("/api/tasks").contentType(MediaType.APPLICATION_JSON)
            .content("{\"title\":\"\",\"priority\":\"MEDIUM\",\"column\":\"TODO\"}"))
            .andExpect(status().isBadRequest());

        String created=mvc.perform(post("/api/tasks").contentType(MediaType.APPLICATION_JSON)
            .content("{\"title\":\"Test task\",\"priority\":\"LOW\",\"column\":\"TODO\",\"labels\":\"Test\"}"))
            .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        long id=mapper.readTree(created).get("id").asLong();
        mvc.perform(get("/api/board")).andExpect(status().isOk());
        mvc.perform(put("/api/tasks/"+id).contentType(MediaType.APPLICATION_JSON)
            .content("{\"title\":\"Updated task\",\"priority\":\"HIGH\",\"column\":\"DONE\",\"labels\":\"Test\"}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.title").value("Updated task"));
        mvc.perform(delete("/api/tasks/"+id)).andExpect(status().isNoContent());
    }

    @Test
    void commentsCanBeAddedAndDeleted() throws Exception {
        String created=mvc.perform(post("/api/tasks").contentType(MediaType.APPLICATION_JSON)
            .content("{\"title\":\"Comment task\",\"priority\":\"MEDIUM\",\"column\":\"TODO\"}"))
            .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        long id=mapper.readTree(created).get("id").asLong();
        String comment=mvc.perform(post("/api/tasks/"+id+"/comments").contentType(MediaType.APPLICATION_JSON)
            .content("{\"body\":\"A comment\"}")).andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        long commentId=mapper.readTree(comment).get("id").asLong();
        mvc.perform(delete("/api/comments/"+commentId)).andExpect(status().isNoContent());
        mvc.perform(delete("/api/tasks/"+id)).andExpect(status().isNoContent());
    }

    @Test
    void boardOrderCanPersist() throws Exception {
        String board=mvc.perform(get("/api/board")).andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        JsonNode root=mapper.readTree(board);
        java.util.Map<String,java.util.List<Long>> columns=new java.util.LinkedHashMap<>();
        for(String column:java.util.List.of("TODO","IN_PROGRESS","TESTING","DONE")) {
            java.util.List<Long> ids=new java.util.ArrayList<>();
            root.get("tasks").forEach(task->{
                if(task.get("column").asText().equals(column)) ids.add(task.get("id").asLong());
            });
            columns.put(column,ids);
        }
        if(!columns.get("TODO").isEmpty()) {
            Long moved=columns.get("TODO").remove(0);
            columns.get("DONE").add(moved);
        }
        String payload=mapper.writeValueAsString(java.util.Map.of("columns",columns));
        mvc.perform(put("/api/board/order").contentType(MediaType.APPLICATION_JSON).content(payload))
            .andExpect(status().isOk());
    }
}
