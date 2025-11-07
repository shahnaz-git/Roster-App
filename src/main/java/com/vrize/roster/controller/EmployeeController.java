package com.vrize.roster.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vrize.roster.entity.Employee;
import com.vrize.roster.repository.EmployeeRepo;

@RestController
@RequestMapping("/api/employees")
//@CrossOrigin(origins = "http://localhost:8080")
public class EmployeeController {
    @Autowired 
    private EmployeeRepo repo;
    
    @GetMapping 
    public List<Employee> getAll() { return repo.findAll(); }
    
    @PostMapping("/post")
    public Employee add(@RequestBody Employee e) { return repo.save(e); }
    
    @DeleteMapping
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}