package com.cms.config;

import com.cms.entity.*;
import com.cms.repository.RoleRepository;
import com.cms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds the three roles (ADMIN, FACULTY, STUDENT) and a default admin user
 * on first application startup so the system can be logged into immediately.
 * Default admin credentials: username=admin / password=Admin@123
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        for (RoleName roleName : RoleName.values()) {
            roleRepository.findByName(roleName).orElseGet(() ->
                    roleRepository.save(Role.builder().name(roleName).build()));
        }

        if (!userRepository.existsByUsername("admin")) {
            Role adminRole = roleRepository.findByName(RoleName.ADMIN).orElseThrow();
            User admin = User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("Admin@123"))
                    .email("admin@college.local")
                    .role(adminRole)
                    .enabled(true)
                    .build();
            userRepository.save(admin);
            System.out.println("Default admin created -> username: admin | password: Admin@123");
        }
    }
}
