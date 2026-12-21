import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-improve-fps-reduce-lag");

export default function FrLegendsImproveFpsReduceLagPage() {
  return (
    <ArticlePage slug="fr-legends-improve-fps-reduce-lag">
      <ProseImage
        src="/assets/images/fr-legends-improve-fps-reduce-lag-graphics-settings-checklist.svg"
        alt="How to improve FPS and reduce lag in FR Legends checklist showing graphics quality, effects, background apps and phone temperature"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        If FR Legends stutters mid-drift, the fix is rarely a single magic
        setting. Low FPS and lag usually come from a short list of causes:
        graphics settings your phone cannot hold, too much running in the
        background, a hot phone slowing itself down, nearly full storage,
        or, in multiplayer, a weak connection. This guide works through
        each cause in order, so you can improve FPS and reduce lag with
        changes you can actually test instead of copying someone
        else&apos;s preset and hoping.
      </p>

      <h2>First, work out which kind of lag you have</h2>
      <p>
        &quot;Lag&quot; covers three different problems, and each one has a
        different fix. Frame-rate lag is choppy motion: the picture jumps,
        steering feels late, and drifts get hard to hold. Network lag only
        affects online play: other cars jump around, rooms load slowly, or
        you disconnect, while solo driving feels fine. Input lag is a delay
        between your touch and the car reacting, even when the picture
        looks smooth.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Three kinds of FR Legends lag and where to fix each one</caption>
          <thead>
            <tr>
              <th scope="col">What you notice</th>
              <th scope="col">Likely cause</th>
              <th scope="col">Start here</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Choppy picture in every mode</td>
              <td>Graphics load, heat or background apps</td>
              <td>Lower graphics, cool the phone, close apps</td>
            </tr>
            <tr>
              <td>Smooth solo, jumping cars online</td>
              <td>Network connection</td>
              <td>Wi-Fi quality and distance from the router</td>
            </tr>
            <tr>
              <td>Smooth picture, late steering response</td>
              <td>Controls or display settings</td>
              <td>Control layout, sensitivity and screen mode</td>
            </tr>
            <tr>
              <td>Smooth at first, worse after some minutes</td>
              <td>Phone heating up and throttling</td>
              <td>Heat, brightness and charging while playing</td>
            </tr>
            <tr>
              <td>Long loading, then normal driving</td>
              <td>Storage pressure or an old install</td>
              <td>Free space, updates and cache</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        A quick solo test separates most of these. Drive a track you know
        in a solo or practice mode: if it still stutters, the problem is
        your phone or settings, not your connection. If solo is smooth and
        only multiplayer jumps, skip to the network section near the end.
      </p>

      <h2>Lower the graphics load one step at a time</h2>
      <p>
        Graphics settings are the biggest lever you control. Open the
        game&apos;s settings and look for the graphics or quality options
        your version shows; exact labels vary between versions and
        devices, so work with what is on your screen rather than a list
        from the internet. Lower the overall quality one step, then drive
        the same track again before changing anything else.
      </p>
      <p>
        The goal is a stable frame rate, not the highest number for a few
        seconds. A phone that holds a steady rate through a whole run
        feels far better than one that swings between smooth and choppy,
        because your steering and throttle timing stay predictable. If
        your version offers a frame-rate option, test the higher choice
        only after the game already feels steady at the lower one.
      </p>
      <h3>Effects worth turning down first</h3>
      <ul>
        <li>
          <strong>Overall graphics quality:</strong> the single biggest
          saving. Drop one level and re-test before dropping further.
        </li>
        <li>
          <strong>Shadows and reflections, if shown:</strong> pretty, but
          expensive, and they do not help you read the track.
        </li>
        <li>
          <strong>Smoke and particle effects, if shown:</strong> drifting
          makes a lot of tire smoke, so this load peaks exactly when you
          need smoothness most.
        </li>
        <li>
          <strong>Anti-aliasing or edge smoothing, if shown:</strong> costs
          performance on every frame for a small visual gain on a phone
          screen.
        </li>
        <li>
          <strong>Resolution or render scale, if shown:</strong> fewer
          pixels to draw is one of the most reliable ways to gain FPS.
        </li>
      </ul>
      <p>
        Change one thing, test, then decide. If you change five settings
        at once and the game improves, you will not know which change
        mattered, and you may have given up visual quality you did not
        need to lose. Small steps also protect you from the opposite
        mistake: settings so low the track becomes hard to read.
      </p>

      <h2>Starting points by phone strength</h2>
      <p>
        Phones vary too much for one preset to fit everyone, so treat the
        table below as starting points to test, not promises. If your
        phone is older or was a budget model, start at the bottom row and
        work up. If it is a recent flagship, start higher and only step
        down if you see stutter.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Suggested FR Legends graphics starting points to test</caption>
          <thead>
            <tr>
              <th scope="col">Your phone</th>
              <th scope="col">Graphics quality</th>
              <th scope="col">Effects</th>
              <th scope="col">Frame-rate approach</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Recent flagship</td>
              <td>High, test carefully</td>
              <td>On, unless stutter appears</td>
              <td>Higher option if it stays steady</td>
            </tr>
            <tr>
              <td>Mid-range, a few years old</td>
              <td>Medium</td>
              <td>Shadows and smoke reduced</td>
              <td>Steady rate over peak rate</td>
            </tr>
            <tr>
              <td>Older or budget phone</td>
              <td>Low</td>
              <td>Off or lowest, where shown</td>
              <td>Lower, stable target</td>
            </tr>
            <tr>
              <td>Any phone that gets hot</td>
              <td>One step below current</td>
              <td>Reduced</td>
              <td>Stability for the whole session</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Judge the result over a full run, including the busiest corners,
        not on the menu screen. Menus are easy to draw; a smoky tandem or
        a detailed custom track is where weak settings show. If the worst
        moment of the run is still smooth, your settings fit your phone.
      </p>
      <ProseImage
        src="/assets/images/fr-legends-improve-fps-reduce-lag-stable-frame-rate-vs-stutter.svg"
        alt="How to improve FPS and reduce lag in FR Legends chart comparing a stable frame rate line with a stuttering frame rate line"
        width={1200}
        height={675}
      />

      <h2>Close background apps and restart before long sessions</h2>
      <p>
        Every app sitting in the background can hold memory and wake up to
        sync, download or show notifications while you drive. On a phone
        with limited memory, that competition shows up as random stutters
        that no graphics setting seems to fix. Close the apps you are not
        using, especially browsers with many tabs, social apps and anything
        downloading.
      </p>
      <ul>
        <li>Close unused apps from the recent-apps screen before playing.</li>
        <li>Pause big downloads and cloud backups until after your session.</li>
        <li>Turn on Do Not Disturb if notifications keep interrupting runs.</li>
        <li>Restart the phone if it has not been restarted in a long time.</li>
      </ul>
      <p>
        A restart is unglamorous but effective: it clears stuck background
        processes and gives the game a clean start. If FR Legends is smooth
        right after a restart and degrades over days, background load is
        likely part of your problem. Make the restart part of your routine
        before longer sessions rather than a last resort.
      </p>

      <h2>Heat: the lag that arrives after ten minutes</h2>
      <p>
        Phones protect themselves from heat by slowing the processor,
        which means a game that starts smooth can turn choppy partway
        through a session. If your FPS drops as the phone warms up, heat
        is probably the cause, and no in-game setting alone will hold
        performance until the phone cools down. Lower graphics help here
        too, because less work means less heat.
      </p>
      <ul>
        <li>Take the case off if the phone feels hot while playing.</li>
        <li>Lower screen brightness; the display is a major heat source.</li>
        <li>Avoid playing while fast-charging, which adds more heat.</li>
        <li>Keep the phone out of direct sun and hot cars.</li>
        <li>Take a short break when the back of the phone feels hot.</li>
      </ul>
      <p>
        Battery saver modes can cause a similar slowdown on purpose: they
        limit performance to stretch battery life. If your phone has
        battery saver switched on, turn it off while playing and see
        whether the stutter changes. Some phones offer a game mode that
        does the opposite and prioritises the game; if yours has one, it
        is worth testing with FR Legends added to it.
      </p>

      <h2>Free up storage and keep the game updated</h2>
      <p>
        A nearly full phone struggles with everything, including loading
        tracks and saving data. Check your free space and aim to keep a
        comfortable margin rather than running at the limit; deleting old
        videos and unused apps usually frees more than any cleaner app.
        Avoid aggressive &quot;RAM booster&quot; or cleaner apps, which
        often add their own background load and notifications.
      </p>
      <p>
        Keep FR Legends itself updated from the official store listing,
        and keep your phone&apos;s system software reasonably current too,
        since updates include performance and stability fixes. If the game
        still loads slowly after freeing space, Android users can clear
        the app cache in system settings, which removes temporary files.
        Be careful to clear cache only, not app data, because clearing
        data can remove local progress; when in doubt, stop and check
        first.
      </p>

      <h2>When the lag is only in multiplayer</h2>
      <p>
        Online lag is about the connection, not the graphics. Other cars
        jumping, delayed room loading and disconnects point to Wi-Fi
        quality, distance from the router, or a busy network. Graphics
        settings will not fix a weak signal, and a strong signal will not
        fix choppy solo driving, which is why the solo test at the start
        matters.
      </p>
      <ul>
        <li>Play closer to the router, with fewer walls in between.</li>
        <li>Prefer a stable Wi-Fi connection over a weak mobile signal.</li>
        <li>Pause downloads and streams on the same network while playing.</li>
        <li>Restart the router if every device on the network feels slow.</li>
        <li>Make sure everyone in the room is on a compatible game version.</li>
      </ul>
      <p>
        Version mismatch and room problems can look like lag too. Our
        guide to{" "}
        <Link href="/fr-legends-multiplayer-with-friends/">
          playing FR Legends multiplayer with friends
        </Link>{" "}
        covers room setup and common connection problems, and the{" "}
        <Link href="/fr-legends-game-modes-explained/">
          game modes guide
        </Link>{" "}
        explains which modes are online and which run entirely on your
        phone.
      </p>

      <h2>Controls can feel like lag too</h2>
      <p>
        Sometimes the frame rate is fine and the car still feels late.
        Oversized or badly placed touch controls, very high sensitivity,
        or a layout that makes you lift and re-press fingers all add delay
        that feels like performance lag. Before blaming the phone, check
        whether the delay follows your inputs or the picture.
      </p>
      <p>
        Our guide to{" "}
        <Link href="/fr-legends-touch-control-settings/">
          the best touch control settings for FR Legends
        </Link>{" "}
        covers steering layout and sensitivity, and the{" "}
        <Link href="/fr-legends-controller-support/">
          controller setup guide
        </Link>{" "}
        is the place to check if you play with a gamepad. A calm control
        setup on a stable frame rate is the combination that makes drifts
        repeatable.
      </p>

      <h2>A simple test routine that actually proves a fix</h2>
      <ol>
        <li>Pick one car and one track you know well, and keep both fixed.</li>
        <li>Drive two full runs and note where stutter happens, if it does.</li>
        <li>Change exactly one setting or one phone habit.</li>
        <li>Repeat the same runs and compare the same corners.</li>
        <li>Keep the change only if the worst moments got smoother.</li>
        <li>Repeat for the next change instead of stacking guesses.</li>
      </ol>
      <p>
        Test at the same time of day and phone temperature where you can,
        because a cool phone in the morning and a hot phone after charging
        are not a fair comparison. Write down what you changed; after a
        week of tweaking, memory alone will not tell you which setting
        earned its place.
      </p>

      <h2>Common FPS mistakes to avoid</h2>
      <h3>Chasing the highest frame rate instead of a stable one</h3>
      <p>
        A frame rate that swings up and down breaks your timing more than
        a lower, steady one. Drifting is a rhythm skill: initiation,
        countersteer and throttle all depend on the picture moving
        predictably. Choose the settings your phone can hold for a whole
        session, including when it is warm.
      </p>
      <h3>Copying a preset from a different phone</h3>
      <p>
        Settings that run well on a flagship can stutter badly on a budget
        phone, and the reverse wastes quality you could have kept. Use
        other players&apos; settings as a starting point, then run the
        test routine on your own device. Your phone is the only benchmark
        that matters.
      </p>
      <h3>Installing booster apps and modified game files</h3>
      <p>
        Apps promising instant FPS boosts mostly close other apps, show
        ads, or both, and modified game files bring security and account
        risks without fixing your phone&apos;s limits. The safe fixes are
        the boring ones in this guide: graphics load, background apps,
        heat, storage, updates and connection. They are also the ones that
        keep working after the next update.
      </p>
      <h3>Clearing app data instead of cache</h3>
      <p>
        On Android, clearing cache removes temporary files, while clearing
        data resets the app and can remove local progress. The two buttons
        sit next to each other, so read carefully before tapping. If you
        are not sure your progress is backed up, leave both alone and use
        the other fixes first.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How do I improve FPS in FR Legends?</h3>
      <p>
        Lower the graphics quality one step, reduce effects such as
        shadows and smoke if your version shows those options, close
        background apps, and keep the phone cool. Test each change on the
        same track so you know what actually helped. A stable frame rate
        you can hold all session beats a higher one that stutters.
      </p>
      <h3>Why does FR Legends lag more after playing for a while?</h3>
      <p>
        Usually heat. As the phone warms up it slows its processor to
        protect itself, so performance drops mid-session. Lower brightness,
        remove the case, avoid fast-charging while playing, and drop
        graphics a step to reduce the workload. A short break to cool down
        often restores smoothness.
      </p>
      <h3>Why is FR Legends smooth solo but laggy in multiplayer?</h3>
      <p>
        That pattern points to the connection rather than the phone.
        Move closer to the router, use stable Wi-Fi, pause downloads on
        the network, and check everyone is on a compatible game version.
        Graphics settings do not fix network lag.
      </p>
      <h3>Should I use battery saver or game mode while playing?</h3>
      <p>
        Turn battery saver off while playing, because it limits
        performance on purpose. If your phone has a built-in game mode,
        test FR Legends with it enabled, since it can prioritise the game
        and block interruptions. Compare the same track with it on and off.
      </p>
      <h3>Will clearing the cache delete my FR Legends progress?</h3>
      <p>
        Clearing cache removes temporary files and should not touch your
        progress. Clearing app data is different and can reset the game
        locally, so avoid that button unless you are certain your progress
        is safe. When in doubt, free storage and use the other fixes first.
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
        <Link href="/fr-legends-touch-control-settings/">touch control settings</Link>
        ,{" "}
        <Link href="/fr-legends-multiplayer-with-friends/">multiplayer with friends</Link>{" "}
        and{" "}
        <Link href="/fr-legends-controller-support/">controller support</Link>
        . Menu labels and available options can vary by game version and
        device, so check the settings on your own phone. The illustrations
        on this page are original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
