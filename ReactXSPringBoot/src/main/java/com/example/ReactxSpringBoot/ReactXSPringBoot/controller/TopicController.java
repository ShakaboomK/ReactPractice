package com.example.ReactxSpringBoot.ReactXSPringBoot.controller;

import com.example.ReactxSpringBoot.ReactXSPringBoot.entity.Topics;
import com.example.ReactxSpringBoot.ReactXSPringBoot.service.TopicsService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/topics")
@CrossOrigin(origins = "http://localhost:5173", methods =  {RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE})
public class TopicController {

    private TopicsService topicsService;

    @PostMapping("/create/topic")
    public ResponseEntity<Topics> createTopic(@RequestBody Topics request){
        return new ResponseEntity<>(topicsService.createTopic(request), HttpStatus.CREATED);
    }
    @GetMapping
    public ResponseEntity<List<Topics>> getAllTopics(){
        return new ResponseEntity<>(topicsService.getAllTopics(), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTopicById(@RequestParam("id") Long id) {
        String response = topicsService.deleteTopicById(id);
        if(response.equals("deleted")) {
            return new ResponseEntity<>(response, HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }
}
