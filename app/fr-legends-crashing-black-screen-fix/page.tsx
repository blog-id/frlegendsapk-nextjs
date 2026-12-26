import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-crashing-black-screen-fix");

export default function FrLegendsCrashingBlackScreenFixPage() {
  return (
    <ArticlePage slug="fr-legends-crashing-black-screen-fix">
      <ProseImage
        src="/assets/images/fr-legends-crashing-black-screen-fix-safe-fix-order.svg"
        alt="FR Legends crashing or black screen fix diagram showing the safe order from restart and update to clear cache, with reinstall last"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        If FR Legends is crashing, freezing on a black screen, or
        closing the moment it opens, do not start by deleting the
        game. The safest fixes come first: restart, update, free up
        storage, and clear the cache. Reinstalling is the last step,
        not the first, because the wrong button can take a guest
        save with it. This guide works through the fixes in an order
        that protects your garage.
      </p>

      <h2>The short answer: fix in this order</h2>
      <p>
        Most crash and black-screen problems come from a short list
        of causes: a stale temporary cache, almost-full storage, an
        out-of-date game or phone system, a hot phone, or too many
        other apps competing for memory. None of those needs a
        reinstall to test. Work from the least destructive fix to
        the most destructive one, and test the game after each step
        so you know what actually helped.
      </p>
      <ol>
        <li>Close the game fully and restart your phone.</li>
        <li>Update FR Legends from the official store, and check for a phone system update.</li>
        <li>Free up storage space and close background apps.</li>
        <li>Let the phone cool down and turn off strict battery-saver modes.</li>
        <li>On Android, clear the cache only, never clear data yet.</li>
        <li>Lower graphics settings if you can reach the menus.</li>
        <li>Only then consider reinstalling, after your account is linked.</li>
      </ol>
      <p>
        That order matters more than any single trick. A player who
        reinstalls first may fix the crash and lose the garage in
        the same minute, especially if they never registered an
        account. A player who works down the list usually finds the
        fix before reaching anything risky. Keep the destructive
        steps for when the safe ones have genuinely failed.
      </p>

      <h2>First, protect your save</h2>
      <p>
        Before changing anything, think about where your progress
        lives. Progress syncs to the server once your game is linked
        to a registered account with a username and email. If you
        have only ever played as a guest, your garage may exist only
        on this phone, and clearing app data or deleting the game
        can remove it permanently.
      </p>
      <ul>
        <li>If the game opens at all, check Settings and the Profile page and register an account if you have not.</li>
        <li>Screenshot your garage, cash and Gold balances, and favourite cars.</li>
        <li>Write down your username and the email you registered with.</li>
        <li>Save important livery codes in a note outside the game.</li>
        <li>Do not tap Clear data, Clear storage, or Delete App during the early fixes.</li>
      </ul>
      <p>
        If the game will not open long enough to link an account,
        that is another reason to stay with the safe fixes first.
        Restarting, updating, freeing storage, and clearing the
        cache do not need the game to open, and none of them should
        touch your progress. Our guide on{" "}
        <Link href="/fr-legends-transfer-save-data-new-phone/">
          transferring FR Legends save data to a new phone
        </Link>{" "}
        explains the account system in full, including what to do if
        a garage ever looks empty.
      </p>

      <h2>Work out which problem you actually have</h2>
      <p>
        &quot;It crashes&quot; covers several different failures, and
        each points at different causes. Noting exactly where the
        game stops saves you from trying fixes in the wrong order.
        It also gives support something useful if you end up
        contacting the developer.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends crash and black-screen symptoms compared</caption>
          <thead>
            <tr>
              <th scope="col">What you see</th>
              <th scope="col">Likely areas to check</th>
              <th scope="col">Start with</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Opens, then closes immediately</td>
              <td>Cache, storage, outdated version, low free memory</td>
              <td>Restart, update, free storage</td>
            </tr>
            <tr>
              <td>Black screen, nothing loads</td>
              <td>First-launch loading, cache, graphics struggling to start</td>
              <td>Wait once, restart, clear cache</td>
            </tr>
            <tr>
              <td>Stuck on the loading screen</td>
              <td>Connection, storage, version mismatch, one broken asset</td>
              <td>Stable connection, update, restart</td>
            </tr>
            <tr>
              <td>Crashes during a run</td>
              <td>Heat, background apps, graphics load, low storage</td>
              <td>Cool down, close apps, lower graphics</td>
            </tr>
            <tr>
              <td>Only one track or mode crashes</td>
              <td>That content, a custom track, or a damaged download</td>
              <td>Test a normal track, update the game</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Pay attention to what changed just before the problem
        started. A crash that began right after a game update, a
        phone system update, or filling the storage points at that
        change. A crash that only happens in multiplayer or on one
        custom track is probably not a whole-game failure, and
        reinstalling everything is a blunt answer to a narrow
        problem.
      </p>

      <h2>Fix 1: restart the game and the phone</h2>
      <p>
        Close FR Legends completely from your recent-apps screen,
        then open it again. If it still fails, restart the whole
        phone, not just the game. A full restart clears temporary
        memory that other apps are holding and gives the game a
        clean start, which fixes a surprising share of sudden
        crashes.
      </p>
      <p>
        Give a black screen one fair chance before force-closing.
        On the first launch after an install or a big update, the
        game may need longer than usual to prepare its files, and
        on slower storage that can look like a frozen black screen.
        If several minutes pass with no logo, no sound, and no
        progress, restart the phone and try again.
      </p>

      <h2>Fix 2: update the game and your phone</h2>
      <p>
        Open the official store listing, Google Play on Android or
        the App Store on iPhone, and install any FR Legends update
        waiting there. Developers fix crash bugs in updates, and an
        old build can also struggle after your phone system changes
        underneath it. Then check your phone settings for a system
        update and install it when you have time and charge.
      </p>
      <p>
        Always update from the official listing. If you are unsure
        which result is genuine, our{" "}
        <Link href="/download/">FR Legends download page</Link> links
        only to the official stores. An unofficial or modified build
        is a common hidden cause of crashes, and it is not a safe
        place for your main account in any case. If your copy did
        not come from the official store, replacing it with the
        official version belongs near the top of your list, after
        linking your account if you can.
      </p>

      <h2>Fix 3: free up storage and memory</h2>
      <p>
        Games need working room, not just room for the install
        itself. Cars, tracks, liveries, replays, and updates all
        need space while you play, and a phone that is nearly full
        can close apps without much warning. Check your storage in
        the phone settings and free up a comfortable margin,
        ideally a few gigabytes, by removing downloads, old videos,
        or apps you no longer use.
      </p>
      <ul>
        <li>Delete large videos, duplicate photos, and forgotten downloads.</li>
        <li>Remove apps you have not opened in months.</li>
        <li>Close background apps before launching FR Legends.</li>
        <li>Pause big downloads and cloud backups while you test.</li>
        <li>Turn off screen recorders and floating overlays for the test.</li>
      </ul>
      <p>
        Then launch the game and drive one normal session. If the
        crashes stop, storage or memory pressure was your problem,
        and keeping some free space is the permanent fix. If nothing
        changes, you have still ruled out a common cause without
        risking your save.
      </p>

      <h2>Fix 4: heat, battery saver, and graphics load</h2>
      <p>
        A hot phone protects itself by slowing down, and a game
        pushing hard graphics on a hot, throttled phone can stutter,
        freeze, or close. If crashes happen after ten or twenty
        minutes rather than at launch, heat and load move up the
        suspect list. Let the phone cool down, take off a thick
        case while you test, and avoid charging during long sessions
        if your phone runs hot.
      </p>
      <p>
        Strict battery-saver modes can also starve a game of the
        performance it expects, so turn them off while testing. If
        you can reach the game menus, lower the graphics quality
        and effects, then test the same track again. Our guide on{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          improving FPS and reducing lag
        </Link>{" "}
        walks through those settings one change at a time, which is
        exactly how to tell a performance crash from a broken file.
      </p>

      <h2>Fix 5: clear the cache on Android</h2>
      <p>
        On Android, clearing the cache removes temporary files the
        game can rebuild, and your progress normally stays where it
        was. This is the right tool for a stale-cache crash or a
        black screen after an update. The dangerous neighbour on
        the same screen is Clear data, sometimes labelled Clear
        storage, which resets the app like a fresh install.
      </p>
      <ol>
        <li>Open your phone Settings.</li>
        <li>Go to Apps and choose FR Legends. Menu names vary by brand.</li>
        <li>Open Storage, or Storage and cache.</li>
        <li>Tap Clear cache.</li>
        <li>Do not tap Clear data or Clear storage.</li>
        <li>Restart the phone, then open FR Legends and test.</li>
      </ol>
      <ProseImage
        src="/assets/images/fr-legends-crashing-black-screen-fix-clear-cache-not-clear-data.svg"
        alt="FR Legends crashing or black screen fix diagram comparing clear cache, which keeps progress, with clear data, which resets the app"
        width={1200}
        height={675}
      />
      <p>
        Read the confirmation dialog before tapping anything. If it
        warns that accounts, files, or progress will be deleted,
        you are looking at the data option, not the cache. Back out
        and look again. That one pause has saved more garages than
        any other step in this guide.
      </p>

      <h2>Fix 6: the iPhone version of clearing cache</h2>
      <p>
        iPhone has no clear-cache button for individual apps, so do
        not go hunting for one. Your safer options are restarting
        the phone, updating the game and iOS, and freeing storage.
        Apple also offers Offload App in Settings, General, iPhone
        Storage, which removes the app itself but keeps its
        documents and data, so you can download it again afterwards.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Offload App compared with Delete App on iPhone</caption>
          <thead>
            <tr>
              <th scope="col">Option</th>
              <th scope="col">The app</th>
              <th scope="col">Its data on the phone</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Offload App</td>
              <td>Removed, can be downloaded again</td>
              <td>Kept</td>
            </tr>
            <tr>
              <td>Delete App</td>
              <td>Removed, can be downloaded again</td>
              <td>Removed with the app</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Offloading mainly frees storage; it is not a magic cache
        cleaner, and it will not fix a problem stored inside the
        kept data. Still, when space is the issue, it is far safer
        than deleting. Only delete the app once your account is
        linked and you accept that local data goes with it.
      </p>

      <h2>If only one track, car, or mode crashes</h2>
      <p>
        Test the game somewhere boring: a standard track, a car you
        have owned for ages, and a solo mode. If that runs fine, the
        whole game is probably healthy and the problem sits in the
        specific content. Custom tracks are a good example, since
        one heavy or broken community course can fail while
        everything else works; our{" "}
        <Link href="/fr-legends-custom-maps-not-working/">
          custom maps troubleshooting guide
        </Link>{" "}
        covers that side in detail.
      </p>
      <p>
        The same logic applies online. If solo play is stable but
        multiplayer rooms freeze or close, check your connection,
        make sure everyone is on the current version, and test on a
        different network before blaming the install. Narrow
        problems deserve narrow fixes, and a reinstall rarely
        teaches you anything about a single broken track.
      </p>

      <h2>Last resort: reinstall without losing your garage</h2>
      <p>
        Reinstalling makes sense when the safe fixes have failed,
        the install itself may be damaged, or your copy did not come
        from the official store. It is also the step with real save
        risk, so treat it like a phone move, not a casual tap. Link
        your account first if the game opens at all, screenshot your
        garage and balances, and note your username and email.
      </p>
      <ol>
        <li>Confirm your registered account details, or accept the guest-save risk.</li>
        <li>Uninstall FR Legends, then restart the phone.</li>
        <li>Install the official version from Google Play or the App Store.</li>
        <li>Open it on a stable connection and give the first launch extra time.</li>
        <li>Log in with your account through Settings and the Profile page.</li>
        <li>Verify your garage, balances, and purchases before playing seriously.</li>
      </ol>
      <p>
        If the garage looks empty after reinstalling, check which
        account you are signed in to before doing anything else. A
        fresh install often starts as a guest, and an empty guest
        garage says nothing about your real save. Log in with the
        original account, restart the game once online, and only
        then judge the result.
      </p>

      <h2>When to contact the developer</h2>
      <p>
        If the game still crashes after a clean official reinstall,
        the problem may be a bug with your device, system version,
        or account, and that is developer territory. A useful report
        beats a frustrated one: include your phone model, system
        version, game version, exactly where it crashes, and what
        you already tried. Screenshots or a short screen recording
        of the failure help more than a long description.
      </p>
      <ul>
        <li>Phone model and Android or iOS version.</li>
        <li>FR Legends version from the store listing or app info.</li>
        <li>The exact screen where it crashes or goes black.</li>
        <li>Whether it happens in solo, multiplayer, or one track only.</li>
        <li>The fixes you tried, in order, and what changed.</li>
        <li>Your username, never your password.</li>
      </ul>
      <p>
        Send that to the developer contact shown on the official
        store listing. No legitimate support process needs your
        password, so treat anyone asking for it as a scammer. While
        you wait, avoid repeatedly clearing data or deleting the
        game; each destructive attempt makes the original problem
        harder to understand and your save harder to protect.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Why does FR Legends crash when I open it?</h3>
      <p>
        The common causes are a stale cache, nearly full storage, an
        outdated game or phone system, and low free memory from
        background apps. Restart the phone, update from the official
        store, free up space, and clear the cache on Android before
        considering anything destructive.
      </p>
      <h3>Will clearing the cache delete my FR Legends save?</h3>
      <p>
        Clear cache removes temporary files the game can rebuild,
        and progress normally stays. Clear data, or Clear storage,
        is the different and dangerous option that resets the app.
        Read the confirmation dialog, and back out if it mentions
        deleting accounts or progress.
      </p>
      <h3>Why is FR Legends stuck on a black screen?</h3>
      <p>
        On a first launch after installing or updating, the game may
        simply need longer to prepare its files, so give it a few
        minutes once. If it never progresses, restart the phone,
        free up storage, update the game, and clear the cache on
        Android. Reinstall only after your account is linked.
      </p>
      <h3>How do I clear the cache on iPhone?</h3>
      <p>
        There is no per-app clear-cache button on iPhone. Restart
        the phone, update the game and iOS, and free up storage
        instead. Offload App removes the app but keeps its data,
        while Delete App removes both, so offload is the safer of
        the two when space is the problem.
      </p>
      <h3>Will reinstalling FR Legends lose my progress?</h3>
      <p>
        It can, if you never linked a registered account, because
        guest progress may live only on the phone. Link an account
        first if the game opens, screenshot your garage and
        balances, then reinstall from the official store and log
        back in with the same account.
      </p>

      <p className="source-note">
        References:{" "}
        <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">
          FR Legends on Google Play
        </a>
        ,{" "}
        <a href="https://apps.apple.com/pk/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer">
          FR Legends on the App Store
        </a>
        ,{" "}
        <a href="https://support.apple.com/en-us/108327" target="_blank" rel="noopener noreferrer">
          Apple Support on offloading and deleting apps
        </a>{" "}
        and our guides on{" "}
        <Link href="/fr-legends-transfer-save-data-new-phone/">
          transferring your save
        </Link>
        ,{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          improving FPS
        </Link>{" "}
        and{" "}
        <Link href="/fr-legends-custom-maps-not-working/">
          custom maps troubleshooting
        </Link>
        . Menu labels vary by phone brand and game version, so check
        the options on your own screen. The illustrations on this
        page are original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
