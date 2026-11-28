package com.gamesudone.ranking;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
class RankingControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private RankingRecordRepository rankingRecordRepository;

    @Autowired
    private Environment environment;

    @Test
    void storesSeededRankingsInH2() {
        org.junit.jupiter.api.Assertions.assertTrue(
                environment.getProperty("spring.datasource.url").startsWith("jdbc:h2:")
        );
        org.junit.jupiter.api.Assertions.assertEquals(55, rankingRecordRepository.countByPeriod("all-time"));
        org.junit.jupiter.api.Assertions.assertEquals(55, rankingRecordRepository.countByPeriod("monthly"));
        org.junit.jupiter.api.Assertions.assertEquals(55, rankingRecordRepository.countByPeriod("weekly"));
    }

    @Test
    void returnsAllTimeRankingInFrontendResponseShape() throws Exception {
        mockMvc.perform(get("/api/ranking").param("period", "all-time"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.rankings", hasSize(55)))
                .andExpect(jsonPath("$.rankings[0].id").value("user-1"))
                .andExpect(jsonPath("$.rankings[0].reachedAt").isNotEmpty())
                .andExpect(jsonPath("$.resetDate").value(nullValue()));
    }

    @Test
    void returnsResetDateForWeeklyRanking() throws Exception {
        mockMvc.perform(get("/api/ranking").param("period", "weekly"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.resetDate").isNotEmpty());
    }

    @Test
    void rejectsUnsupportedPeriods() throws Exception {
        mockMvc.perform(get("/api/ranking").param("period", "daily"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Unsupported ranking period: daily"));
    }
}
