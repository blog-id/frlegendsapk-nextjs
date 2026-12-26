import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-transfer-save-data-new-phone");

export default function FrLegendsTransferSaveDataNewPhonePage() {
  return (
    <ArticlePage slug="fr-legends-transfer-save-data-new-phone">
      <ProseImage
        src="/assets/images/fr-legends-transfer-save-data-new-phone-link-account-and-login.svg"
        alt="How to transfer FR Legends save data to a new phone diagram showing a linked account moving a garage from an old phone to a new phone"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        Changing phones should not cost you your FR Legends garage. The
        safe way to transfer FR Legends save data to a new phone is to
        link an account on the old phone first, then log in with that
        same account on the new phone and check everything arrived
        before you wipe or sell the old device. This guide walks
        through that order step by step, including what to do if the
        new phone shows an empty garage.
      </p>

      <h2>The short answer: your account is the transfer</h2>
      <p>
        FR Legends no longer relies on the old manual SAVE TO CLOUD and
        LOAD FROM CLOUD buttons that older guides still mention. That
        system has been retired, and progress now syncs to the server
        automatically once your game is linked to an account. So there
        is usually no save file to copy by hand and no cloud button to
        hunt for in the menus.
      </p>
      <p>
        That makes the whole transfer depend on one thing: whether
        your progress is attached to a registered account with a
        username and email. If it is, moving phones is mostly a login.
        If it is not, your garage may exist only on the old phone, and
        uninstalling the game or clearing its data can remove it for
        good. Link the account before anything else.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends save transfer situations compared</caption>
          <thead>
            <tr>
              <th scope="col">Your situation</th>
              <th scope="col">What moves your save</th>
              <th scope="col">Risk level</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Account linked on the old phone</td>
              <td>Log in with the same account on the new phone</td>
              <td>Low, if you verify before wiping the old phone</td>
            </tr>
            <tr>
              <td>Playing as a guest, never registered</td>
              <td>Register and link an account first, then log in</td>
              <td>High until the account is linked</td>
            </tr>
            <tr>
              <td>Switching between Android and iPhone</td>
              <td>The same linked account login on the other platform</td>
              <td>Low to medium, verify purchases separately</td>
            </tr>
            <tr>
              <td>Old phone already wiped or lost</td>
              <td>Log in if you had an account, otherwise contact support</td>
              <td>High if no account was ever linked</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Before you start: five minutes of protection</h2>
      <p>
        Most save-transfer disasters are not technical failures. They
        are order-of-operations mistakes: the old phone gets reset,
        the game gets uninstalled, or app data gets cleared before
        anyone checks whether the new phone actually has the garage.
        Five minutes of preparation removes almost all of that risk.
      </p>
      <ul>
        <li>Keep the old phone charged, working and signed in for now.</li>
        <li>Connect both phones to a stable Wi-Fi network.</li>
        <li>Update FR Legends to the latest version on the old phone.</li>
        <li>Write down your in-game username and the email you registered with.</li>
        <li>Screenshot your garage, cash and Gold balances, and favourite cars.</li>
        <li>Save any livery codes you care about outside the game as well.</li>
      </ul>
      <p>
        The screenshots are not paranoia; they are evidence. If
        something looks wrong after the move, you can compare exactly
        what you had instead of arguing from memory. Livery codes are
        worth storing separately too, because a code saved in a note
        can rebuild a design even if anything else goes wrong. Our
        guide on{" "}
        <Link href="/how-fr-legends-livery-codes-work/">
          how FR Legends livery codes work
        </Link>{" "}
        explains what those codes do and do not carry.
      </p>

      <h2>Step 1: link an account on the old phone</h2>
      <p>
        Open FR Legends on the old phone and go to the profile area in
        Settings. If you have never registered, create the account
        with a username and an email address you actually control.
        Use a password you will remember or store in your password
        manager, because that login is now the key to your garage on
        every future phone.
      </p>
      <ol>
        <li>Open FR Legends on the old phone while connected to the internet.</li>
        <li>Open Settings and find the Profile page.</li>
        <li>Register with a username and email if you have not already.</li>
        <li>Confirm the profile shows your registered account, not a guest.</li>
        <li>Play one short session so the game has a fresh chance to sync.</li>
        <li>Close the game normally instead of force-stopping it.</li>
      </ol>
      <p>
        Menu labels can vary slightly between versions, so follow the
        meaning rather than expecting identical wording on every
        screen. The important end state is simple: the old phone shows
        a registered profile, and the game has been online since you
        linked it. Do not skip the short session, because it gives the
        server your latest progress rather than last week&apos;s.
      </p>

      <h2>Step 2: install the official game on the new phone</h2>
      <p>
        Install FR Legends on the new phone from the official store
        for that platform, Google Play on Android or the App Store on
        iPhone. Installing the genuine current version matters,
        because an old or unofficial build may not talk to the same
        account system or may handle your save differently. Update it
        fully before you log in, so both phones are on a current
        version.
      </p>
      <p>
        If you are not sure which listing is the real one, our{" "}
        <Link href="/download/">FR Legends download page</Link> links
        only to the official stores. Avoid modified versions for this
        step in particular: progress in an unofficial build is not a
        safe place for your main account, and a transfer is the worst
        moment to experiment. Keep the move boring and official.
      </p>

      <h2>Step 3: log in with the same account</h2>
      <p>
        Open the game on the new phone and let it reach the main menu.
        A fresh install may start you as a new or guest player, which
        is normal and not yet a problem. Go to Settings, open the
        Profile page, log out of the temporary account if the game
        asks, and log back in with the username and email account you
        linked on the old phone.
      </p>
      <ol>
        <li>Open FR Legends on the new phone on a stable connection.</li>
        <li>Go to Settings, then the Profile page.</li>
        <li>Choose the logout or switch-account option if one is shown.</li>
        <li>Log in with the exact account from the old phone.</li>
        <li>Wait on a stable connection while your profile loads.</li>
        <li>Restart the game once if the garage does not refresh.</li>
      </ol>
      <p>
        Type the login details carefully, because the most common
        cause of an &quot;empty&quot; transfer is a second account
        created by accident. One wrong email address can mean a brand
        new profile with a starter garage, while your real progress
        sits safely under the original account. If the garage looks
        new, check which account you are actually signed in to before
        doing anything drastic.
      </p>

      <h2>Step 4: verify the garage before touching the old phone</h2>
      <p>
        Logging in is not the finish line; verification is. Compare
        the new phone against the screenshots you took earlier, item
        by item, while the old phone is still untouched beside you.
        Only when everything matches should the old phone be reset,
        sold or handed down.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends new-phone verification checklist</caption>
          <thead>
            <tr>
              <th scope="col">Check</th>
              <th scope="col">What should match</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Profile</td>
              <td>Same username as the old phone</td>
            </tr>
            <tr>
              <td>Garage</td>
              <td>Your owned cars, including tuned and liveried builds</td>
            </tr>
            <tr>
              <td>Balances</td>
              <td>Cash and Gold close to your screenshots</td>
            </tr>
            <tr>
              <td>Progress</td>
              <td>Unlocked tracks, classes and career progress</td>
            </tr>
            <tr>
              <td>Custom content</td>
              <td>Saved liveries and collected custom tracks</td>
            </tr>
            <tr>
              <td>Purchases</td>
              <td>Paid items or memberships you bought before</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Then drive one short session on the new phone and close the
        game normally. That confirms the save not only arrived but
        also works and syncs from the new device. If you use custom
        tracks, open your collection and confirm your saved courses
        are there, following the same checks as our{" "}
        <Link href="/fr-legends-custom-maps-guide/">
          custom maps guide
        </Link>
        . Small mismatches in balances after a session you played are
        normal; a missing garage is not.
      </p>
      <ProseImage
        src="/assets/images/fr-legends-transfer-save-data-new-phone-check-garage-before-wiping-old-phone.svg"
        alt="How to transfer FR Legends save data to a new phone checklist diagram showing garage, cash, Gold and purchases checked before wiping the old phone"
        width={1200}
        height={675}
      />

      <h2>Android to iPhone, and iPhone to Android</h2>
      <p>
        The account method is also the cross-platform method. Because
        progress syncs to the server under your registered account,
        the same login works when you move between Android and iOS,
        instead of depending on Google Play Games or Game Center
        saves. Install the official version for the new platform, log
        in through Settings and Profile, and verify the garage the
        same way.
      </p>
      <p>
        Keep two platform differences in mind. First, store purchases
        belong to the store that sold them, so a membership or pack
        bought on one platform may need the developer&apos;s help if
        it does not appear on the other. Second, controls and graphics
        settings are device habits, not progress, so expect to set
        them up again. Our guide to{" "}
        <Link href="/fr-legends-improve-fps-reduce-lag/">
          improving FPS and reducing lag
        </Link>{" "}
        helps if the new phone needs different graphics settings.
      </p>

      <h2>What about purchases and memberships?</h2>
      <p>
        If a purchase does not appear after logging in, restart the
        game with an internet connection first. Successful purchases
        are normally retrieved when the game reconnects, and a simple
        restart fixes more cases than any menu hunting. Check you are
        signed in to the same game account and, on the same platform,
        the same store account that made the purchase.
      </p>
      <p>
        If it still does not appear, contact the developer at
        info.frlegends@gmail.com with a screenshot of your purchase
        history or receipt. On Android that history lives in the Play
        Store under your profile, in Payments and subscriptions, then
        Budget and history. Send facts and receipts, never your
        password; no legitimate support process needs your password
        to find a purchase.
      </p>

      <h2>If the new phone shows an empty garage</h2>
      <h3>You are probably in the wrong account</h3>
      <p>
        Check the profile on the new phone first. A fresh install
        often creates a guest or new profile, and an empty garage
        under that profile says nothing about your real save. Log out
        from the Profile page and log in with the original username
        and email, then restart the game on a stable connection.
      </p>
      <h3>The old phone never linked an account</h3>
      <p>
        If the old phone still works, stop and link the account there
        now, play a short session online, and only then log in on the
        new phone. Do not uninstall or clear data on the old phone in
        the meantime. Guest progress that was never attached to an
        account is exactly the progress most at risk.
      </p>
      <h3>The versions do not match</h3>
      <p>
        Update the game on both phones to the latest official version
        and try the login again. A new phone with an old build, or an
        old phone that has not updated in a year, can behave
        strangely around accounts and content. Matching current
        versions removes a whole category of false alarms.
      </p>
      <h3>Do not play over the problem</h3>
      <p>
        If the garage still looks wrong, avoid grinding hours on the
        new profile or spending currency there. The less you change,
        the cleaner the situation is for support to understand.
        Screenshot both profiles, note your username, email, devices
        and game versions, and contact info.frlegends@gmail.com with
        that summary.
      </p>

      <h2>Things that do not transfer your save safely</h2>
      <ul>
        <li>Copying random app folders between phones without knowing the format.</li>
        <li>Clearing app data or uninstalling before the account is linked.</li>
        <li>Signing your main account into an unofficial modified build.</li>
        <li>Sharing your password with anyone offering to move your save.</li>
        <li>Trusting old guides that still describe SAVE TO CLOUD buttons.</li>
        <li>Wiping the old phone before the new garage is verified.</li>
      </ul>
      <p>
        Manual folder copying deserves a special warning. Newer
        Android versions restrict access to protected app data, file
        formats change between versions, and a copied folder can be
        ignored or overwritten the moment the game syncs. The account
        login is the supported route, it works across platforms, and
        it does not depend on fighting your phone&apos;s storage
        rules.
      </p>

      <h2>After the move: protect the account</h2>
      <p>
        Once the new phone is verified, keep the account details in a
        password manager and make sure the email address is one you
        will still control next year. Every future phone change then
        becomes the same calm routine: install, log in, verify. Also
        record your favourite livery codes and replay clips outside
        the game, because those are the personal touches players miss
        most; our guide on{" "}
        <Link href="/fr-legends-replays-save-watch-share/">
          saving, watching and sharing replays
        </Link>{" "}
        covers keeping clips as real video files.
      </p>
      <p>
        If the game ever starts crashing or showing a black screen,
        work through our{" "}
        <Link href="/fr-legends-crashing-black-screen-fix/">
          FR Legends crashing and black screen fixes
        </Link>{" "}
        in their safe order before deleting anything, so a fix never
        costs you the garage you just moved.
      </p>
      <p>
        Finally, only now reset or pass on the old phone. If you are
        keeping it as a spare, remember that playing on both devices
        under one account means the latest synced progress is the one
        that counts. Finish sessions cleanly, stay online for the
        sync, and avoid starting the game on the spare just to check
        something while a session is open on the new phone.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How do I transfer FR Legends save data to a new phone?</h3>
      <p>
        Link a registered account with a username and email on the old
        phone, play a short session online so progress syncs, then
        install the official game on the new phone and log in with
        the same account through Settings and Profile. Verify your
        garage, balances and purchases before wiping the old phone.
      </p>
      <h3>What happened to SAVE TO CLOUD and LOAD FROM CLOUD?</h3>
      <p>
        The old manual cloud-save system has been retired. Progress
        now syncs to the server automatically once your game is
        linked to an account, so there is no cloud button to press.
        If a guide tells you to find those buttons, it is describing
        an older version of the game.
      </p>
      <h3>Can I transfer my save between Android and iPhone?</h3>
      <p>
        Yes, through the same linked account login, because the save
        follows your registered account rather than one store&apos;s
        cloud. Install the official version on the new platform, log
        in, and verify everything. Store purchases may still need a
        restart online, or developer help, to appear.
      </p>
      <h3>I never registered an account. Is my progress lost?</h3>
      <p>
        Not if the old phone still has the game installed with your
        progress. Link an account on that phone first, sync with a
        short online session, then log in on the new phone. If the
        old phone was already wiped and no account existed, contact
        info.frlegends@gmail.com, but recovery is far from guaranteed.
      </p>
      <h3>Why is my garage empty on the new phone?</h3>
      <p>
        Usually because the new install is signed in to a guest or
        newly created profile instead of your original account. Check
        the Profile page, log out, and log in with the exact username
        and email from the old phone. Update both games and restart
        on a stable connection before assuming anything is lost.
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
        <Link href="/download/">downloading the official game</Link>
        ,{" "}
        <Link href="/how-fr-legends-livery-codes-work/">
          how livery codes work
        </Link>{" "}
        and{" "}
        <Link href="/fr-legends-custom-maps-guide/">custom maps</Link>
        . Menu labels can vary by game version, so check the options
        on your own screen. The illustrations on this page are
        original diagrams, not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
