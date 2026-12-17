import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-custom-maps-guide");

export default function FrLegendsCustomMapsGuidePage() {
  return (
    <ArticlePage slug="fr-legends-custom-maps-guide">
      <ProseImage
        src="/assets/images/fr-legends-touge-mountain-road-drift-track.jpg"
        alt="FR Legends drift car driving on a winding mountain touge road"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        Custom Maps let FR Legends players explore community-built courses
        beyond the tracks included with the game. You can browse maps, preview
        a course, save it to your collection and then choose it for a suitable
        driving session. This guide explains that player workflow and separates
        it from the different process used by people who build and submit maps.
      </p>

      <h2>What are Custom Maps in FR Legends?</h2>
      <p>
        Custom Maps are user-created track environments made available through
        the game's Custom Tracks feature. They can offer different layouts,
        scenery and driving challenges from the standard circuit and touge
        venues. Some are designed for relaxed practice, while others are built
        around technical corners, tandem driving or timed laps.
      </p>
      <p>
        The Custom Tracks browser is a map library, not a guarantee that every
        map works in every game mode. Check a map's details and preview it
        before choosing it for a longer session.
      </p>

      <h2>How to find custom maps</h2>
      <ol>
        <li>Open FR Legends and connect to the internet so the map library can load.</li>
        <li>Open the Custom Tracks or Custom Map area from the game's map or mode-selection interface. The exact entry point can vary slightly between builds.</li>
        <li>Browse the available lists. The browser is organized around <strong>Best</strong>, <strong>Latest</strong> and <strong>My Collection</strong>.</li>
        <li>Choose a map that interests you and open its details page. Read its description and check any information shown by the creator.</li>
      </ol>
      <p>
        Use <strong>Best</strong> when you want to start with well-rated community
        tracks. Use <strong>Latest</strong> to discover newer uploads. Use
        <strong> My Collection</strong> to return to maps you have already saved.
        Ratings are useful signals, but they are not a substitute for trying a
        course yourself.
      </p>

      <h2>Preview a map before saving it</h2>
      <p>
        Open the map's details and choose <strong>Preview</strong> when that
        option is available. A preview helps you check whether the course
        loads, whether its route is understandable and whether its layout
        suits the type of driving you want to do.
      </p>
      <p>
        During the preview, pay attention to the road width, barriers, sudden
        elevation changes, blind corners and any places where the car can
        leave the intended route. A map can look attractive in its thumbnail
        but still be difficult to drive cleanly.
      </p>

      <h2>How to save a custom map to My Collection</h2>
      <ol>
        <li>Open the details page for the map you want to keep.</li>
        <li>Use the <strong>Collect</strong> action shown on that page.</li>
        <li>Return to the Custom Tracks browser and open <strong>My Collection</strong>.</li>
        <li>Check that the map appears in your saved collection.</li>
      </ol>
      <p>
        Previewing a map and collecting it are different actions. Preview is
        for trying a course; Collect saves it to your own list so you can find
        it again. A map that you have only previewed may not appear in the
        collection used by the session selector.
      </p>

      <h2>How to play a saved custom map</h2>
      <p>
        After collecting a map, return to the mode in which you want to drive.
        Open that mode's track-selection screen and look for the switch or
        category that changes the list from built-in tracks to custom tracks.
        Select the saved map and start the session.
      </p>
      <p>
        In the current community-reported workflow, players can select saved
        custom tracks from the track selector used by Practice, Battle,
        Multiplayer and Time Attack sessions. The exact menu labels can vary
        by game version, so follow the labels visible in your installed build.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Choosing a session for a custom track</caption>
          <thead><tr><th scope="col">What you want to do</th><th scope="col">Where to start</th><th scope="col">What to check</th></tr></thead>
          <tbody>
            <tr><td>Learn the layout alone</td><td>Practice or a solo session</td><td>Choose the custom-track list and remove AI traffic if it interferes with testing.</td></tr>
            <tr><td>Drive against another opponent</td><td>Battle, where supported</td><td>Confirm the selected map is available for that session.</td></tr>
            <tr><td>Drive with friends</td><td>Multiplayer room</td><td>Make sure the host selects the custom map and every player can load it.</td></tr>
            <tr><td>Compare lap times</td><td>Time Attack or a timed custom-map session</td><td>The map must include the timing setup required for lap timing.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Custom map preview versus My Drafts</h2>
      <p>
        These names refer to different parts of the custom-track workflow.
        <strong> My Collection</strong> is for maps you have collected to play.
        <strong> My Drafts</strong> is part of the creator workflow: a person
        uploading a map can test their own draft in the game before submitting
        it for review. You do not need to create a map or use Unity just to
        collect and play a map published by somebody else.
      </p>

      <h2>Why some custom maps have lap timing and others do not</h2>
      <p>
        Lap timing is a feature that has to be supported by the map itself.
        The official FR Legends map-creator project explains that a track needs
        a configured Lap Manager and checkpoint zones for the in-game timing
        option to appear. If a custom course has no lap-timing option, that
        does not necessarily mean your game is broken; the creator may not
        have built timing into that track.
      </p>
      <p>
        The official store release notes list custom-map reset triggers and
        online lap-time leaderboards in version 0.4.8, followed by improvements
        to lap timing when previewing draft custom maps in version 0.4.9.
        Those features make it worth checking your installed version when
        using newer community tracks.
      </p>

      <h2>Tips for a better custom-map session</h2>
      <ul>
        <li>Preview a map before collecting it, especially if its thumbnail does not show the full layout.</li>
        <li>Learn the route slowly before attempting high-speed entries or tandem runs.</li>
        <li>Use Practice first to identify narrow sections, walls and awkward transitions.</li>
        <li>For multiplayer, share the map name with your friends and confirm everyone has collected the same course.</li>
        <li>Do not assume that every map has timing, reset triggers or support for every session type.</li>
      </ul>

      <h2>Want to create your own track?</h2>
      <p>
        Building a custom map is a separate PC workflow. Our{" "}
        <Link href="/fr-legends-custom-track-creator/">
          Custom Track Creator guide
        </Link>{" "}
        walks through building, testing and publishing your own map. The public
        <a href="https://github.com/iiley/FRLMapModCreator" target="_blank" rel="noopener noreferrer"> FR Legends Custom Track Creator project</a>
        documents a Unity 2022.3.x setup, upload and review process. It also
        specifies an asset-bundle size limit and requires creators to use
        their own permitted assets. Read the creator agreement before
        submitting anything; copyrighted material and maps made by extracting
        another game's assets are prohibited.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Do I need Unity to play a custom map?</h3>
      <p>No. Unity is part of the separate track-creation workflow. Players can browse, preview and collect published maps in the game.</p>
      <h3>Does Preview automatically save a map?</h3>
      <p>Preview and Collect are separate actions. Use Collect if you want the map saved in My Collection.</p>
      <h3>Can I play a custom map with friends?</h3>
      <p>Custom maps can be selected for supported multiplayer sessions. The host should select the intended map, and every participant should confirm that it loads correctly.</p>
      <h3>Why does a map not show a lap-time option?</h3>
      <p>Lap timing depends on the creator adding and assigning the required timing setup. Not every community map includes it.</p>

      <p>
        For loading and selection problems, continue to the
        <Link href="/fr-legends-custom-maps-not-working/"> custom-map troubleshooting guide</Link>.
        For a session with friends, see
        <Link href="/fr-legends-multiplayer-with-friends/"> how FR Legends multiplayer rooms work</Link>.
      </p>
      <p className="source-note">
        References: <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">FR Legends on Google Play</a>,
        <a href="https://apps.apple.com/us/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer"> App Store version history</a> and
        <a href="https://github.com/iiley/FRLMapModCreator" target="_blank" rel="noopener noreferrer"> the public custom-track creator documentation</a>.
      </p>
    </ArticlePage>
  );
}
