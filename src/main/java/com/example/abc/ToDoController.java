package com.example.abc;

import com.example.abc.models.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/v1/todo")
public class ToDoController {
    @Autowired
    private ToDoService toDoService;

    //path variable
    @GetMapping("/{id}")
    ResponseEntity<Todo> getTodoById(@PathVariable long id) {
        try {
            Todo createdtodo =toDoService.getTodoById(id);
            return new ResponseEntity<>(createdtodo, HttpStatus.OK);
        }catch (RuntimeException exception){
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }

    }

    @GetMapping
    ResponseEntity<List<Todo>> getTodos(){
        return new ResponseEntity<List<Todo>>(toDoService.getTodos(),HttpStatus.OK);
    }

    @GetMapping("/page")
    ResponseEntity<Page<Todo>> getTodosPaged(@RequestParam int page,@RequestParam int size){
    return new ResponseEntity<>(toDoService.getAllTodosPages(page,size),HttpStatus.OK);
    }

    @PostMapping("/create")
    ResponseEntity<Todo> createUser(@RequestBody Todo todo) {
        Todo createdtodo =toDoService.createTodo(todo);
        return new ResponseEntity<>(createdtodo, HttpStatus.CREATED);
    }

    @PutMapping
    ResponseEntity<Todo> updateTodobyid(@RequestBody Todo todo) {
        return new ResponseEntity<>(toDoService.updateTodo(todo), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    void deleteTodobyid(@PathVariable long id) {
        toDoService.deleteTodoById(id);
}
}