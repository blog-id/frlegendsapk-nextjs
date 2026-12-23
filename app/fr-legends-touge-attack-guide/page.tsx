import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-touge-attack-guide");

export default function FrLegendsTougeAttackGuidePage() {
  return (
    <ArticlePage slug="fr-legends-touge-attack-guide">
      <ProseImage
        src="/assets/images/fr-legends-touge-attack-guide-beat-the-time-targets.svg"
        alt="FR Legends Touge Attack guide diagram showing a grip-driving line through mountain-road hairpins toward time targets"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        Touge Attack is the FR Legends mode that quietly changes the rules.
        Instead of scoring angle, line and style in a drift, you drive a
        narrow mountain road against a series of time targets on the way
        to the finish. That means grip driving, braking points and clean
        exits matter more than a big slide. This FR Legends Touge Attack
        guide explains how the targets work, why drift habits cost you
        seconds, and how to beat the clock run by run.
      </p>

      <h2>What Touge Attack actually asks you to do</h2>
      <p>
        Touge Attack is a time and speed challenge on a mountain course.
        Your job is to reach the finish while meeting the time targets
        the mode sets along the way. There is no drift score to build and
        no rival car to mirror, so every second you gain or lose comes
        from your own line, braking and throttle control.
      </p>
      <p>
        The word touge refers to a mountain pass, and the roads reflect
        that: tight hairpins, blind crests, linked direction changes and
        very little room to recover from a mistake. A corner you would
        happily throw sideways in Solo Run becomes a braking problem
        here, because sliding scrubs speed and pushes you wide toward
        the edge of a narrow road.
      </p>
      <div className="table-wrap">
        <table>
          <caption>How FR Legends Touge Attack differs from the drift modes</caption>
          <thead>
            <tr>
              <th scope="col">Mode</th>
              <th scope="col">What is judged</th>
              <th scope="col">What wins</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Touge Attack</td>
              <td>Your time against the targets</td>
              <td>Grip, braking points and fast clean exits</td>
            </tr>
            <tr>
              <td>Solo Run</td>
              <td>Drift score for angle, line and speed</td>
              <td>Committed slides through clipping zones</td>
            </tr>
            <tr>
              <td>Battle</td>
              <td>Lead and chase tandem runs</td>
              <td>Matching the other car without contact</td>
            </tr>
            <tr>
              <td>Gymkhana</td>
              <td>Timed points around marked targets</td>
              <td>Low-speed precision and linked combos</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If you want the full picture first, our{" "}
        <Link href="/fr-legends-game-modes-explained/">
          guide to all FR Legends game modes
        </Link>{" "}
        puts Touge Attack beside Solo Run, Battle and Gymkhana. The key
        mindset shift is simple: in Touge Attack, the fastest-looking
        run is usually the calmest one. Smooth inputs, early braking and
        a straightened wheel on exit beat drama every time.
      </p>

      <h2>Why you keep missing the time targets</h2>
      <p>
        Most missed targets come from a handful of repeatable mistakes,
        not from a slow car. Naming your biggest time loss is faster than
        upgrading parts at random. Watch where the run actually bleeds
        seconds, then fix that one thing on the next attempt.
      </p>
      <h3>You are drifting corners that want grip</h3>
      <p>
        A slide feels fast, but on a timed mountain road it usually is
        not. Drifting scrubs speed, delays your return to full throttle
        and uses road width you may not have on the exit. Save the
        handbrake for the tightest hairpins where rotation genuinely
        helps, and grip-drive everything else.
      </p>
      <h3>You brake too late, then recover too long</h3>
      <p>
        Late braking gains a fraction of a second and then costs several
        if the car runs wide, hits the edge or needs a big correction.
        On a narrow touge road there is no runoff to save you, so one
        greedy entry can ruin the next three corners as well. Brake
        earlier than feels heroic and spend the saved stability on a
        faster exit.
      </p>
      <h3>You get back on the throttle too late</h3>
      <p>
        Time is made on corner exit, because the speed you carry out of
        a hairpin is the speed you start the next straight with. If you
        are still steering hard while accelerating, the rear tyres are
        sharing grip between turning and driving, so the car feels
        nervous and you lift again. Straighten the wheel sooner and the
        throttle can go down earlier and stay down.
      </p>
      <h3>You do not know what is over the crest</h3>
      <p>
        Mountain roads hide their corners. If every crest is a surprise,
        you brake for corners that are not there and arrive too fast at
        the ones that are. Learning the sequence of the road turns
        guesses into braking points, and that alone is often worth more
        than any setup change.
      </p>

      <h2>Learn the road before you attack the clock</h2>
      <p>
        Your first runs on a touge course should be slow and deliberate.
        Drive the road, note the order of hairpins and direction changes,
        and pick a braking reference for each corner you can actually
        see. A target you miss while learning the road is information,
        not failure.
      </p>
      <ol>
        <li>Run the course slowly and memorise the corner sequence.</li>
        <li>Mark the tightest hairpins: these decide your braking points.</li>
        <li>Note where the road crests or tightens unexpectedly.</li>
        <li>Choose one section to practise until it feels automatic.</li>
        <li>Only then run the full course against the targets.</li>
      </ol>
      <p>
        This section-by-section habit is the same one we recommend for
        any new course in our{" "}
        <Link href="/fr-legends-tracks-list/">
          FR Legends tracks guide
        </Link>
        . It works even better on a mountain road, because one memorised
        section removes the hesitation that makes you brake twice for
        the same corner. Hesitation is pure lost time: the clock never
        hesitates with you.
      </p>

      <h2>The grip-driving line: brake, turn, accelerate</h2>
      <p>
        Every fast Touge Attack corner follows the same rhythm. Brake in
        a straight line while the car is stable, turn in once with a
        single steering input, then unwind the wheel and accelerate as
        the road opens. Doing two of those at full strength at the same
        time is what makes a rear-wheel-drive car step out and waste
        your run.
      </p>
      <ul>
        <li>
          <strong>Brake early and straight:</strong> finish most of your
          braking before you turn, so the tyres can spend their grip on
          cornering.
        </li>
        <li>
          <strong>Turn in once:</strong> one committed steering input
          beats three nervous corrections that unsettle the car.
        </li>
        <li>
          <strong>Use the whole road:</strong> enter wide, clip the
          inside of the corner, and let the car run out to the edge on
          exit where it is safe.
        </li>
        <li>
          <strong>Accelerate as you unwind:</strong> throttle and
          steering should trade places, not fight each other.
        </li>
        <li>
          <strong>Look ahead:</strong> aim your eyes at the exit and the
          next corner, not at the guardrail you are afraid of.
        </li>
      </ul>
      <p>
        Hairpins are the one place a small slide can help, because
        rotating the car early points it at the exit sooner. Keep it
        small and deliberate: a short handbrake pull to start the
        rotation, then straight back to grip and throttle. If the slide
        needs rescuing, it was too big, and the clock will show it.
      </p>
      <ProseImage
        src="/assets/images/fr-legends-touge-attack-guide-brake-turn-accelerate-line.svg"
        alt="FR Legends Touge Attack guide chart showing brake, turn and accelerate phases through a mountain hairpin"
        width={1200}
        height={675}
      />

      <h2>Linked corners: sacrifice one to win the next</h2>
      <p>
        Mountain roads rarely give you one corner at a time. A left
        hairpin often feeds straight into a right, and the fastest line
        through the first corner can leave you on the wrong side of the
        road for the second. When corners link together, the pair is
        the real corner, and it should be driven as one decision.
      </p>
      <p>
        The practical rule is to protect the exit of the last corner in
        the sequence, because that exit speed carries onto the following
        straight. Enter the first corner a little slower or on a tighter
        line if it puts you in position for a clean, early throttle out
        of the second. It feels slower for one second and is faster for
        the next five.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends Touge Attack time losses and the fix to try first</caption>
          <thead>
            <tr>
              <th scope="col">What happens</th>
              <th scope="col">Likely cause</th>
              <th scope="col">Try this first</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Car slides wide on exit</td>
              <td>Throttle applied while still steering hard</td>
              <td>Unwind the wheel sooner, then accelerate</td>
            </tr>
            <tr>
              <td>You brake twice for one corner</td>
              <td>No fixed braking reference</td>
              <td>Pick a visible marker and brake there every run</td>
            </tr>
            <tr>
              <td>Hairpin takes forever</td>
              <td>Entry too fast, rotation too late</td>
              <td>Brake earlier and rotate the car sooner</td>
            </tr>
            <tr>
              <td>Second corner of a pair goes wrong</td>
              <td>First corner exit left you out of position</td>
              <td>Sacrifice the first entry to protect the second exit</td>
            </tr>
            <tr>
              <td>Targets missed late in the run</td>
              <td>Small losses adding up, or tyres and focus fading</td>
              <td>Review the whole run, not just the final section</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Car choice and setup for Touge Attack</h2>
      <p>
        Touge Attack favours a balanced, predictable car over the most
        powerful one in your garage. You need brakes you trust, steering
        that responds without twitching, and enough power to climb out
        of hairpins without spinning the rear tyres. A car that feels
        calm at the limit will beat a faster car you are afraid of.
      </p>
      <ul>
        <li>Choose control and braking confidence over peak power.</li>
        <li>Prefer a setup that grips on exit instead of sliding for style.</li>
        <li>Change one setting at a time and re-test the same section.</li>
        <li>Keep the same car while learning a road, so only your driving changes.</li>
      </ul>
      <p>
        Our{" "}
        <Link href="/fr-legends-best-drift-settings-tuning-guide/">
          drift settings and tuning guide
        </Link>{" "}
        explains what power, grip, balance and suspension changes
        actually do, and the trade-offs are sharper here: a setup built
        to hold long drift angles can feel loose and wasteful when the
        clock wants grip. If you are considering more power, read our{" "}
        <Link href="/fr-legends-engine-swaps-explained/">
          engine swaps guide
        </Link>{" "}
        first, because extra power only helps if you can put it down
        cleanly out of slow corners.
      </p>

      <h2>Controls and frame rate: protect your braking points</h2>
      <p>
        Touge Attack is a braking-point mode, so anything that makes
        your inputs inconsistent costs real seconds. Steering that is
        too sensitive turns one turn-in into three corrections, and
        pedals you have to hunt for make braking a guess. Set your
        controls up for repeatability before you blame the car.
      </p>
      <p>
        Our guide to{" "}
        <Link href="/fr-legends-touch-control-settings/">
          the best touch control settings for FR Legends
        </Link>{" "}
        covers steering layout, sensitivity and pedal sizing. A stable
        frame rate matters just as much, because a stutter at a braking
        marker moves your braking point without asking, so see our{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          guide to improving FPS and reducing lag
        </Link>{" "}
        if the picture hitches on fast sections.
      </p>

      <h2>A practice routine that beats the targets</h2>
      <p>
        Random full runs improve Touge Attack times slowly, because the
        same three corners eat the same seconds every attempt. A short
        structured routine targets those corners directly. Keep it to
        one road and one car until the routine feels easy.
      </p>
      <ol>
        <li>Slow sighting run: drive the road and say the corner order out loud.</li>
        <li>Braking drill: pick three corners and hit the same braking marker every time.</li>
        <li>Exit drill: focus only on unwinding the wheel and accelerating earlier.</li>
        <li>Section runs: link half the road cleanly, then reset and repeat.</li>
        <li>Full timed runs: now chase the targets, and note where time went missing.</li>
      </ol>
      <p>
        Compare your runs honestly. If you gain time in one section and
        lose it in the next, your problem is consistency, not speed, and
        more section practice will fix it faster than a new car. The
        drivers who beat hard targets are rarely the bravest; they are
        the ones whose worst corner is still tidy.
      </p>

      <h2>Common Touge Attack mistakes to avoid</h2>
      <h3>Treating it like Solo Run</h3>
      <p>
        Big angle is scored in Solo Run and punished here. Every slide
        that is not rotating you around a hairpin is scrubbing speed
        you need for the next target. Drive the mountain like a time
        trial, because that is what the mode is.
      </p>
      <h3>Chasing the target instead of the road</h3>
      <p>
        Watching the clock mid-corner makes you brake late and steer
        twice. The targets are a report card, not a steering input:
        drive the corner in front of you properly and let the times
        look after themselves. Check your progress on the straights,
        where looking away costs nothing.
      </p>
      <h3>Restarting after one bad corner</h3>
      <p>
        A ruined corner is information, and the rest of the road is
        still practice you need. Finish runs, note where the time went,
        and drill that section next. Restarting instantly teaches you
        the first hairpin very well and the rest of the mountain not
        at all.
      </p>
      <h3>Upgrading power before braking and grip</h3>
      <p>
        More power makes a nervous car faster in a straight line and
        harder everywhere else. If you cannot repeat your braking
        points or accelerate without sliding, power is not your
        bottleneck. Fix control first, then add speed you can actually
        use.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>What is Touge Attack mode in FR Legends?</h3>
      <p>
        Touge Attack is a time and speed challenge on a mountain road.
        You drive to the finish against a series of time targets, with
        grip driving, braking points and clean exits deciding your
        result. Unlike Solo Run or Battle, there is no drift score.
      </p>
      <h3>Should I drift or grip-drive in Touge Attack?</h3>
      <p>
        Grip-drive almost everywhere, because sliding scrubs speed and
        delays your return to full throttle. A small, deliberate slide
        can help rotate the car around the tightest hairpins. If a
        slide needs rescuing, it cost you time.
      </p>
      <h3>Why do I keep missing the time targets?</h3>
      <p>
        Usually small losses adding up: drifting corners that want
        grip, braking too late and recovering, getting on the throttle
        too late, or not knowing the road over crests. Find your
        biggest loss and fix that first, because each has a different
        solution.
      </p>
      <h3>What car is best for Touge Attack?</h3>
      <p>
        A balanced, predictable car with brakes you trust and enough
        power to exit hairpins cleanly. Peak power matters less than
        control on a narrow mountain road. Test any setup change on
        the same section before judging it.
      </p>
      <h3>How do I get faster on a touge road?</h3>
      <p>
        Learn the corner sequence slowly, fix a braking marker for
        each corner, and practise unwinding the wheel so you can
        accelerate earlier. Drill your worst section instead of only
        running the full road. Consistency beats bravery against the
        clock.
      </p>

      <p className="source-note">
        References:{" "}
        <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">
          FR Legends on Google Play
        </a>
        ,{" "}
        <a href="https://apps.apple.com/pk/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer">
          FR Legends on the App Store
        </a>{" "}
        and our guides on{" "}
        <Link href="/fr-legends-game-modes-explained/">all game modes</Link>
        ,{" "}
        <Link href="/fr-legends-gymkhana-guide/">the Gymkhana guide</Link>{" "}
        and{" "}
        <Link href="/fr-legends-tracks-list/">learning each track</Link>
        . Time targets and course details can vary by game version, so
        check the targets on your own screen. The illustrations on this
        page are original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
