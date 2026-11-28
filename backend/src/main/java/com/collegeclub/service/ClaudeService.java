package com.collegeclub.service;

import com.collegeclub.model.ChatResponse;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ClaudeService {

    @Value("${anthropic.api.key:}")
    private String apiKey;

    @Value("${anthropic.api.url:https://api.anthropic.com/v1/messages}")
    private String apiUrl;

    @Value("${anthropic.model:claude-3-5-sonnet-20241022}")
    private String model;

    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;

    public ClaudeService() {
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
        this.objectMapper = new ObjectMapper();
    }

    public ChatResponse askClaude(String userPrompt) {
        // If API key is not yet set, provide helpful intelligent response
        if (apiKey == null || apiKey.trim().isEmpty()) {
            return generateMockClubResponse(userPrompt);
        }

        try {
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", model);
            requestBody.put("max_tokens", 350);
            requestBody.put("system", "You are the AI Ambassador for EliteElectra Tech Club at university. Answer student questions enthusiastically about club tracks, hackathons, workshops, and how to participate.");
            requestBody.put("messages", List.of(
                    Map.of("role", "user", "content", userPrompt)
            ));

            String jsonPayload = objectMapper.writeValueAsString(requestBody);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(apiUrl))
                    .header("x-api-key", apiKey)
                    .header("anthropic-version", "2023-06-01")
                    .header("content-type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(jsonPayload))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() == 200) {
                JsonNode root = objectMapper.readTree(response.body());
                String reply = root.path("content").get(0).path("text").asText();
                return new ChatResponse(reply);
            } else {
                return new ChatResponse("Nexus AI: Claude API returned status " + response.statusCode() + ". Check your ANTHROPIC_API_KEY.");
            }
        } catch (Exception e) {
            return new ChatResponse("Nexus AI: Could not connect to Claude API (" + e.getMessage() + ").");
        }
    }

    private ChatResponse generateMockClubResponse(String prompt) {
        String query = prompt.toLowerCase();
        if (query.contains("event") || query.contains("hackathon") || query.contains("workshop")) {
            return new ChatResponse("Upcoming highlights include our Campus Hackathon 2026 on Dec 12 and the Full-Stack Masterclass on Dec 20! Both events offer certificates and prize pools.");
        } else if (query.contains("join") || query.contains("apply") || query.contains("member") || query.contains("freshman")) {
            return new ChatResponse("Any enrolled student can join! No previous coding experience is needed for our beginner tracks. Simply submit the application form on the website.");
        }
        return new ChatResponse("Welcome to EliteElectra Tech Club! We are a student-led organization fostering developer skills in AI, Web, Cloud, and Product Design.");
    }
}
