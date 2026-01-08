package com.example.ReactxSpringBoot.ReactXSPringBoot.service;

import com.example.ReactxSpringBoot.ReactXSPringBoot.entity.Topics;
import com.example.ReactxSpringBoot.ReactXSPringBoot.repository.TopicRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import org.springframework.stereotype.Service;

import java.util.List;

@Service@Getter@Setter
@AllArgsConstructor
public class TopicsService {
    private TopicRepository topicRepository;

    public Topics getTopicById(Long id){
        return topicRepository.findById(id).orElse(null);
    }

    public Topics createTopic(Topics topic){
        return topicRepository.save(topic);
    }
    public List<Topics> getAllTopics(){
        return topicRepository.findAll();
    }
    public String deleteTopicById(Long id){
        Topics topics = topicRepository.findById(id).orElse(null);
        if (topics != null) {
            topicRepository.delete(topics);
            return "deleted";
        }
        return "not found";
    }
}
