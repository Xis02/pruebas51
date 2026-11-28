package com.gamesudone.ranking;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.Instant;

@Entity
@Table(
        name = "ranking_records",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_ranking_period_player",
                columnNames = {"period", "player_id"}
        )
)
public class RankingRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false, length = 64)
    private String playerId;

    @Column(nullable = false, length = 64)
    private String username;

    @Column(nullable = false, length = 16)
    private String period;

    @Column(nullable = false)
    private int score;

    @Column(name = "reached_at", nullable = false)
    private Instant reachedAt;

    protected RankingRecord() {
    }

    public RankingRecord(String playerId, String username, String period, int score, Instant reachedAt) {
        this.playerId = playerId;
        this.username = username;
        this.period = period;
        this.score = score;
        this.reachedAt = reachedAt;
    }

    public String getPlayerId() {
        return playerId;
    }

    public String getUsername() {
        return username;
    }

    public String getPeriod() {
        return period;
    }

    public int getScore() {
        return score;
    }

    public Instant getReachedAt() {
        return reachedAt;
    }
}
