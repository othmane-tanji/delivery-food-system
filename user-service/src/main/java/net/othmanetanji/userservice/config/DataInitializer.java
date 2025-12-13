package net.othmanetanji.userservice.config;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.userservice.entities.Role;
import net.othmanetanji.userservice.entities.User;
import net.othmanetanji.userservice.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create default admin user if it doesn't exist
        if (!userRepository.existsByEmail("admin@fooddelivery.com")) {
            User admin = new User();
            admin.setEmail("admin@fooddelivery.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setName("Admin User");
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Default admin user created:");
            System.out.println("   Email: admin@fooddelivery.com");
            System.out.println("   Password: admin123");
        }

        // Create default delivery person if it doesn't exist
        if (!userRepository.existsByEmail("delivery@fooddelivery.com")) {
            User deliveryPerson = new User();
            deliveryPerson.setEmail("delivery@fooddelivery.com");
            deliveryPerson.setPassword(passwordEncoder.encode("delivery123"));
            deliveryPerson.setName("Delivery Person");
            deliveryPerson.setRole(Role.DELIVERY_PERSON);
            userRepository.save(deliveryPerson);
            System.out.println("✅ Default delivery person created:");
            System.out.println("   Email: delivery@fooddelivery.com");
            System.out.println("   Password: delivery123");
        }
    }
}

