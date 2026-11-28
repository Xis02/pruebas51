package com.gamesudone.ranking;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class RankingDataInitializer implements CommandLineRunner {
    private static final List<String> USERNAMES = List.of(
            "ShadowBlade99", "NeonViper", "PixelCrusher", "GhostFrag", "IronWolfX",
            "CyberNova", "StormBreaker", "ArcticFox_", "BlazeMaster", "VoidWalker",
            "QuantumRex", "ThunderByte", "CrimsonAce", "DarkPulse", "SilverArrow",
            "NightHawk42", "MysticRune", "OmegaFlare", "TurboKnight", "ZeroGravity",
            "PhantomEdge", "LunarStrike", "HexaBlitz", "RogueComet", "SteelWarden",
            "AshValkyrie", "CobaltShift", "InfernoKid", "GlitchMatrix", "PrismDelta",
            "WraithCore", "BoltSniper", "EmberFrost", "SonicDrift", "VenomPeak",
            "ChronoLoop", "ApexRaven", "FurySpawn", "OrbitClaw", "TitanShard",
            "PulseJinx", "CipherDawn", "RazorBloom", "NovaSpike", "MeteorGrind",
            "DuskProwler", "FluxCaster", "JadePhoenix", "VortexHowl", "ByteRogue",
            "EchoSentinel", "ZephyrBane", "ArcanaWolf", "ReaperGlow", "NebulaKin"
    );
    private static final Map<String, Double> PERIOD_MULTIPLIERS = Map.of(
            "all-time", 1.0,
            "monthly", 0.6,
            "weekly", 0.25
    );

    private final RankingRecordRepository repository;

    public RankingDataInitializer(RankingRecordRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        PERIOD_MULTIPLIERS.forEach((period, multiplier) -> {
            if (repository.countByPeriod(period) == 0) {
                repository.saveAll(createRecords(period, multiplier));
            }
        });
    }

    private List<RankingRecord> createRecords(String period, double multiplier) {
        Instant now = Instant.now();
        return java.util.stream.IntStream.range(0, USERNAMES.size())
                .mapToObj(index -> new RankingRecord(
                        "user-" + (index + 1),
                        USERNAMES.get(index),
                        period,
                        (int) Math.round(scoreFor(index) * multiplier),
                        now.minus(55L - index, ChronoUnit.DAYS)
                                .minus(index * 2L, ChronoUnit.HOURS)
                ))
                .toList();
    }

    private int scoreFor(int index) {
        if (index == 4) {
            return scoreFor(3);
        }
        if (index == 10) {
            return scoreFor(9);
        }
        return 12_000 - index * 180 + (index % 3) * 25;
    }
}
