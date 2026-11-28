package com.gamesudone.ranking;

import java.time.Instant;

public record RankingEntry(String id, String username, int score, Instant reachedAt) {
}
