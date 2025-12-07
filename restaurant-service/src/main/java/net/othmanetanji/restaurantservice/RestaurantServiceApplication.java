package net.othmanetanji.restaurantservice;

import net.othmanetanji.restaurantservice.entities.MenuItem;
import net.othmanetanji.restaurantservice.entities.Restaurant;
import net.othmanetanji.restaurantservice.repositories.MenuItemRepository;
import net.othmanetanji.restaurantservice.repositories.RestaurantRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class RestaurantServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(RestaurantServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner start(RestaurantRepository restRepo, MenuItemRepository menuRepo) {
        return args -> {
            Restaurant r1 = restRepo.save(new Restaurant(null, "Pasta House", "Rabat"));
            Restaurant r2 = restRepo.save(new Restaurant(null, "Burger World", "Casablanca"));

            menuRepo.save(new MenuItem(null, r1.getId(), "Spaghetti", 60, true));
            menuRepo.save(new MenuItem(null, r1.getId(), "Lasagne", 75, true));

            menuRepo.save(new MenuItem(null, r2.getId(), "Big Burger", 55, true));
            menuRepo.save(new MenuItem(null, r2.getId(), "Fries", 15, true));

            System.out.println("✔ Données initiales chargées avec succès !");
        };
    }
}
