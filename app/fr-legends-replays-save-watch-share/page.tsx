import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-replays-save-watch-share");

export default function FrLegendsReplaysSaveWatchSharePage() {
  return (
    <ArticlePage slug="fr-legends-replays-save-watch-share">
      <ProseImage
        src="/assets/images/fr-legends-replays-save-watch-share-replay-playback-cameras.svg"
        alt="How to save, watch and share replays in FR Legends diagram showing replay playback with chase, trackside and drone camera views"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        A good FR Legends replay does two jobs at once. It is the clip
        you show friends when a tandem finally clicks, and it is the
        clearest coaching tool you own when a run keeps falling apart.
        This guide explains how to save, watch and share replays in FR
        Legends, what the replay cameras are good for, and how to turn
        a saved run into a clean clip without pretending the game has
        buttons it does not have.
      </p>

      <h2>What FR Legends replays are, and what they are not</h2>
      <p>
        A replay is the game playing your run back to you, not a video
        file sitting in your photo gallery. Because the game re-creates
        the run, you can watch it from different cameras instead of
        being locked to the view you drove with. That is why replays
        are so useful for checking your line, your angle and the exact
        moment a drift straightened out.
      </p>
      <p>
        The honest limit matters just as much: a saved replay lives
        inside the game, so sharing it outside the game usually means
        recording the playback with your phone. There is no magic
        export step to hunt for if your version does not show one.
        Plan for that from the start and you will not lose a great run
        while searching menus for a share button.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends replay options compared</caption>
          <thead>
            <tr>
              <th scope="col">Option</th>
              <th scope="col">What you get</th>
              <th scope="col">Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Watch the replay in game</td>
              <td>Playback from several camera angles</td>
              <td>Reviewing mistakes and choosing your best moment</td>
            </tr>
            <tr>
              <td>Save the last replay</td>
              <td>The run kept in game for later viewing</td>
              <td>Keeping a personal best or a run to study</td>
            </tr>
            <tr>
              <td>Screen-record the playback</td>
              <td>A real video file on your phone</td>
              <td>Sharing clips with friends or posting online</td>
            </tr>
            <tr>
              <td>Screenshot the replay</td>
              <td>A still image at the perfect angle</td>
              <td>Showing off a livery or a frozen drift moment</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Before you drive: turn on replay saving</h2>
      <p>
        The most common replay mistake happens before the run even
        starts. FR Legends has long included a settings option to save
        the last replay, and if that toggle is off, your best run can
        be gone the moment you leave the results screen. Menu labels
        and layout vary a little between versions, so treat the steps
        below as a route to follow rather than exact button names.
      </p>
      <ol>
        <li>Open the game settings from the main menu.</li>
        <li>Look for the replay saving option and switch it on.</li>
        <li>Check you have free storage on your phone for recordings.</li>
        <li>Decide which camera you want for the clip before you drive.</li>
        <li>Run a short test session and confirm the replay plays back.</li>
      </ol>
      <p>
        That two-minute test saves real frustration. If the test replay
        does not appear, fix the setting now while nothing important is
        at stake, instead of after a personal-best score. A stable
        frame rate also makes playback and recording far smoother, so
        see our{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          guide to improving FPS and reducing lag
        </Link>{" "}
        if your replays stutter.
      </p>

      <h2>How to save a replay after a run</h2>
      <p>
        Finish your run normally and stay on the results flow instead
        of jumping straight back to the garage. With replay saving
        switched on, the game keeps the last replay so you can open it
        and watch the run back. The word last is the important part:
        drive another session first and you may replace the run you
        wanted to keep.
      </p>
      <ul>
        <li>Finish the run and do not start a new session yet.</li>
        <li>Open the replay from the post-run options if your version shows it.</li>
        <li>Watch it once fully to confirm it is the run you meant to keep.</li>
        <li>Record or screenshot the best moments before driving again.</li>
      </ul>
      <p>
        Custom Tracks deserve a special mention here. Replay saving
        support was added for Custom Tracks in the 0.4.x updates, which
        makes community courses much easier to learn and show off. If
        a custom-map replay will not save, update the game first, then
        check the same settings toggle before assuming the track is
        broken.
      </p>

      <h2>How to watch replays like a coach, not a fan</h2>
      <p>
        Watching a replay only for the highlight teaches you nothing.
        Watch it three times with three different questions and it
        becomes the fastest improvement tool in the game. Each pass
        should end with one specific thing to change on the next run,
        not a vague promise to drive better.
      </p>
      <h3>Pass one: where did the run actually go wrong?</h3>
      <p>
        Watch the whole run and note the first mistake, not the final
        spin. A spin in the last corner often started two corners
        earlier with a wide entry or a late transition. Fixing the
        first error usually removes the dramatic ending on its own.
      </p>
      <h3>Pass two: line, angle and straight moments</h3>
      <p>
        Now watch only your line and drift angle. Look for the car
        pointing straight between corners, clipping zones you missed,
        and transitions where you lifted off the throttle for too long.
        Those straight, quiet moments are where drift scores quietly
        leak away.
      </p>
      <h3>Pass three: inputs and timing</h3>
      <p>
        Finally, watch your timing: when you braked, when you pulled
        the handbrake, and how early you got back on the throttle.
        Compare a good corner with a bad one in the same replay and
        the difference is usually one input arriving half a second
        late. That is a fixable problem, and one focused practice
        session beats ten random runs.
      </p>
      <p>
        This review habit pairs naturally with structured practice.
        Our{" "}
        <Link href="/fr-legends-gymkhana-guide/">Gymkhana guide</Link>{" "}
        and{" "}
        <Link href="/fr-legends-touge-attack-guide/">
          Touge Attack guide
        </Link>{" "}
        both use the same loop: run, review one section, change one
        thing, and run again. Replays are what make that loop honest.
      </p>

      <h2>Replay cameras: chase, trackside and drone</h2>
      <p>
        FR Legends replays can be played back from several camera
        angles, and each angle answers a different question. The chase
        view shows what you saw and felt while driving, so it is best
        for checking inputs and braking points. Trackside-style views
        show the whole car and the road, which makes line and angle
        mistakes obvious.
      </p>
      <p>
        Drone mode in replay is the show-off camera. A higher, wider
        view makes tandems, linked corners and big-angle drifts look
        dramatic, and it is usually the best angle for a shareable
        clip. It is less useful for diagnosing small input errors,
        because everything looks smooth from far away.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Which FR Legends replay camera to use</caption>
          <thead>
            <tr>
              <th scope="col">Camera</th>
              <th scope="col">Shows best</th>
              <th scope="col">Use it for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chase view</td>
              <td>Your driving view and inputs</td>
              <td>Braking points and steering corrections</td>
            </tr>
            <tr>
              <td>Trackside view</td>
              <td>The full car against the road</td>
              <td>Line, angle and clipping zones</td>
            </tr>
            <tr>
              <td>Drone view</td>
              <td>The whole corner or tandem</td>
              <td>Clips, screenshots and showing off</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to share an FR Legends replay as a clip</h2>
      <p>
        To share a replay outside the game, record the playback with
        your phone screen recorder, then trim the video before sending
        it. Both Android and iPhone include a built-in screen recorder,
        so no extra app is required. The quality of the clip is decided
        before you press record, not during editing.
      </p>
      <ol>
        <li>Open the saved replay and choose your camera angle.</li>
        <li>Turn on Do Not Disturb so notifications stay out of the clip.</li>
        <li>Start the screen recording, then start the replay playback.</li>
        <li>Let the best section play without touching the screen.</li>
        <li>Stop the recording and trim the start and end in your gallery.</li>
        <li>Share the trimmed clip wherever you normally send videos.</li>
      </ol>
      <ProseImage
        src="/assets/images/fr-legends-replays-save-watch-share-screen-record-and-share-clips.svg"
        alt="How to save, watch and share replays in FR Legends steps diagram showing screen recording a replay, trimming the clip and sharing it"
        width={1200}
        height={675}
      />
      <p>
        Keep clips short and start them right before the action. A
        tight fifteen-second tandem will always beat a three-minute
        recording with menus at both ends. If you are posting for
        feedback rather than applause, include the mistake as well,
        because other drivers can only help with what they can see.
      </p>

      <h2>Screenshots from replays: the livery showcase trick</h2>
      <p>
        Replays are also the best photo mode you already have. Pause
        or slow the moment where the car is at full angle, choose the
        camera that shows your livery properly, and take a screenshot.
        A trackside or drone angle usually shows body and window
        designs far better than the chase view.
      </p>
      <p>
        This is the easiest way to present a design before sharing its
        code with other players. Our{" "}
        <Link href="/fr-legends-livery-editor-tutorial/">
          livery editor tutorial
        </Link>{" "}
        covers designing and exporting a livery, and a clean replay
        screenshot beside the code helps people see exactly what they
        are importing. Check the screenshot is sharp before posting,
        because a blurry capture undersells good design work.
      </p>

      <h2>Replay problems and honest fixes</h2>
      <h3>My replay was not saved</h3>
      <p>
        Check the replay saving toggle in settings first, then check
        whether you started another session before opening the replay.
        The game keeps the last replay, so a quick extra run can
        replace the one you wanted. Re-run the test-session check from
        earlier in this guide before your next serious attempt.
      </p>
      <h3>My Custom Track replay will not save</h3>
      <p>
        Update the game, because Custom Track replay saving arrived in
        the 0.4.x updates and older versions cannot offer it. Then
        confirm the same settings toggle is on and try a short run on
        a built-in track to separate a settings problem from a track
        problem. If built-in replays save and custom ones do not, the
        course or its version is the likely cause.
      </p>
      <h3>My recording looks choppy</h3>
      <p>
        Choppy clips usually mean the phone was struggling, not that
        the replay is broken. Close background apps, let the phone
        cool down, and lower graphics settings before recording an
        important playback. Recording adds load on top of the game, so
        a setting that feels fine while driving can still stutter
        while capturing.
      </p>
      <h3>The replay does not match how the run felt</h3>
      <p>
        That mismatch is normal and useful. From the chase view a run
        feels fast and dramatic, while a trackside replay shows the
        straight moments and wide lines you never noticed. Trust the
        replay over the feeling, then change one thing on the next
        run. Feelings flatter us; replays do not.
      </p>

      <h2>A simple replay routine that improves your driving</h2>
      <ol>
        <li>Turn on replay saving and test it with a short run.</li>
        <li>Drive a session in one mode, such as Solo Run or Battle.</li>
        <li>Watch the replay three times: first mistake, line, timing.</li>
        <li>Write down one fix, such as braking earlier at one corner.</li>
        <li>Record a clip only when a run is genuinely worth sharing.</li>
        <li>Repeat the same track until the fix feels automatic.</li>
      </ol>
      <p>
        If you are still choosing where to spend your practice time,
        our guide to{" "}
        <Link href="/fr-legends-game-modes-explained/">
          all FR Legends game modes
        </Link>{" "}
        explains what each mode trains. Pair that with replay review
        and your practice stops being guesswork. Small, verified
        improvements compound quickly in a drifting game.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How do I save a replay in FR Legends?</h3>
      <p>
        Turn on the replay saving option in the game settings before
        you drive, then finish your run and open the replay before
        starting another session. The game keeps the last replay, so
        a new run can replace the one you wanted. Watch or record it
        straight away if it matters.
      </p>
      <h3>How do I watch a saved replay?</h3>
      <p>
        Open the replay from the post-run options or wherever your
        version keeps the last replay, then switch camera angles
        during playback. Chase view suits input checks, trackside
        suits line and angle, and drone view suits clips. Menu layout
        varies slightly between versions.
      </p>
      <h3>How do I share an FR Legends replay with friends?</h3>
      <p>
        Record the replay playback with your phone screen recorder,
        trim the start and end, and share the video file as normal.
        Turn on Do Not Disturb first so notifications do not appear
        in the clip. Keep it short and start right before the action.
      </p>
      <h3>Can I save replays on Custom Tracks?</h3>
      <p>
        Yes, replay saving support for Custom Tracks was added in the
        0.4.x updates. Update the game if the option is missing, and
        confirm the replay saving toggle is on in settings. Test with
        a short run before trusting it with a personal best.
      </p>
      <h3>Why did my replay disappear?</h3>
      <p>
        Usually because replay saving was off, or because you started
        another session and the new last replay replaced the old one.
        Record important playbacks as video if you want to keep them
        permanently. A recorded clip cannot be overwritten by your
        next run.
      </p>

      <p>
        Changing phones soon? Your garage and progress move through
        your linked account, not through a save file you copy by
        hand. Follow our guide on{" "}
        <Link href="/fr-legends-transfer-save-data-new-phone/">
          how to transfer FR Legends save data to a new phone
        </Link>{" "}
        and verify everything on the new device before wiping the
        old one.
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
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          improving FPS and reducing lag
        </Link>{" "}
        and{" "}
        <Link href="/fr-legends-custom-maps-guide/">custom maps</Link>
        . Replay menu labels can vary by game version, so check the
        options on your own screen. The illustrations on this page are
        original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
