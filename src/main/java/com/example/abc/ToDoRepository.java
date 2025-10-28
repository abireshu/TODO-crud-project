package com.example.abc;


import com.example.abc.models.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

//CRUD-CREATE,READ,UPDATE,DELETE
public interface ToDoRepository extends JpaRepository<Todo, Long> {


}
