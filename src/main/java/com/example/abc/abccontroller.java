package com.example.abc;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class abccontroller {
    @GetMapping("/h")
    String sayhello(){
        return "hello";
    }
}
