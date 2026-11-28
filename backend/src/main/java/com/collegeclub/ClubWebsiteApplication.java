package com.collegeclub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ClubWebsiteApplication {

    public static void main(String[] args) {
        SpringApplication.run(ClubWebsiteApplication.class, args);
        System.out.println("==================================================");
        System.out.println(" EliteElectra Club Java Backend is running on 8080 ");
        System.out.println(" Ready to serve events, members & Claude AI chat!  ");
        System.out.println("==================================================");
    }
}
