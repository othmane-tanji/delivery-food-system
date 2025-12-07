package net.othmanetanji.restaurantservice.web;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.restaurantservice.entities.MenuItem;
import net.othmanetanji.restaurantservice.entities.Restaurant;
import net.othmanetanji.restaurantservice.repositories.MenuItemRepository;
import net.othmanetanji.restaurantservice.repositories.RestaurantRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/restaurants")
public class RestaurantController {

    private final RestaurantRepository restaurantRepo;
    private final MenuItemRepository menuItemRepo;

    @GetMapping
    public List<Restaurant> getAllRestaurants() {
        return restaurantRepo.findAll();
    }

    @PostMapping
    public Restaurant saveRestaurant(@RequestBody Restaurant restaurant) {
        return restaurantRepo.save(restaurant);
    }

    @GetMapping("/{id}")
    public Restaurant getRestaurant(@PathVariable Long id) {
        return restaurantRepo.findById(id).orElse(null);
    }

    @GetMapping("/{id}/menu")
    public List<MenuItem> getMenu(@PathVariable Long id) {
        return menuItemRepo.findByRestaurantId(id);
    }

    @PostMapping("/{id}/menu")
    public MenuItem addMenuItem(@PathVariable Long id, @RequestBody MenuItem item) {
        item.setRestaurantId(id);
        return menuItemRepo.save(item);
    }
}
