import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-gymkhana-guide");

export default function FrLegendsGymkhanaGuidePage() {
  return (
    <ArticlePage slug="fr-legends-gymkhana-guide">
      <ProseImage
        src="/assets/images/fr-legends-gymkhana-guide-donut-and-circle-targets.svg"
        alt="FR Legends Gymkhana guide diagram showing a drift car route through circle targets and a donut around a marker"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        Gymkhana is FR Legends at its most precise. Instead of chasing a
        long, fast drift around a circuit, you work a compact closed
        course against the clock, passing through marked circles and
        holding donuts around targets to build points. It looks simple
        until your combo dies because you drifted a little too wide, or
        entered a donut too slowly and the car straightened into grip.
        This FR Legends Gymkhana guide explains how the challenges work,
        why scores collapse, and how to complete them cleanly before you
        chase bigger numbers.
      </p>

      <h2>What Gymkhana mode actually asks you to do</h2>
      <p>
        Gymkhana is a timed points challenge on a closed course. Your job
        is to score as much as you can before the time runs out, using the
        marked areas and targets the course gives you. There is no rival
        car to follow and no long racing line to memorise, so the whole
        run is about placing your own car exactly where the challenge
        wants it.
      </p>
      <p>
        Two kinds of task do most of the work. Passing through the
        semi-transparent circles is the straightforward part: drive the
        marked area while drifting and keep moving to the next target.
        Donuts are the hard part: you must hold a tight, continuous drift
        around a marker without wandering out of the zone, and even a
        small deviation can release your combo.
      </p>
      <div className="table-wrap">
        <table>
          <caption>The two main FR Legends Gymkhana tasks and what breaks them</caption>
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">What to do</th>
              <th scope="col">What usually goes wrong</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Circle pass</td>
              <td>Drift through the marked circle on your way to the next target</td>
              <td>Arriving straight, too fast, or on a line that misses the zone</td>
            </tr>
            <tr>
              <td>Donut</td>
              <td>Hold a tight continuous drift around the marker</td>
              <td>Drifting wide, entering too slowly, or straightening mid-circle</td>
            </tr>
            <tr>
              <td>Combo</td>
              <td>Link tasks together without breaking the drift sequence</td>
              <td>Leaving the marked area or dropping back into grip driving</td>
            </tr>
            <tr>
              <td>Timer</td>
              <td>Keep scoring until the time runs out</td>
              <td>Spending half the run recovering from one spin or missed target</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If you want the mode in context first, our{" "}
        <Link href="/fr-legends-game-modes-explained/">
          guide to all FR Legends game modes
        </Link>{" "}
        compares Gymkhana with Solo Run, Battle and Touge Attack. Gymkhana
        rewards low-speed precision and transitions more than outright
        speed, which is why fast circuit habits can hurt you here.
      </p>

      <h2>Why your Gymkhana score keeps collapsing</h2>
      <p>
        Most failed runs fail in one of three ways, and each one has a
        different fix. Naming your failure honestly is faster than
        changing your car setup at random. Watch what actually ends your
        combo, then fix that one thing on the next run.
      </p>
      <h3>You drift out of the marked zone</h3>
      <p>
        The donut zone is unforgiving about width. A slide that would be
        fine on a circuit corner is too wide here, and drifting even a
        little outside the intended area can release the combo. The fix
        is a tighter radius and earlier corrections, not more throttle:
        if the car keeps washing wide, you are carrying too much speed or
        too much angle for the size of the circle.
      </p>
      <h3>You enter too slowly and grip up</h3>
      <p>
        The opposite mistake is just as common. Enter a donut too slowly
        and the drift cannot sustain itself, so the car soon straightens
        into normal grip driving and the sequence ends. You need enough
        momentum for the rear to stay loose all the way around, which
        means committing to the entry instead of creeping in and hoping.
      </p>
      <h3>You straighten between targets</h3>
      <p>
        Gymkhana scoring is built on keeping the sequence alive. If you
        finish one target, drive straight to the next, and start drifting
        again, you have broken the chain that makes the score grow. Plan
        the exit of each task so it points you at the next target already
        sideways, or close enough that one short transition keeps the
        drift going.
      </p>

      <h2>Learn the course before you attack the clock</h2>
      <p>
        Your first runs on a Gymkhana course should be slow and boring on
        purpose. Drive the layout, note where the circles and donut
        markers sit, and work out the order that connects them with the
        fewest awkward direction changes. A route you understand beats a
        faster route you are guessing at, because hesitation costs both
        time and combo.
      </p>
      <ol>
        <li>Run the course slowly and memorise where every target sits.</li>
        <li>Decide your order: which circle feeds into which donut.</li>
        <li>Note the exits, not just the entries, for every target.</li>
        <li>Pick one donut to practise until you can hold it three times in a row.</li>
        <li>Only then run the full course against the clock.</li>
      </ol>
      <p>
        This is the same learning habit that works on a new circuit, just
        compressed into a smaller space. Our{" "}
        <Link href="/how-to-drift-in-fr-legends/">
          beginner guide to drifting in FR Legends
        </Link>{" "}
        covers initiation, countersteer and throttle balance, and every
        one of those basics is tested harder at Gymkhana speeds, where
        there is less momentum to hide a sloppy input.
      </p>

      <h2>How to hold a clean donut</h2>
      <p>
        A good donut is a small, steady circle, not a dramatic slide. Turn
        in with enough speed to break the rear loose, catch the angle
        early with countersteer, then balance the car on the throttle so
        the radius stays constant. Small, early corrections keep the
        circle tight; big, late corrections swing the car wide or kill
        the drift entirely.
      </p>
      <ul>
        <li>
          <strong>Entry speed:</strong> enough to sustain the slide, not so
          much that the circle grows. If you grip up, add a little; if you
          wash wide, take a little away.
        </li>
        <li>
          <strong>Steering:</strong> set the angle, then make small
          adjustments. Sawing at the steering changes the radius every
          time you move it.
        </li>
        <li>
          <strong>Throttle:</strong> steady pressure holds the drift.
          Lifting off abruptly straightens the car, and pinning it flat
          pushes the circle wider and wider.
        </li>
        <li>
          <strong>Handbrake:</strong> useful to start the rotation or
          tighten a pivot, but holding it too long stops the car instead
          of turning it.
        </li>
        <li>
          <strong>Eyes:</strong> look at the marker and the space you want
          the car to occupy, not at the nose of the car.
        </li>
      </ul>
      <p>
        Practise donuts in both directions. Most players have a strong
        side, and a course that asks for a donut the other way will expose
        it immediately. Ten minutes of deliberate weak-side practice
        usually improves a Gymkhana score more than any setup change,
        because the combo stops dying at the same marker every run.
      </p>
      <ProseImage
        src="/assets/images/fr-legends-gymkhana-guide-keep-the-combo-alive.svg"
        alt="FR Legends Gymkhana guide chart showing how drifting wide, entering too slowly or straightening breaks the combo"
        width={1200}
        height={675}
      />

      <h2>Linking circles and donuts into one combo</h2>
      <p>
        Once single tasks feel reliable, the score comes from linking
        them. Treat the course as one continuous drift with targets along
        the way, rather than a list of separate tricks. The transition
        between targets is where combos live or die, so plan it before
        you finish the current task, not after.
      </p>
      <p>
        Exit direction matters more than exit speed. Leaving a donut
        pointed at the next circle, even slowly, keeps the sequence
        alive; leaving it fast but pointed at empty tarmac forces a
        straight drive to recover. If a link keeps breaking, slow the
        whole sequence down until it holds, then add speed back one run
        at a time.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends Gymkhana combo problems and the fix to try first</caption>
          <thead>
            <tr>
              <th scope="col">What happens</th>
              <th scope="col">Likely cause</th>
              <th scope="col">Try this first</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Combo releases during a donut</td>
              <td>Drifting outside the marked zone</td>
              <td>Tighter radius, earlier corrections, slightly less entry speed</td>
            </tr>
            <tr>
              <td>Car straightens mid-donut</td>
              <td>Entry too slow or throttle lifted</td>
              <td>Commit to a faster entry and hold steady throttle</td>
            </tr>
            <tr>
              <td>Combo dies between targets</td>
              <td>Straight driving to the next marker</td>
              <td>Plan exits that point at the next target already sideways</td>
            </tr>
            <tr>
              <td>Spin on entry</td>
              <td>Too much angle or handbrake held too long</td>
              <td>Catch the slide earlier with countersteer and shorten the pull</td>
            </tr>
            <tr>
              <td>Time runs out with targets left</td>
              <td>Recoveries eating the clock</td>
              <td>Learn the route slowly first; clean beats fast</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Car choice and setup for Gymkhana</h2>
      <p>
        Gymkhana favours a car you can place precisely at low speed over
        the most powerful car in your garage. A predictable, balanced car
        that transitions cleanly will outscore a twitchy high-power build
        that keeps breaking the combo. If your current car feels nervous
        in tight circles, that is useful information, not a skill verdict.
      </p>
      <ul>
        <li>Choose control over peak power; you rarely need top speed here.</li>
        <li>Prefer a setup that holds a steady angle without constant correction.</li>
        <li>Change one setting at a time and re-test the same donut.</li>
        <li>Keep the same car while learning a course, so only your driving changes.</li>
      </ul>
      <p>
        Our{" "}
        <Link href="/fr-legends-best-drift-settings-tuning-guide/">
          drift settings and tuning guide
        </Link>{" "}
        explains what power, grip, balance and suspension changes actually
        do, so you can adjust with intent. For Gymkhana specifically, test
        every change on one repeatable donut: if you cannot hold the
        circle more often after the change, the change did not help,
        whatever it did on a circuit.
      </p>

      <h2>Controls: small inputs win here</h2>
      <p>
        Gymkhana punishes coarse inputs more than any other mode. A
        steering layout that feels fine at circuit speed can be far too
        sensitive when you are balancing a tight circle, and pedals you
        have to hunt for will break your throttle rhythm. If your donuts
        fail because of your fingers rather than your judgement, fix the
        controls before blaming the car.
      </p>
      <p>
        Our guide to{" "}
        <Link href="/fr-legends-touch-control-settings/">
          the best touch control settings for FR Legends
        </Link>{" "}
        covers steering layout, sensitivity and pedal sizing. Tune
        sensitivity in small steps and test on the same donut each time;
        the right setting is the one where small corrections stay small.
        A stable frame rate helps too, because choppy motion makes
        low-speed balance much harder, so see our{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          guide to improving FPS and reducing lag
        </Link>{" "}
        if the picture stutters mid-circle.
      </p>

      <h2>A practice routine that raises scores</h2>
      <p>
        Random full runs improve Gymkhana scores slowly, because the same
        weak marker ends every combo. A short structured routine targets
        the weakness directly and gives you a number to beat. Keep it to
        one course and one car until the routine feels easy.
      </p>
      <ol>
        <li>Slow route run: drive the course and say the target order out loud.</li>
        <li>Single donut drill: hold one donut cleanly three times in each direction.</li>
        <li>Link drill: connect one circle into one donut without straightening.</li>
        <li>Half-course runs: link half the targets, then reset and repeat.</li>
        <li>Full timed runs: only now chase the score, and note where the combo died.</li>
      </ol>
      <p>
        Write down where each combo ends. If it is the same marker three
        runs in a row, that marker is your next drill, not a reason to
        restart the whole course in frustration. Scores rise fastest when
        the weakest link gets fixed, because every later target in the
        chain suddenly becomes reachable.
      </p>

      <h2>Common Gymkhana mistakes to avoid</h2>
      <h3>Treating it like a time trial</h3>
      <p>
        Speed only helps if the combo survives it. Charging between
        targets, drifting wide and recovering eats more time than a calm,
        linked run. Build the clean sequence first and let speed arrive
        as a by-product of knowing the route.
      </p>
      <h3>Copying a setup built for circuits</h3>
      <p>
        A setup tuned for long, fast corners can be a handful in a tight
        donut. Judge your Gymkhana car on repeatable circles and clean
        transitions, not on how it feels on your favourite track. One car
        can serve both, but test it where you are actually struggling.
      </p>
      <h3>Restarting after every broken combo</h3>
      <p>
        A broken combo is information, and the rest of the run is still
        practice on the remaining targets. Finish runs, note the failure
        point, and drill that spot. Restarting instantly teaches you the
        first target very well and the rest of the course not at all.
      </p>
      <h3>Chasing points before you can complete the course</h3>
      <p>
        Completing the challenges cleanly is the foundation; improving
        scores is what you do on top of it. A modest score from a full,
        linked run is a better base than a big early combo followed by
        chaos. Consistency first, then ambition.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>What is Gymkhana mode in FR Legends?</h3>
      <p>
        Gymkhana is a timed points challenge on a closed course. You pass
        through marked circles and hold donuts around targets to build a
        combo before the time runs out. It tests low-speed precision,
        transitions and car placement more than outright speed.
      </p>
      <h3>Why does my Gymkhana combo keep breaking?</h3>
      <p>
        Usually one of three reasons: you drifted outside the marked
        zone, you entered a donut too slowly and the car straightened
        into grip, or you drove straight between targets. Identify which
        one ends your runs and fix that first, because each has a
        different solution.
      </p>
      <h3>How do I hold a donut without drifting wide?</h3>
      <p>
        Enter with enough speed to sustain the slide, catch the angle
        early with countersteer, and balance the car on steady throttle
        so the radius stays constant. Small, early corrections keep the
        circle tight. If you keep washing wide, reduce entry speed or
        angle slightly.
      </p>
      <h3>What car is best for Gymkhana?</h3>
      <p>
        The car you can place most precisely at low speed. A predictable,
        balanced car that transitions cleanly will outscore a powerful
        but twitchy build that keeps breaking the combo. Test any setup
        change on one repeatable donut before judging it.
      </p>
      <h3>How do I improve my Gymkhana score?</h3>
      <p>
        Learn the route slowly, drill single donuts in both directions,
        then practise linking a circle into a donut without
        straightening. Note where each combo dies and drill that marker.
        Clean, linked runs raise scores faster than fast, broken ones.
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
        <Link href="/how-to-drift-in-fr-legends/">how to drift</Link>{" "}
        and{" "}
        <Link href="/fr-legends-touch-control-settings/">touch control settings</Link>
        . Course layouts and scoring details can vary by game version, so
        check the challenge on your own screen. The illustrations on this
        page are original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
