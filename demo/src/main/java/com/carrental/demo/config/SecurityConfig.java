package com.carrental.demo.config;

import com.carrental.demo.filter.JwtAuthFilter; // 🟢 NEW import
import org.springframework.beans.factory.annotation.Autowired; // 🟢 NEW import
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter; // 🟢 NEW import
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class SecurityConfig {

    // 🟢 NEW — inject JWT filter
    @Autowired
    private JwtAuthFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        System.out.println("🛡️ [SecurityConfig] Setting up security configuration..."); // 🟢 DEBUG log added

        http.csrf().disable() // ✅ disable CSRF
            .cors()
            .and()
            .authorizeHttpRequests()
            // ✅ login/register open (same as before)
            .requestMatchers("/api/auth/**").permitAll()
            .requestMatchers("/uploadss/**").permitAll()  // <-- allow public access


            // 🟢 CHANGED: previously `.anyRequest().permitAll()` 
            // now we enforce authentication for other routes
            .anyRequest().authenticated()

            // 🟢 NEW: attach our custom JWT filter
            .and()
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        // 🔴 REMOVED: .httpBasic().disable() 
        // (not needed since JWT handles authentication now)

        return http.build();
    }

    // ✅ Global CORS configuration (unchanged)
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                System.out.println("🌐 [SecurityConfig] CORS mapping applied"); // 🟢 DEBUG log added
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:5173") // React app URL
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }
}
