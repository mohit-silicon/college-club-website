package com.collegeclub.controller;

import com.collegeclub.model.ChatRequest;
import com.collegeclub.model.ChatResponse;
import com.collegeclub.model.Event;
import com.collegeclub.model.Member;
import com.collegeclub.service.ClaudeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allows access from Vercel domain & localhost
public class ClubController {

    private final ClaudeService claudeService;
    private final List<Event> events = new ArrayList<>();
    private final List<Member> members = new ArrayList<>();

    @Autowired
    public ClubController(ClaudeService claudeService) {
        this.claudeService = claudeService;
        initDefaultEvents();
    }

    private void initDefaultEvents() {
        events.add(new Event(1L, "Campus Hackathon 2026: Build With AI", "Dec 12-14, 2026", "Main Tech Auditorium", "Hackathon", "36-hour sprint where students build real-world AI applications with industry mentors.", "Flagship"));
        events.add(new Event(2L, "Modern Full-Stack Masterclass (Next.js & Java)", "Dec 20, 2026", "Lab Hall B & Online", "Workshop", "Learn how to build and deploy modern apps combining Java Spring microservices with Next.js & Vercel.", "Hands-on"));
        events.add(new Event(3L, "Open Source & Git Jumpstart", "Jan 08, 2027", "Room 402, Engineering Block", "Beginner Friendly", "Get started contributing to real open-source projects, mastering Git workflows, and creating your GitHub portfolio.", "Free Entry"));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "service", "EliteElectra Club Java Backend",
                "framework", "Spring Boot 3"
        ));
    }

    @GetMapping("/events")
    public ResponseEntity<List<Event>> getEvents() {
        return ResponseEntity.ok(events);
    }

    @PostMapping("/join")
    public ResponseEntity<Map<String, Object>> registerMember(@RequestBody Member member) {
        members.add(member);
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Welcome to EliteElectra Club, " + member.getName() + "!",
                "totalMembers", members.size()
        ));
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chatWithClaude(@RequestBody ChatRequest request) {
        if (request == null || request.getPrompt() == null || request.getPrompt().trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new ChatResponse("Prompt cannot be empty."));
        }
        ChatResponse response = claudeService.askClaude(request.getPrompt());
        return ResponseEntity.ok(response);
    }
}
