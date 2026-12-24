import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-game-modes-explained");

export default function FrLegendsGameModesExplainedPage() {
  return (
    <ArticlePage slug="fr-legends-game-modes-explained">
      <ProseImage
        src="/assets/images/fr-legends-drift-racing-track-gameplay.jpg"
        alt="FR Legends drift car driving through a racing course"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        FR Legends is more than a single drift challenge. Its sessions range
        from no-pressure practice to scored solo runs, AI tandem battles,
        mountain-road time targets, gymkhana challenges and online rooms.
        There is also a library of community-made custom tracks. This guide
        explains what each option is for and which one to choose next.
      </p>

      <h2>Quick overview of the modes</h2>
      <div className="table-wrap">
        <table>
          <caption>FR Legends modes and what each is designed for</caption>
          <thead><tr><th scope="col">Mode or feature</th><th scope="col">What happens</th><th scope="col">Best use</th></tr></thead>
          <tbody>
            <tr><td>Tutorial</td><td>Introduces the basic controls and driving ideas.</td><td>First-time players.</td></tr>
            <tr><td>Practice</td><td>Lets you drive a selected course without a normal scored run.</td><td>Learning corners, testing a car and rehearsing tandem spacing.</td></tr>
            <tr><td>Solo Run</td><td>You drive alone and earn a score for the run.</td><td>Building consistency and earning cash without an opponent.</td></tr>
            <tr><td>Battle</td><td>You complete lead and chase runs against an AI driver.</td><td>Learning tandem judgement and earning higher scored rewards.</td></tr>
            <tr><td>Touge Attack</td><td>You drive a mountain course against time targets.</td><td>Grip driving, braking points and speed control.</td></tr>
            <tr><td>Gymkhana</td><td>You complete a timed challenge around marked areas and targets.</td><td>Low-speed precision, transitions and car placement.</td></tr>
            <tr><td>Multiplayer</td><td>You join online rooms with other players.</td><td>Driving with friends and practicing against real opponents.</td></tr>
            <tr><td>Custom Tracks</td><td>You browse and collect community-created courses.</td><td>Trying new layouts in a supported session.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Custom Tracks is best understood as a library of courses rather than
        one fixed scoring mode. After collecting a map, select it from the
        custom-track list in a session that supports it.
      </p>

      <h2>1. Tutorial: learn the basic controls</h2>
      <p>
        Start with the tutorial if you are new to the game or have changed
        your control scheme. It gives you a guided introduction to steering,
        throttle, braking and the actions used to initiate a drift. Use it to
        learn where the controls are on screen, then move to Practice to
        repeat the same actions on a familiar course.
      </p>

      <h2>2. Practice: experiment without chasing a score</h2>
      <p>
        Practice is the best place to get comfortable with a new car or track.
        Use it to learn the route, test a steering setup and understand where
        your car gains or loses grip. The practice options can include AI
        traffic, with community references describing a range of zero to four
        AI cars. Remove the AI cars when you want an unobstructed solo drill.
      </p>
      <p>
        Try these drills:
      </p>
      <ul>
        <li>Drive one corner slowly and find a repeatable initiation point.</li>
        <li>Repeat the corner while changing only your throttle input.</li>
        <li>Practice linking two corners without using the handbrake on every entry.</li>
        <li>Add one AI car only after you can keep a clean line on your own.</li>
      </ul>

      <h2>3. Solo Run: turn practice into a scored session</h2>
      <p>
        Solo Run is for a scored drive without a tandem opponent. It is a
        useful next step after Practice because you can focus on line,
        angle and speed without needing to follow another car. It can also
        earn cash, although payout depends on the run.
      </p>
      <p>
        Choose a course you know well and try to complete a consistent run.
        A clean score on a familiar route is a better training target than
        forcing a risky entry on a course you have not learned.
      </p>

      <h2>4. Battle: lead and chase against an AI driver</h2>
      <p>
        Battle is the game's tandem-style challenge against an AI opponent.
        One run places you in the lead role and another asks you to chase.
        The aim is to follow the course's scoring line while controlling
        speed, angle and proximity.
      </p>
      <p>
        When leading, focus on predictable entries and a line the other car
        can follow. When chasing, stay close without contact and avoid
        sudden corrections that make you lose the line. Battle is more
        demanding than Solo Run, so start at a difficulty where you can
        complete both roles reliably.
      </p>
      <p>
        See the dedicated <Link href="/fr-legends-battle-mode-guide/">FR Legends Battle Mode guide</Link>
        for lead-and-chase strategy and the
        <Link href="/fr-legends-multiplayer-with-friends/"> multiplayer guide</Link>
        for sessions with real players.
      </p>

      <h2>5. Touge Attack: drive against time targets</h2>
      <p>
        Touge Attack is a mountain-road challenge based on time and speed
        targets. Unlike a drift-scoring run, it asks you to reach the finish
        while meeting the displayed time goals. That makes it a useful change
        of pace if you want to practice braking, grip, corner entry and
        speed management.
      </p>
      <p>
        Look well ahead on the road, brake before a tight corner and avoid
        entering faster than your tires and steering can manage. Smooth
        corner exits are more valuable than a dramatic slide that costs
        time. Our{" "}
        <Link href="/fr-legends-touge-attack-guide/">
          Touge Attack guide to beating time targets
        </Link>{" "}
        covers braking points, hairpin exits and a section practice
        routine in detail.
      </p>

      <h2>6. Gymkhana: precision under a time limit</h2>
      <p>
        Gymkhana focuses on a compact course and marked tasks. You need to
        place the car accurately around targets while managing the timer and
        the score. It rewards careful steering, low-speed control and clean
        transitions more than simply carrying maximum speed.
      </p>
      <p>
        Learn the order of the marked areas first. If you miss a target or
        leave the intended path, the run can lose momentum or its scoring
        sequence. Practice the route slowly before trying to complete it
        quickly. For the full breakdown, read our{" "}
        <Link href="/fr-legends-gymkhana-guide/">
          FR Legends Gymkhana guide
        </Link>{" "}
        on completing circle and donut challenges and keeping the combo
        alive.
      </p>

      <h2>7. Multiplayer: drive with other players online</h2>
      <p>
        Multiplayer takes the driving into online rooms. You can join a public
        session or arrange a private room with friends. Because other cars
        are controlled by real people, spacing, timing and connection quality
        matter. Agree on a track and who leads first before starting a tandem
        session.
      </p>
      <p>
        For room setup and joining steps, read
        <Link href="/fr-legends-multiplayer-with-friends/"> how to play FR Legends multiplayer with friends</Link>.
      </p>

      <h2>8. Custom Tracks: explore community-made maps</h2>
      <p>
        The Custom Tracks browser lets players discover community-made
        courses. Browse Best or Latest, open a map's details, preview the
        route and use Collect to save it in My Collection. After saving it,
        select it from the custom-track category in a compatible session.
      </p>
      <p>
        Recent official release notes mention reset triggers for custom maps,
        online lap-time leaderboards and improvements to draft-map timing.
        Not every map necessarily includes all these features; some timing
        options depend on how the creator built the course.
      </p>
      <p>
        Read <Link href="/fr-legends-custom-maps-guide/">the custom-map guide</Link>
        to find, save and play community tracks, or use the
        <Link href="/fr-legends-custom-maps-not-working/"> troubleshooting guide</Link>
        if a course will not load.
      </p>

      <h2>Which mode should a beginner play first?</h2>
      <ol>
        <li><strong>Tutorial:</strong> learn where the controls are and what they do.</li>
        <li><strong>Practice:</strong> repeat basic entries and learn one course.</li>
        <li><strong>Solo Run:</strong> complete scored runs without another car to follow.</li>
        <li><strong>Battle:</strong> learn lead and chase against the AI at a manageable difficulty.</li>
        <li><strong>Multiplayer:</strong> join a room with friends once your line is consistent.</li>
        <li><strong>Touge Attack and Gymkhana:</strong> use these to improve grip driving, precision and speed control.</li>
        <li><strong>Custom Tracks:</strong> explore different layouts when you want a new challenge.</li>
      </ol>

      <h2>Frequently asked questions</h2>
      <h3>Which mode is best for beginners?</h3>
      <p>Start with Tutorial and Practice. Move to Solo Run when you can complete a clean lap, then try Battle when you are ready to lead and chase.</p>
      <h3>Which mode earns cash?</h3>
      <p>Scored sessions such as Solo Run and Battle can earn cash. Practice is for learning, and rewards depend on your run and difficulty.</p>
      <h3>Does Multiplayer work offline?</h3>
      <p>No. Multiplayer requires an internet connection because you are joining an online room.</p>
      <h3>Are Custom Tracks the same as normal tracks?</h3>
      <p>No. Custom Tracks are community-created courses that you browse and collect separately from the built-in track list.</p>

      <p>
        Whichever mode you choose, learn{" "}
        <Link href="/fr-legends-replays-save-watch-share/">
          how to save, watch and share replays in FR Legends
        </Link>{" "}
        so every session gives you a run to review and a clip to share.
      </p>
      <p>
        For your next step, browse the
        <Link href="/blog/"> full FR Legends guide library</Link>, including
        drifting, tuning, cars and tracks.
      </p>
      <p className="source-note">
        References: <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">FR Legends official game listing</a>,
        <a href="https://apps.apple.com/us/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer"> App Store release notes</a> and
        <a href="https://frlmods.com/wiki/faq" target="_blank" rel="noopener noreferrer"> community gameplay reference material</a>.
      </p>
    </ArticlePage>
  );
}
