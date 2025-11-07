package com.vrize.roster.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vrize.roster.entity.Employee;

public interface EmployeeRepo extends JpaRepository<Employee, Long> {
	
	

}
