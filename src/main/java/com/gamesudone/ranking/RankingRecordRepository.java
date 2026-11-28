package com.gamesudone.ranking;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RankingRecordRepository extends JpaRepository<RankingRecord, Long> {
    List<RankingRecord> findByPeriodOrderByScoreDescReachedAtAsc(String period);

    long countByPeriod(String period);
}
