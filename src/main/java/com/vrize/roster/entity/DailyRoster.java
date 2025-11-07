package com.vrize.roster.entity;

import java.util.List;

public class DailyRoster {
    private String date;
    private String day;
    private List<ShiftAssignment> shifts;

    // Getters and setters
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getDay() { return day; }
    public void setDay(String day) { this.day = day; }
    public List<ShiftAssignment> getShifts() { return shifts; }
    public void setShifts(List<ShiftAssignment> shifts) { this.shifts = shifts; }
}

