package com.gamesudone.ranking;

import java.time.Instant;
import java.util.List;

public record RankingResponse(List<RankingEntry> rankings, Instant resetDate) {
}
