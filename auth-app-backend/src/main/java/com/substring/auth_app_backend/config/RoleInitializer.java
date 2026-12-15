package com.substring.auth_app_backend.config;

import com.substring.auth_app_backend.entities.Role;
import com.substring.auth_app_backend.repositories.RoleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class RoleInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {
        List<String> defaultRoles = List.of(AppConstants.ROLE_USER, AppConstants.ROLE_ADMIN);

        for (String roleName : defaultRoles) {
            roleRepository.findByName(roleName).ifPresentOrElse(
                    role -> log.info("Role '{}' already exists.", roleName),
                    () -> {
                        Role newRole = Role.builder().name(roleName).build();
                        roleRepository.save(newRole);
                        log.info("Created default role '{}'.", roleName);
                    }
            );
        }
    }
}
