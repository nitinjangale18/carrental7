package com.carrental.demo.config;


import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    private final String SECRET = "my_secret_key_1234567890_for_demo_purpose"; // 🔐 For dev only
    private final long EXPIRATION = 1000 * 60 * 60 * 5; // 5 hours

    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    // ✅ Generate Token
    public String generateToken(String email, String role) {
        System.out.println("🔑 [JwtUtil] Generating token for: " + email + " | Role: " + role);
        return Jwts.builder()
                .setSubject(email)
                .claim("role", role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    // ✅ Validate Token
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
            System.out.println("✅ [JwtUtil] Token validated successfully.");
            return true;
        } catch (JwtException e) {
            System.out.println("❌ [JwtUtil] Invalid token: " + e.getMessage());
            return false;
        }
    }

    // ✅ Extract Email
    public String extractEmail(String token) {
        try {
            Claims claims = Jwts.parserBuilder().setSigningKey(key).build()
                    .parseClaimsJws(token)
                    .getBody();
            String email = claims.getSubject();
            System.out.println("📩 [JwtUtil] Extracted email: " + email);
            return email;
        } catch (Exception e) {
            System.out.println("❌ [JwtUtil] Failed to extract email: " + e.getMessage());
            return null;
        }
    }
    
    
 // ✅ Extract Role
    public String extractRole(String token) {
        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            String role = claims.get("role", String.class);
            System.out.println("🧩 [JwtUtil] Extracted role: " + role);
            return role;
        } catch (Exception e) {
            System.out.println("❌ [JwtUtil] Failed to extract role: " + e.getMessage());
            return null;
        }
    }

}
