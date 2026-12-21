import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-touch-control-settings");

export default function FrLegendsTouchControlSettingsPage() {
  return (
    <ArticlePage slug="fr-legends-touch-control-settings">
      <ProseImage
        src="/assets/images/fr-legends-touch-control-settings-steering-layout-and-pedals.svg"
        alt="FR Legends touch control settings diagram showing steering controls on the left of a phone screen and gas, brake and handbrake pedals on the right"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        The best touch control settings in FR Legends are not the fastest
        settings you can find. They are the settings that let you countersteer
        the same amount, at the same moment, on every run. This guide explains
        the steering layout options, how to set sensitivity without making the
        car twitchy, and how to size the pedals so your thumbs stop hitting
        the wrong input mid-drift.
      </p>

      <h2>Best FR Legends touch control settings at a glance</h2>
      <p>
        Start from a calm, repeatable setup and change one thing at a time.
        Most players spin not because their settings are too slow, but because
        a small thumb movement produces a big steering change at exactly the
        moment they needed a small one. The table below is a starting point,
        not a magic preset, because screen size and thumb reach differ.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Recommended starting touch control settings for FR Legends</caption>
          <thead>
            <tr>
              <th scope="col">Setting</th>
              <th scope="col">Start here</th>
              <th scope="col">Why it helps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Steering style</td>
              <td>Buttons or slider, whichever feels steadier</td>
              <td>A steady input makes a steady drift angle</td>
            </tr>
            <tr>
              <td>Steering sensitivity</td>
              <td>Low to medium, then raise in small steps</td>
              <td>Gentle corrections first, speed later</td>
            </tr>
            <tr>
              <td>Pedal size</td>
              <td>Large enough to hit without looking</td>
              <td>Fewer missed gas and brake inputs</td>
            </tr>
            <tr>
              <td>Handbrake position</td>
              <td>Clear of the brake, easy to tap briefly</td>
              <td>Clean initiations without accidental braking</td>
            </tr>
            <tr>
              <td>Camera</td>
              <td>The view where you can see the car&apos;s angle</td>
              <td>You cannot correct an angle you cannot see</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Menu labels can vary slightly between game versions and devices. If
        your version names an option differently, use the in-game Settings
        screen as the final reference and match the function, not the exact
        wording in this guide.
      </p>

      <h2>Where to find the touch control settings</h2>
      <ol>
        <li>Open FR Legends and tap the <strong>Settings</strong> option from the main menu.</li>
        <li>Open the <strong>Control</strong> section.</li>
        <li>Choose your steering style: buttons, slider or tilt, depending on what your version offers.</li>
        <li>Adjust steering sensitivity, then look for the pedal configuration option to resize the on-screen pedals.</li>
        <li>Back out and test in a practice session before entering a scored mode.</li>
      </ol>
      <p>
        Change settings between runs, never during a battle you care about.
        Your thumbs need several corners to learn a new layout, and judging a
        change after one corner usually means judging your surprise, not the
        setting. Give every change at least a few full runs on a track you
        already know.
      </p>

      <h2>Steering buttons vs slider vs tilt</h2>
      <p>
        FR Legends gives you more than one way to steer, and none of them is
        automatically best. The right choice is the one that produces the
        smoothest countersteer in your hands. Each style fails in a different
        way, so pick based on the mistake you make most often.
      </p>
      <h3>Steering buttons: simple and steady</h3>
      <p>
        Left and right buttons are the easiest layout to learn. Inputs are
        clear and repeatable, which suits beginners who are still learning
        when to countersteer. The weakness is that button steering is closer
        to on-or-off, so fine angle adjustments depend on short, timed taps.
      </p>
      <p>
        If you use buttons, practice tapping rather than holding. Holding full
        lock through a transition is a common reason the car snaps around and
        spins. Short taps let the front wheels settle near the angle the
        drift actually needs.
      </p>
      <h3>Steering slider: precise lines and small corrections</h3>
      <p>
        A slider or on-screen wheel style gives proportional control: a small
        thumb movement means a small steering change. That makes it strong
        for grip driving, precise lines and small mid-drift corrections. It
        also punishes a wandering thumb, because every slide of your finger
        is a steering input.
      </p>
      <p>
        Slider players should keep the thumb planted and move it deliberately.
        If your thumb drifts toward the edge of the screen during long
        corners, lower the sensitivity before blaming the layout. A calmer
        slider usually beats a fast one you cannot hold still.
      </p>
      <h3>Tilt steering: natural, but harder to hold steady</h3>
      <p>
        Tilt steering feels natural to many players and can make smooth,
        flowing corrections on open tracks. The problem is holding a fixed
        angle: your hands move when you tap the handbrake, shift your grip or
        react to a near-spin. Every one of those movements steers the car.
      </p>
      <p>
        Try tilt if buttons feel crude and the slider feels cramped. Sit with
        your elbows supported, keep movements small, and test it on a wide
        track first. If your drift angle keeps changing without a deliberate
        input, tilt is fighting you and another style will score better.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Comparing FR Legends steering styles</caption>
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">Strength</th>
              <th scope="col">Watch out for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Buttons</td>
              <td>Clear, repeatable inputs for learning</td>
              <td>Holding full lock too long</td>
            </tr>
            <tr>
              <td>Slider</td>
              <td>Proportional control and fine corrections</td>
              <td>Thumb drift changing the angle</td>
            </tr>
            <tr>
              <td>Tilt</td>
              <td>Smooth, natural-feeling corrections</td>
              <td>Hand movement steering by accident</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to set steering sensitivity</h2>
      <ProseImage
        src="/assets/images/fr-legends-touch-control-settings-steering-sensitivity-slider.svg"
        alt="FR Legends touch control settings illustration of a steering sensitivity slider moving from calm low sensitivity to twitchy high sensitivity"
        width={1200}
        height={675}
      />
      <p>
        Steering sensitivity controls how much the front wheels turn for a
        given input. High sensitivity reaches full lock quickly, which feels
        responsive until a tiny correction becomes a spin. Low sensitivity is
        calm and forgiving, but too low means you cannot catch a fast
        transition in time.
      </p>
      <p>
        Start low to medium, whatever scale your version shows. Run the same
        corner several times and watch what happens at the transition, the
        moment the car changes direction. That moment, not the straight, tells
        you whether the setting is right.
      </p>
      <h3>Signs your sensitivity is too high</h3>
      <ul>
        <li>The car twitches or wobbles while you hold a steady drift.</li>
        <li>Small corrections turn into opposite-direction slides.</li>
        <li>You spin during transitions you normally make.</li>
        <li>Your thumb feels tense because every movement matters too much.</li>
      </ul>
      <h3>Signs your sensitivity is too low</h3>
      <ul>
        <li>You reach full lock and the car still will not rotate or catch.</li>
        <li>Countersteer arrives late, after the angle is already lost.</li>
        <li>Tight corners need exaggerated, repeated inputs.</li>
        <li>Transitions feel slow even when your timing is early.</li>
      </ul>
      <p>
        Adjust in small steps and retest the same corner. When the car starts
        to feel nervous, you have gone one step too far, so step back and stay
        there for a while. Sensitivity is a comfort setting you grow into,
        not a score multiplier you max out.
      </p>

      <h2>Pedal layout: gas, brake and handbrake</h2>
      <p>
        Steering gets the attention, but pedal mistakes end just as many
        runs. In FR Legends the gas, brake and handbrake sit in separate
        touchscreen zones, and the brake and handbrake are close enough that a
        hurried thumb can trigger the wrong one. Sizing and spacing the
        pedals properly fixes a whole category of mystery spins.
      </p>
      <h3>Make the pedals big enough to hit blind</h3>
      <p>
        Use the pedal configuration option in the control settings to resize
        the pedals for your thumbs and screen. The test is simple: you should
        be able to find gas, brake and handbrake without looking down. If you
        glance at your thumbs during a corner, the pedals are too small or
        too close together.
      </p>
      <p>
        Bigger is not always better on a small screen, because oversized
        pedals cover more of the track. Increase the size until missed inputs
        stop, then stop there. You are trading screen visibility for
        reliability, and the right point is where both still work.
      </p>
      <h3>Separate the brake from the handbrake</h3>
      <p>
        The handbrake starts and adjusts slides; the brake slows the car and
        shifts its weight. Hitting one when you meant the other changes the
        drift instantly. Keep enough separation that a quick handbrake tap
        cannot become a brake press, especially during fast transitions.
      </p>
      <ul>
        <li><strong>Gas:</strong> hold and feather it to keep the slide alive without spinning.</li>
        <li><strong>Brake:</strong> use it to slow down and settle the car, not as a panic button.</li>
        <li><strong>Handbrake:</strong> short taps to initiate or adjust angle, then release.</li>
      </ul>
      <p>
        For how these inputs work together through a corner, our{" "}
        <Link href="/how-to-drift-in-fr-legends/">guide to drifting in FR Legends</Link>{" "}
        covers initiation, countersteer and throttle control in sequence.
        Control settings make those techniques repeatable; they do not replace
        them.
      </p>

      <h2>A simple layout for beginners</h2>
      <p>
        If you are new, remove decisions. Use steering buttons or the slider,
        low-to-medium sensitivity, and pedals sized generously. Then spend
        your attention on one skill at a time: first clean entries, then
        holding angle, then transitions.
      </p>
      <ol>
        <li>Pick one steering style and keep it for a week of practice.</li>
        <li>Set sensitivity low to medium and leave it alone while learning.</li>
        <li>Size the pedals so you never look at your thumbs.</li>
        <li>Practice on one familiar track until your inputs feel boring.</li>
        <li>Only then raise sensitivity one small step and retest.</li>
      </ol>
      <p>
        Boring is good at this stage. When the same input produces the same
        drift every run, you can finally tell whether a mistake came from your
        timing or your setup. That feedback is what makes practice work.
      </p>

      <h2>Settings for experienced players and tandem runs</h2>
      <p>
        Experienced players usually raise sensitivity for faster transitions
        and choose the slider or tilt for finer angle control. That only pays
        off once countersteer timing is automatic. In close tandem or{" "}
        <Link href="/fr-legends-battle-mode-guide/">battle mode</Link> runs,
        a twitchy setup is worse than a slightly slow one, because a small
        wobble becomes contact with the other car.
      </p>
      <p>
        Test any aggressive change in practice first, then in a low-pressure
        run, and only then in a scored battle. If your consistency drops, the
        setting is not an upgrade yet, whatever it feels like on a straight.
        Keep the setup you can repeat under pressure.
      </p>
      <p>
        Remember that control settings interact with car tuning. A car with
        aggressive steering angle and power will feel nervous on settings that
        suit a mild build. If the car changed and the controls suddenly feel
        wrong, check our{" "}
        <Link href="/fr-legends-best-drift-settings-tuning-guide/">drift settings and tuning guide</Link>{" "}
        before rebuilding your whole layout.
      </p>

      <h2>Common touch control problems and fixes</h2>
      <h3>The car spins when I countersteer</h3>
      <p>
        Lower the sensitivity one step and shorten your inputs. Spinning on
        countersteer usually means too much lock, held too long, arriving too
        late. Earlier, smaller corrections beat bigger, later ones.
      </p>
      <h3>I keep hitting the brake instead of the handbrake</h3>
      <p>
        Resize and separate the pedals in the control settings, then practice
        handbrake taps on a straight until the position is automatic. This is
        a layout problem, not a skill problem, so fix the layout first.
      </p>
      <h3>Steering feels delayed or inconsistent</h3>
      <p>
        First check whether the game itself is stuttering, because uneven
        frame timing makes any sensitivity feel wrong. Close background apps,
        let the phone cool down, and test again on the same corner. A dirty
        or worn screen protector can also dull touch response, so clean the
        screen before changing settings.
      </p>
      <h3>My thumbs cover too much of the screen</h3>
      <p>
        Shrink the pedals slightly, move your grip so your thumbs rest lower,
        and choose the camera view that shows the car&apos;s angle best. If
        touch still feels cramped, a gamepad is the other route: our{" "}
        <Link href="/fr-legends-controller-support/">FR Legends controller support guide</Link>{" "}
        explains the options by platform.
      </p>

      <h2>How to test a new setup properly</h2>
      <ol>
        <li>Choose one track and one car you know well, and do not change either during the test.</li>
        <li>Run three clean laps or runs with your current settings and note where you make mistakes.</li>
        <li>Change exactly one setting by a small step.</li>
        <li>Repeat the same runs and compare mistakes, not just scores.</li>
        <li>Keep the change only if the same corners get easier, then stop and practice.</li>
      </ol>
      <p>
        Scores jump around for many reasons, including tire condition and
        simple luck. Mistake patterns are more honest: fewer spins, fewer
        wrong-pedal hits and calmer transitions mean the setup is genuinely
        better. Chase that, and the scores follow.
      </p>
      <p>
        If the picture itself stutters while you test, fix that first: a
        choppy frame rate makes every control setting feel late. Our guide
        on{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          how to improve FPS and reduce lag in FR Legends
        </Link>{" "}
        works through graphics load, heat and background apps in order.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>What are the best touch control settings for FR Legends?</h3>
      <p>
        Start with steering buttons or the slider, low-to-medium sensitivity,
        and pedals sized so you can hit them without looking. Then raise
        sensitivity in small steps only when transitions feel too slow. The
        best setup is the calmest one that still catches the car in time.
      </p>
      <h3>Buttons, slider or tilt: which steering is best?</h3>
      <p>
        Buttons are steadiest for learning, the slider gives the finest small
        corrections, and tilt feels natural but is hardest to hold at a fixed
        angle. Try each for several runs on the same track and keep the one
        with the fewest accidental inputs.
      </p>
      <h3>Why does my car spin when I countersteer?</h3>
      <p>
        Usually the sensitivity is too high or the countersteer is held too
        long. Lower sensitivity one step, countersteer earlier, and use
        shorter inputs. Small, early corrections are easier to control than
        large, late ones.
      </p>
      <h3>How do I make the pedals bigger in FR Legends?</h3>
      <p>
        Open Settings, then the Control section, and look for the pedal
        configuration option. Resize the pedals until you can find gas, brake
        and handbrake without looking, while still seeing enough of the track.
      </p>
      <h3>Should I change settings for every car?</h3>
      <p>
        No. Keep one layout and one sensitivity while learning, because muscle
        memory is worth more than small per-car tweaks. If a new build feels
        nervous, check the car&apos;s tuning first and only then nudge
        sensitivity by one step.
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
        <Link href="/fr-legends-controller-support/">controller support</Link>{" "}
        and{" "}
        <Link href="/how-to-drift-in-fr-legends/">how to drift</Link>
        . Menu labels can vary by version and device. The illustrations on
        this page are original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
