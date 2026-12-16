import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-custom-maps-not-working");

export default function FrLegendsCustomMapsNotWorkingPage() {
  return (
    <ArticlePage slug="fr-legends-custom-maps-not-working">
      <ProseImage
        src="/assets/images/fr-legends-drift-track-gameplay-scene.jpg"
        alt="FR Legends drift car driving on a track during a custom map session"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        A custom map can fail at several different points: it may not appear
        in the browser, may not save to My Collection, may open in Preview but
        not in a session, or may freeze when you join it online. Work through
        the checks below in order so you can identify which part of the
        process is failing before changing your game installation.
      </p>

      <h2>Start by identifying the problem</h2>
      <div className="table-wrap">
        <table>
          <caption>FR Legends custom-map symptoms and the first check to try</caption>
          <thead><tr><th scope="col">Symptom</th><th scope="col">First thing to check</th></tr></thead>
          <tbody>
            <tr><td>The map browser is empty or will not refresh</td><td>Internet connection, game sign-in and store update availability.</td></tr>
            <tr><td>The map previews but is not in your saved list</td><td>Use Collect, then look in My Collection.</td></tr>
            <tr><td>The map is collected but missing from a session</td><td>Switch the track selector from built-in tracks to custom tracks.</td></tr>
            <tr><td>Practice will not start on a custom map</td><td>Test with AI cars removed and try a different map.</td></tr>
            <tr><td>An online custom map freezes while joining</td><td>Check both players' game versions and retry after restarting the session.</td></tr>
            <tr><td>The lap-timing option is missing</td><td>Check whether the map creator included a timing setup.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>1. Check your internet connection and sign-in</h2>
      <p>
        The Custom Tracks browser relies on online content. If the Best,
        Latest or My Collection lists do not load, first check that other
        internet features on your phone work. Switch between Wi-Fi and mobile
        data to see whether one connection is causing the problem.
      </p>
      <p>
        If the game shows an account or connection prompt, complete that step
        and return to the browser. Avoid repeatedly tapping Collect while the
        connection is failing; wait for the action to finish and then refresh
        the list.
      </p>

      <h2>2. Make sure you collected the map</h2>
      <p>
        Previewing a course does not necessarily add it to your saved list.
        Open the map's details page and use <strong>Collect</strong>. Then
        return to the browser and confirm that the course appears under
        <strong> My Collection</strong>.
      </p>
      <p>
        If it still does not appear, close and reopen the Custom Tracks screen.
        Check that you are signed in to the account you normally use and that
        you have not opened a different map with a similar name.
      </p>

      <h2>3. Check the track selector inside the session</h2>
      <p>
        A collected map can be easy to miss if the session is still showing
        only the built-in circuits. Open the track-selection screen for the
        mode you want to play and look for the custom-track category or
        switch. Choose the map from that list rather than looking for it among
        the normal tracks.
      </p>
      <p>
        Some custom courses may not be designed for every mode. Test the map
        in Practice first, then try another supported session if the selector
        offers it.
      </p>

      <h2>4. If Practice will not enter the map, remove AI cars</h2>
      <p>
        One community-reported Practice issue occurs after using AI cars on
        official tracks: the custom-map option can appear to respond without
        actually opening the course. A player-reported workaround was to
        remove the AI cars and try again. This is not a guaranteed fix for
        every map or device, but it is a low-risk test worth trying before
        reinstalling the game.
      </p>
      <ol>
        <li>Open Practice and select a normal track.</li>
        <li>Set the AI-car count to zero, if that option is shown.</li>
        <li>Return to the custom-track selection and choose the collected map again.</li>
        <li>If it still fails, test a different custom map to see whether the issue is limited to one course.</li>
      </ol>
      <p>
        A community report describing this specific symptom is available in
        the <a href="https://www.reddit.com/r/FRlegends/comments/1vgj71w/practice_mode_custom_maps_not_working/" target="_blank" rel="noopener noreferrer">FR Legends discussion about custom maps not opening in Practice</a>.
        Treat it as a player workaround, not an official developer fix.
      </p>

      <h2>5. Update the game through its official store</h2>
      <p>
        Check the listing for FR Legends in the
        <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer"> Google Play Store</a>
        or the <a href="https://apps.apple.com/us/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer">Apple App Store</a>.
        Install an update if the store offers one. Make sure you are comparing
        the same version when playing with another person.
      </p>
      <p>
        The official version history records a fix in 0.4.8 for an occasional
        freeze when entering a custom online map. Version 0.4.9 then added
        lap-timing support while previewing draft custom maps and further
        timing improvements. If your device is still running an older build,
        those fixes and features may not be present.
      </p>

      <h2>6. If an online custom map freezes</h2>
      <ul>
        <li>Ask the host to close the room and create a fresh session.</li>
        <li>Confirm that the host selected the intended custom map.</li>
        <li>Check that every player is on the current store version available to their device.</li>
        <li>Test the same map in Preview or Practice before trying multiplayer again.</li>
        <li>Try a different custom map to see whether the problem is course-specific.</li>
      </ul>
      <p>
        A delayed connection can look like a map-loading problem. If the map
        eventually opens but cars move erratically, check the network
        connection as well as the course itself. For room setup and connection
        advice, see the <Link href="/fr-legends-multiplayer-with-friends/">multiplayer with friends guide</Link>.
      </p>

      <h2>7. Understand missing lap timing</h2>
      <p>
        Lap timing is not automatically present on every custom track. The
        public creator documentation says the creator must add a Lap Manager
        and configure checkpoint zones before the in-game Lap Timing option
        becomes available. If the map loads and drives normally but has no
        timing control, the limitation may be in the map itself rather than
        your phone.
      </p>

      <h2>8. Avoid risky troubleshooting steps</h2>
      <p>
        Do not clear the game's storage or uninstall it as the first response
        to one broken map. Those steps can affect local data or settings. Try
        a different map, restart the app, check the account and update status,
        and confirm that the map works in Preview before taking more
        disruptive action.
      </p>
      <p>
        Never install an unrelated app or provide your account password to a
        third-party page that claims it can repair a custom map. Use the
        official app store and the game's normal account controls.
      </p>

      <h2>9. When to report a map problem</h2>
      <p>
        If the problem persists, collect useful details before contacting the
        game team or map creator: device model, operating-system version,
        game version, map title, the mode you tried, whether Preview works,
        and a screenshot or short screen recording of the failure. Explain
        what you already tested, including whether AI cars were disabled.
      </p>

      <h2>Quick checklist</h2>
      <ol>
        <li>Confirm a working internet connection and account sign-in.</li>
        <li>Preview the map and use Collect to save it.</li>
        <li>Open the custom-track list in the intended mode.</li>
        <li>Try Practice with zero AI cars.</li>
        <li>Install any official game update available for your device.</li>
        <li>Recreate the multiplayer room and test another map.</li>
        <li>Check whether the map actually includes lap timing.</li>
      </ol>

      <h2>Related guides</h2>
      <p>
        New to custom tracks? Start with
        <Link href="/fr-legends-custom-maps-guide/"> how to find, save and play custom maps</Link>.
        If you are setting up a room with friends, read
        <Link href="/fr-legends-multiplayer-with-friends/"> the FR Legends multiplayer guide</Link>.
      </p>
      <p className="source-note">
        References: <a href="https://apps.apple.com/us/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer">official App Store version history</a>,
        <a href="https://github.com/iiley/FRLMapModCreator" target="_blank" rel="noopener noreferrer"> custom-track creator documentation</a> and
        <a href="https://www.reddit.com/r/FRlegends/comments/1vgj71w/practice_mode_custom_maps_not_working/" target="_blank" rel="noopener noreferrer"> a community-reported Practice issue</a>.
      </p>
    </ArticlePage>
  );
}
