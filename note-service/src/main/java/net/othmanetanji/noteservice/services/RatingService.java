package net.othmanetanji.noteservice.services;

import lombok.RequiredArgsConstructor;
import net.othmanetanji.noteservice.entities.Rating;
import net.othmanetanji.noteservice.repositories.RatingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RatingService {

    private final RatingRepository ratingRepo;

    public Rating addRating(Rating rating) {
        return ratingRepo.save(rating);
    }

    public List<Rating> getRestaurantRatings(Long restaurantId) {
        return ratingRepo.findByRestaurantId(restaurantId);
    }
}
