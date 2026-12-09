import {
  Leaderboard,
  LeaderboardItem,
  LeaderboardZone,
} from "@/components/ui/leaderboard";

export const Demo = () => (
  <Leaderboard aria-label="Ruby league" className="w-full max-w-md">
    <LeaderboardItem rank={1} name="Ada Lovelace" xp={1240} />
    <LeaderboardItem rank={2} name="Grace Hopper" xp={1105} />
    <LeaderboardItem rank={3} name="Alan Turing" xp={980} />
    <LeaderboardZone tone="promotion">Top 3 move up</LeaderboardZone>
    <LeaderboardItem
      rank={4}
      name="You"
      xp={860}
      description="12 day streak"
      current
    />
    <LeaderboardItem rank={5} name="Mae Jemison" xp={720} />
    <LeaderboardZone tone="demotion">Bottom 2 move down</LeaderboardZone>
    <LeaderboardItem rank={6} name="Carl Sagan" xp={310} />
    <LeaderboardItem rank={7} name="Vera Rubin" xp={95} />
  </Leaderboard>
);
