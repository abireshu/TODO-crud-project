package com.example.abc;

import com.example.abc.models.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ToDoService {
    //autowiring
    @Autowired
    private ToDoRepository todorepository;

    public Todo createTodo(Todo todo){
        return todorepository.save(todo);
    }

    public Todo getTodoById(Long id){
        return todorepository.findById(id).orElseThrow(() ->new RuntimeException("Todo not found"));
    }

    public Page<Todo> getAllTodosPages(int page, int size){
        Pageable pageable = PageRequest.of(page,size);
        return todorepository.findAll(pageable);
    }

    public List<Todo> getTodos(){
        return  todorepository.findAll();
    }

    public Todo updateTodo(Todo todo){
        return todorepository.save(todo);
    }

    public void deleteTodo(Todo todo){
        todorepository.delete(todo);
    }

    public void deleteTodoById(Long id){
        todorepository.delete(getTodoById(id));
    }
}
