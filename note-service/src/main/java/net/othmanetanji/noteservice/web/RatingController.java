package net.othmanetanji.noteservice.web;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.noteservice.entities.Rating;
import net.othmanetanji.noteservice.services.RatingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ratings")
@RequiredArgsConstructor
public class RatingController {

    private final RatingService ratingService;

    // ➤ Ajouter une note
    @PostMapping
    public Rating addRating(@RequestBody Rating rating) {
        return ratingService.addRating(rating);
    }

    // ➤ Récupérer les notes d’un restaurant
    @GetMapping("/restaurant/{id}")
    public List<Rating> getByRestaurant(@PathVariable Long id) {
        return ratingService.getRestaurantRatings(id);
    }
}
