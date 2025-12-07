package net.othmanetanji.restaurantservice.repositories;

import net.othmanetanji.restaurantservice.entities.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
}
