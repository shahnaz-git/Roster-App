package com.vrize.roster.entity;

import java.util.List;

public class ShiftAssignment {
  private String type;
  private List<Employee> staff;

  // Getters and setters
  public String getType() { return type; }
  public void setType(String type) { this.type = type; }
  public List<Employee> getStaff() { return staff; }
  public void setStaff(List<Employee> staff) { this.staff = staff; }
}

