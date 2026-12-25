import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-battle-mode-guide");

export default function FrLegendsBattleModeGuidePage() {
  return (
    <ArticlePage slug="fr-legends-battle-mode-guide">
      <ProseImage
        src="/assets/images/fr-legends-battle-mode-guide-lead-and-chase-tandem-run.svg"
        alt="Illustration of an FR Legends battle mode lead and chase tandem run with two drift cars"
        width={1200}
        height={675}
        priority
      />
      

      <h2>Rounds and progression</h2>
      <p>
        Rounds work in pairs. The leader sets the benchmark, then the chaser is
        judged on how closely they mirror the run. The two drivers then swap
        roles for the next round. After all rounds, the scores are added up and
        the higher total wins the battle. Win battles to progress through the
        career map and earn coin payouts that grow with every victory. Online
        battles use the same scoring but add a timer and a rank system, so your
        rating moves with each result. Some tracks are tougher than others, so
        check the <Link href="/fr-legends-tracks-list/">full FR Legends track list</Link>{" "}
        and practice the hairpins before you take them online.
      </p>

      <h2>Car setup for battle</h2>
      <p>
        Technique comes first, but setup removes roadblocks. Tweak these
        settings one step at a time.
      </p>
      <h3>Differential and tires</h3>
      <p>
        Start from a setup that lets the rear rotate without making the car
        difficult to catch. Make small differential, tire and alignment
        adjustments one at a time, then compare the same corner again. The
        best balance depends on the car, power level and driving inputs. See the{" "}
        <Link href="/fr-legends-best-drift-settings-tuning-guide/">
          best drift settings and tuning guide
        </Link>
        .
      </p>
      <h3>Suspension and engine</h3>
      <p>
        Softer rear springs and a softer rear stabilizer let the car squat and
        rotate smoothly between transitions, exactly what a battle run demands.
        A mid-range engine tune keeps power predictable on the exit, because a
        spike of torque mid-corner is the fastest way to lose a round. For the
        bigger picture, see{" "}
        <Link href="/how-to-build-the-perfect-drift-car/">
          how to build the perfect drift car
        </Link>
        .
      </p>

      <ProseImage
        src="/assets/images/fr-legends-battle-mode-guide-chase-proximity-and-mimicking.svg"
        alt="Illustration of FR Legends battle mode chase proximity and mimicking behind the lead car"
        width={1200}
        height={675}
      />

      <h2>How to win: lead and chase strategy</h2>
      <h3>When to be aggressive</h3>
      <p>
        In the lead car, prioritize a clear and repeatable line. Enter at a
        speed you can manage, initiate before the corner becomes difficult to
        recover from, and keep transitions smooth. A sudden line change or
        inconsistent throttle makes the run harder for both drivers to read.
        Build confidence on tracks you know before trying more aggressive
        entries.
      </p>
      <h3>When to stay clean</h3>
      <p>
        In the chase car, focus first on following the leader's path and
        keeping a controlled, consistent gap. Avoid making a late correction
        that causes contact or takes you away from the line. Smooth throttle
        and steering inputs help you stay close while retaining enough room
        to react when the lead car changes speed or angle.
      </p>


      <h2>Lead run vs chase run: what is actually judged</h2>
      <p>
        A battle is not one race to the finish. It is two judged tandem runs
        on the same course, and your job changes completely between them.
        Treating both runs the same way is the most common reason new players
        lose battles they should have won.
      </p>
      <table>
        <thead>
          <tr><th></th><th>Lead run</th><th>Chase run</th></tr>
        </thead>
        <tbody>
          <tr><td>Your job</td><td>Set a clean, readable benchmark</td><td>Mirror the leader as closely as possible</td></tr>
          <tr><td>Judged on</td><td>Line, angle, speed and clipping points, much like a solo run</td><td>Proximity to the lead car and mimicking its line and transitions</td></tr>
          <tr><td>Biggest mistake</td><td>A messy, unpredictable line the chaser cannot read</td><td>Hanging back safely, or making contact</td></tr>
          <tr><td>Winning habit</td><td>Repeatable entries and smooth transitions</td><td>Staying close with enough room to react</td></tr>
        </tbody>
      </table>
      <p>
        In the lead run, drive the course the way the judges want to see it:
        use the full width of the road, pass through the clipping points while
        drifting, and hold angle without straightening between corners. A
        slightly slower but clean lead run usually beats a wild one, because
        every correction, wall tap or off-track moment costs more than the
        extra speed earns.
      </p>
      <p>
        In the chase run, the scoring flips. Proximity rewards drifting close
        to the lead car for as long as possible, and mimicking rewards
        matching its line and the timing of its transitions. Hanging back
        feels safe, but it scores very little, because both bonuses fade when
        the gap grows. Your target is close and controlled, not close at any
        cost: contact with the lead car is penalised, and trying to overtake
        is not the job. Follow, copy, and stay on the leader&apos;s door
        without touching it.
      </p>

      <h2>A simple battle routine that works</h2>
      <p>
        Use the same routine every battle and your results stop depending on
        luck. It takes less than a minute and it removes most unforced errors.
      </p>
      <ol>
        <li><strong>Pick a course you already know.</strong> Battle is the wrong place to learn a track. Learn the corners in Practice or Solo first, then bring that knowledge into a battle. The <Link href="/fr-legends-tracks-list/">full FR Legends track list</Link> helps you choose courses that suit your car.</li>
        <li><strong>Check the car before the first run.</strong> Tires, repairs and a setup you have already tested matter more than a last-minute tuning change. If the car feels nervous, fix that first with the <Link href="/fr-legends-best-drift-settings-tuning-guide/">best drift settings and tuning guide</Link>.</li>
        <li><strong>Drive the lead run at about nine-tenths.</strong> Leave a small margin on entries so transitions stay smooth. One clean run puts pressure on your opponent for the rest of the battle.</li>
        <li><strong>In the chase run, watch the lead car&apos;s front wheels.</strong> They show where the car is going before the body follows, which gives you earlier warning of transitions and speed changes than watching the rear bumper.</li>
        <li><strong>Review one thing after the battle.</strong> Check the score breakdown, pick the weakest part — line, angle, speed or proximity — and practise only that next. Saving the run helps; see <Link href="/fr-legends-replays-save-watch-share/">how to save, watch and share replays</Link>.</li>
      </ol>

      <h2>Mistakes that lose battles</h2>
      <p>
        Most lost battles are not lost on speed. They are lost on a short list
        of repeatable mistakes, and every one of them is fixable.
      </p>
      <ul>
        <li><strong>Chasing from too far back.</strong> A safe gap protects you from contact but gives up the proximity score that decides chase runs. Close the gap gradually on corner entry instead of lunging mid-corner.</li>
        <li><strong>Copying the leader&apos;s mistakes.</strong> Mimicking means matching a good line and transition timing. If the leader runs wide or straightens, hold your own clean line rather than following them off it.</li>
        <li><strong>Changing setup between runs.</strong> One setup change at a time, tested on the same corner, tells you what helped. Random changes between the lead and chase runs just add a new unknown.</li>
        <li><strong>Entering too fast in the lead run.</strong> Extra entry speed that forces a correction costs line, angle and clipping points at once. Enter at a speed you can repeat.</li>
        <li><strong>Treating contact as proximity.</strong> Light contact can still be penalised. The best chase position is close enough to score, with a small buffer for the leader&apos;s next move.</li>
      </ul>

      <h2>Battle mode, multiplayer and practice</h2>
      <p>
        Battle mode against an AI driver is the training ground for tandem
        driving. The lead and chase format is the same one used when you play{" "}
        <Link href="/fr-legends-multiplayer-with-friends/">FR Legends multiplayer with friends</Link>,
        so the skills transfer directly: readable lead lines, close controlled
        chasing, and calm transitions.
      </p>
      <p>
        If chasing is your weak half, practise following before you practise
        scoring. Run the same course repeatedly, focus only on holding a
        consistent gap, and add angle and speed once the gap feels automatic.
        If you are still building basic car control, start with{" "}
        <Link href="/how-to-drift-in-fr-legends/">how to drift in FR Legends</Link>{" "}
        and the <Link href="/fr-legends-game-modes-explained/">game modes explained</Link>{" "}
        guide, then come back to battles.
      </p>
      <p>
        Winning battles is also one of the legitimate ways to build up Cash
        for your next car or upgrade, alongside solo runs and other modes. For
        the full picture, see{" "}
        <Link href="/how-to-earn-cash-and-gold-in-fr-legends/">how to earn Cash and Gold in FR Legends</Link>{" "}
        — no shortcuts needed, just cleaner tandem runs.
      </p>

      <h2>FAQ</h2>
      <h3>What is a good score per round?</h3>
      <p>
        There is no single target that applies to every track and game
        version. Compare your run with the in-game score breakdown and look
        for consistency in line, angle and proximity rather than chasing
        one fixed number.
      </p>
      <h3>Do cars need to be upgraded to battle?</h3>
      <p>
        Not to enter, but yes to win. A stock car cannot hold the speed and
        angle that upgraded cars manage, so bring a tuned car to competitive
        battles.
      </p>
      <h3>How long is a battle round?</h3>
      <p>
        Run duration can depend on the selected course and mode. Check the
        timer displayed in the game before each battle.
      </p>

      <h3>Why did I lose the chase run even though I never crashed?</h3>
      <p>
        Probably the gap. A clean chase from too far back earns little
        proximity or mimicking score, while a closer, controlled chase scores
        throughout the run. Aim to stay near the lead car through every
        corner, not just on the straights.
      </p>
      <h3>Should I try to overtake in a chase run?</h3>
      <p>
        No. The chase run is judged on proximity and mimicking, not position.
        Overtaking breaks the tandem format and risks contact, which is
        penalised. Stay behind, stay close, and copy the leader&apos;s line
        and transitions.
      </p>
      <h3>Is battle mode good practice for multiplayer?</h3>
      <p>
        Yes. Multiplayer tandem runs use the same lead and chase structure, so
        battle mode against AI is where you build the following distance,
        transition timing and lead-line discipline that real opponents will
        test.
      </p>

    </ArticlePage>
  );
}