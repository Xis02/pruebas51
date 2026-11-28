package com.gamesudone.ranking;

public class InvalidRankingPeriodException extends RuntimeException {
    public InvalidRankingPeriodException(String period) {
        super("Unsupported ranking period: " + period);
    }
}
