package com.gamesudone.ranking;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class RankingService {
    private static final List<String> PERIODS = List.of("all-time", "monthly", "weekly");
    private static final Map<String, Duration> RESET_DURATIONS = Map.of(
            "weekly", Duration.ofDays(3).plusHours(5),
            "monthly", Duration.ofDays(14).plusHours(8)
    );

    private final RankingRecordRepository repository;

    public RankingService(RankingRecordRepository repository) {
        this.repository = repository;
    }

    public RankingResponse getRanking(String period) {
        if (!PERIODS.contains(period)) {
            throw new InvalidRankingPeriodException(period);
        }

        List<RankingEntry> rankings = repository.findByPeriodOrderByScoreDescReachedAtAsc(period)
                .stream()
                .map(record -> new RankingEntry(
                        record.getPlayerId(),
                        record.getUsername(),
                        record.getScore(),
                        record.getReachedAt()
                ))
                .toList();

        return new RankingResponse(rankings, createResetDate(period));
    }

    private Instant createResetDate(String period) {
        Duration duration = RESET_DURATIONS.get(period);
        return duration == null ? null : Instant.now().plus(duration);
    }
}
