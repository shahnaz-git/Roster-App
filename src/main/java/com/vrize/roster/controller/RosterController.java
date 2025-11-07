package com.vrize.roster.controller;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vrize.roster.entity.DailyRoster;
import com.vrize.roster.entity.Employee;
import com.vrize.roster.entity.ShiftAssignment;
import com.vrize.roster.repository.EmployeeRepo;

@RestController
@RequestMapping("/api/roster")
@CrossOrigin(origins = "http://localhost:3000")
public class RosterController {
    @Autowired
    private EmployeeRepo employeeRepo;

  
    @PostMapping("/employees")
    public Employee addEmployee(@RequestBody Map<String, String> req) {
        Employee emp = new Employee();
        emp.setName(req.get("name"));
        return employeeRepo.save(emp);
    }

    @DeleteMapping("delete/{id}")
    public void deleteEmployee(@PathVariable Long id) {
     employeeRepo.deleteById(id); 
    }
    
    // Employee CRUD
    @GetMapping("/allemployees")
    public List<Employee> getEmployees() { return employeeRepo.findAll(); }


    // Generate roster for n days
    @GetMapping("/generate")
    public List<DailyRoster> generateRoster(@RequestParam int days) {
    	   System.out.println("sas");
        List<Employee> emps = employeeRepo.findAll();
        List<DailyRoster> roster = new ArrayList<>();
        String[] shifts = {"Morning", "Evening", "Night"};
        int staffPerShift = 4; // 3 + backup

        for (int d = 0; d < days; d++) {
            LocalDate date = LocalDate.now().plusDays(d);
            DailyRoster daily = new DailyRoster();
            daily.setDate(date.toString());
            daily.setDay(date.getDayOfWeek().toString());
            List<ShiftAssignment> shiftAssignments = new ArrayList<>();

            for (int s = 0; s < shifts.length; s++) {
                ShiftAssignment shift = new ShiftAssignment();
                shift.setType(shifts[s]);
                List<Employee> staff = new ArrayList<>();
                for (int i = 0; i < staffPerShift; i++) {
                    int idx = (d * staffPerShift + s * staffPerShift + i) % Math.max(emps.size(), 1);
                    staff.add(emps.size() > 0 ? emps.get(idx) : null);
                }
                shift.setStaff(staff);
                shiftAssignments.add(shift);
            }
            daily.setShifts(shiftAssignments);
            roster.add(daily);
        }
        return roster;
    }
}