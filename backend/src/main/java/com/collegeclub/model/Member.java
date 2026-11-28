package com.collegeclub.model;

public class Member {
    private String name;
    private String email;
    private String department;
    private String year;
    private String interest;

    public Member() {}

    public Member(String name, String email, String department, String year, String interest) {
        this.name = name;
        this.email = email;
        this.department = department;
        this.year = year;
        this.interest = interest;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }

    public String getInterest() { return interest; }
    public void setInterest(String interest) { this.interest = interest; }
}
