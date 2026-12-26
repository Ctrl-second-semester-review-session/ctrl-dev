package com.example;

import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    private final JdbcTemplate jdbcTemplate;

    public HealthController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/db")
    public Map<String, Object> checkDb() {
        Integer count = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM health_checks",
            Integer.class
        );
        return Map.of(
            "status", "ok",
            "healthCheckRows", count != null ? count : 0
        );
    }
}
