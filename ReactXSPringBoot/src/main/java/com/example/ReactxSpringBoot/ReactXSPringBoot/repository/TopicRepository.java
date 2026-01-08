package com.example.ReactxSpringBoot.ReactXSPringBoot.repository;

import com.example.ReactxSpringBoot.ReactXSPringBoot.entity.Topics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TopicRepository extends JpaRepository<Topics, Long> {
}
