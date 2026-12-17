import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-custom-track-creator");

export default function FrLegendsCustomTrackCreatorPage() {
  return (
    <ArticlePage slug="fr-legends-custom-track-creator">
      <ProseImage
        src="/assets/images/fr-legends-custom-track-creator-build-your-own-drift-map.jpg"
        alt="FR Legends Custom Track Creator illustration of a winding custom drift map layout with a drift car"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        The FR Legends Custom Track Creator is not an in-game editor. It is a
        PC workflow built around Unity: you build a track scene on your
        computer, upload it as a draft, test that draft on your phone, and
        only then submit it for review. This guide walks through the whole
        process in order, using the official creator documentation, so you
        know exactly what each stage requires before you start.
      </p>

      <h2>What the Custom Track Creator lets you build</h2>
      <p>
        Custom tracks are the community-built courses other players browse,
        preview and collect inside FR Legends. If you have only played them
        so far, our guide on{" "}
        <Link href="/fr-legends-custom-maps-guide/">
          how to find, save and play custom maps
        </Link>{" "}
        covers the player side of the system. Creating one is a different
        job: you are responsible for the road, the scenery, the spawn points
        and the performance of the finished map on a phone.
      </p>
      <p>
        That responsibility is also the appeal. You decide whether your track
        is a tight technical layout, a flowing touge road or a wide course
        built for tandem runs. The trade-off is that a track which looks
        finished in Unity can still fail in the game if its layers, spawn
        positions or file size are wrong, which is why testing the draft
        before publishing is a required step, not an optional one.
      </p>

      <h2>Before you start: what you need</h2>
      <p>
        The official creator project supports one Unity version line, and
        using a different one is the fastest way to create problems you
        cannot diagnose. Prepare these items first, and read the creator
        agreement before you upload anything.
      </p>
      <ul>
        <li>A computer that can run Unity and the FR Legends creator project.</li>
        <li><strong>Unity 2022.3.x</strong> — the only supported version line.</li>
        <li>Both the <strong>Android Build Support</strong> and <strong>iOS Build Support</strong> modules installed in Unity.</li>
        <li>The public FR Legends Custom Track Creator project, opened in Unity.</li>
        <li>Your own permitted assets. Copyrighted content is prohibited, and so is a map made by extracting assets from another game or app.</li>
        <li>FR Legends installed on your phone, so you can test drafts in My Drafts.</li>
      </ul>
      <p>
        Two limits shape every design decision. The default maximum is five
        maps per account, so treat each slot as valuable and finish one track
        properly instead of starting five. The final built asset bundle is
        limited to 10MB, which means optimisation is part of the build, not
        a cleanup step you can skip at the end.
      </p>

      <h2>Step 1: Start from the example scene</h2>
      <p>
        You do not build a track from an empty scene. The creator project
        provides an example scene, <strong>MapExample.unity</strong>, and the
        documented workflow is to modify that scene and save it under your
        own name, for example YourTrack.unity. Starting from the example
        keeps the objects the game expects already in place while you replace
        the layout around them.
      </p>
      <p>
        Save your renamed scene before you change anything else. That gives
        you a clean point to return to if an early experiment breaks the
        scene, and it keeps the original example intact for reference. Work
        in small, saved steps from here on: layout first, decoration later.
      </p>

      <h2>Step 2: Lay out the track</h2>
      <p>
        Design the driving line before you add scenery. A drift track lives
        or dies on corner flow: entries should be readable, transitions
        should give the driver time to change direction, and no corner
        should depend on local knowledge to survive. If a section only works
        when you already know it is there, redesign that section.
      </p>
      <h3>Set the layers correctly</h3>
      <p>
        Layers are not cosmetic in this system. The ground must use the{" "}
        <strong>Ground</strong> layer, walls must use the{" "}
        <strong>Wall</strong> layer, and every other object should use the{" "}
        <strong>Default</strong> layer. A road surface on the wrong layer can
        behave incorrectly in the game even though it looks perfect in the
        editor, so check layers as you place objects rather than at the end.
      </p>
      <h3>Place the Online Locators</h3>
      <p>
        The Online Locators define where cars spawn, and the documentation
        asks for positions covering 1 to 12 cars. Place them on a flat,
        clear part of the track with room for every car to move away without
        immediately hitting a wall or another vehicle. Spawn placement is
        easy to forget and very visible to every player who joins, so test
        it deliberately instead of assuming the first position works.
      </p>

      <h2>Step 3: Keep the track inside the size limit</h2>
      <p>
        The 10MB asset-bundle limit is where many first tracks fail. The
        official optimisation advice is practical, and following it from the
        start is far easier than shrinking a finished scene. Keep these
        habits while you build:
      </p>
      <ul>
        <li>Use mesh simplification to reduce polygon count; fewer than 10,000 triangles is the suggested target.</li>
        <li>Make repeated objects such as trees, barrels and curbs as linked meshes, or build one model and duplicate it as a prefab in Unity.</li>
        <li>Compress textures with suitable formats, such as ASTC or ETC for Android and ASTC or PVRTC for iOS.</li>
        <li>Remove unused assets from the scene instead of leaving them in the project.</li>
      </ul>
      <p>
        Repeated scenery is the biggest trap. Fifty individually modelled
        trees cost far more than one tree placed fifty times as a prefab,
        and the player cannot see the difference. Spend your budget on the
        road surface and the corners, where it changes how the track drives.
      </p>

      <ProseImage
        src="/assets/images/fr-legends-custom-track-creator-test-and-publish-your-map.jpg"
        alt="FR Legends Custom Track Creator illustration of a drift car testing a custom map through checkpoint gates"
        width={1200}
        height={675}
        caption="A finished custom track has to drive well on a phone, not just look right in the editor."
      />

      <h2>Step 4: Add lap timing if your track needs it</h2>
      <p>
        Lap timing is optional, and it only exists on a track if the creator
        builds it in. The in-game Lap Timing toggle appears only for tracks
        uploaded with a Lap Manager assigned, and the reference setup is the{" "}
        <strong>MapExample049.unity</strong> scene. If your track is meant
        for timed laps or leaderboards, set this up before your first
        upload; if it is a relaxed practice layout, you can skip it.
      </p>
      <ol>
        <li>Create the manager from <strong>GameObject → FR Legend → Lap Manager</strong>. Keep its rotation at 0 and its scale at 1.</li>
        <li>Click <strong>Add Zone</strong> in the Inspector for every checkpoint. The direct children, in Hierarchy order, are the lap order.</li>
        <li>Place each zone so its blue Z axis points in the driving direction; only crossings in that direction count.</li>
        <li>Remember that zone 0 is the start line. With Same Start Finish on, it is also the finish; with it off, the last zone is the finish.</li>
        <li>Assign the Lap Manager to <strong>RaceManager → Lap Manager</strong>. Build and Upload fails if a Lap Manager exists but is not assigned, or if its setup is invalid.</li>
      </ol>
      <p>
        Do not deactivate a zone you no longer want; remove it from the node
        instead. The Default Visual option shows the built-in translucent
        gate and number sign in the game, so untick it only when your map
        has its own gate art. Version 0.4.9 also added lap timing support
        when previewing draft custom maps, which makes checking your zones
        in the draft test much easier than it used to be.
      </p>

      <h2>Step 5: Create the map in UGC Map Manager</h2>
      <p>
        When the scene is ready, open the manager from the Unity menu at{" "}
        <strong>Tools → UGC Map Manager</strong> and log in. If you have not
        created any maps yet, the list will be empty, and that is expected.
        If your open scene is not linked to an existing map, click{" "}
        <strong>Create New Map</strong> and the map editing window opens
        automatically.
      </p>
      <p>
        Two saving rules catch people out here. After editing text fields,
        click <strong>Save</strong> to apply the changes, while image changes
        are saved automatically when you select a new image. When the
        details are right, click <strong>Build &amp; Upload</strong> to build
        the scene and upload the map files to the server as a draft.
      </p>

      <h2>Step 6: Test the draft in My Drafts</h2>
      <p>
        Uploading is not publishing. The documentation is explicit that you
        must test the uploaded map before publishing it, and the test
        happens on your phone, in the real game, where performance and
        spawn problems actually show up.
      </p>
      <ol>
        <li>Open FR Legends on your mobile device.</li>
        <li>Go to <strong>Custom Tracks → My Drafts</strong>.</li>
        <li>Select your uploaded track to open its details page.</li>
        <li>Tap <strong>Preview</strong> and drive the full layout.</li>
      </ol>
      <p>
        Drive it like a stranger, not like its creator. Check that the car
        spawns facing the right way, that walls stop you where they should,
        that the ground behaves like ground everywhere, and that no corner
        is invisible until you are already in it. If you added lap timing,
        cross every checkpoint in order and confirm the lap registers. If
        anything is wrong, fix it in the Unity scene and click Build &amp;
        Upload again to update the draft, then preview it again.
      </p>

      <h2>Step 7: Publish and go through review</h2>
      <p>
        Once the draft passes your own testing, return to the manager window
        and click <strong>Publish</strong> to submit the track. Publishing
        sends the track into the review process, where it awaits approval
        by the FR Legends team. Only after it passes review and is approved
        does it become available in the game for all players to download and
        play.
      </p>
      <p>
        You may need to click <strong>Refresh List</strong> in the UGC Map
        Manager to see the updated review status. Two management rules are
        worth knowing before you need them: you can delete a map at any time
        if it has not been published or is not under review, but removing a
        published map means contacting the FR Legends team. And if a map has
        already been published, click <strong>Create Version</strong> first
        to generate a new version before making changes or uploading updated
        files.
      </p>

      <h2>Common problems and what they usually mean</h2>
      <div className="table-wrap">
        <table>
          <caption>Custom track creator problems and likely causes</caption>
          <thead>
            <tr>
              <th scope="col">Problem</th>
              <th scope="col">Check first</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Build &amp; Upload fails with a lap timing error</td>
              <td>A Lap Manager exists but is not assigned to RaceManager, or its zone setup is invalid.</td>
            </tr>
            <tr>
              <td>The bundle is over the 10MB limit</td>
              <td>Simplify meshes, reuse prefabs for repeated objects, compress textures and remove unused assets.</td>
            </tr>
            <tr>
              <td>Cars spawn in the wrong place or facing a wall</td>
              <td>Your Online Locators: reposition them on clear, flat ground for all 1 to 12 spawn positions.</td>
            </tr>
            <tr>
              <td>The ground or walls behave strangely in the draft</td>
              <td>Layers: ground on Ground, walls on Wall, everything else on Default.</td>
            </tr>
            <tr>
              <td>No Lap Timing toggle in the game</td>
              <td>The track was uploaded without an assigned Lap Manager, so timing was never built in.</td>
            </tr>
            <tr>
              <td>You cannot update a published map</td>
              <td>Click Create Version in the manager before editing or uploading new files.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If the problem is on the player side instead — a published map that
        will not load, preview or appear in a session — work through our{" "}
        <Link href="/fr-legends-custom-maps-not-working/">
          custom maps troubleshooting guide
        </Link>{" "}
        before assuming the track itself is broken. And once your track is
        live, the{" "}
        <Link href="/fr-legends-multiplayer-with-friends/">
          multiplayer with friends guide
        </Link>{" "}
        explains how to get other players into a session on it.
      </p>

      <h2>Tips for tracks other players actually finish</h2>
      <ul>
        <li><strong>Make the route readable.</strong> A driver seeing your track for the first time should always know where the road goes next.</li>
        <li><strong>Vary the rhythm.</strong> Alternate fast, flowing sections with one or two technical corners instead of repeating the same turn.</li>
        <li><strong>Leave recovery room.</strong> A small mistake should cost time, not end the run against a wall.</li>
        <li><strong>Test with a modest car.</strong> If the layout only works in a high-power build, most players will struggle on it.</li>
        <li><strong>Protect performance.</strong> A smooth track with simple scenery gets played more than a beautiful one that stutters.</li>
        <li><strong>Name and present it clearly.</strong> The title and image in the manager are what players judge before they ever preview the course.</li>
      </ul>
      <p>
        Finally, respect the five-map account limit by treating your first
        track as a learning project. Build it, test it honestly in My
        Drafts, publish it, and use what players do on it to design the
        second one. That loop — build, upload, test, fix, publish — is the
        whole craft, and every stage of it is in your control.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Can I create a track inside the FR Legends app?</h3>
      <p>
        No. Creation happens on a computer in Unity 2022.3.x with the
        official creator project. The app is where you test drafts in My
        Drafts and where players download the approved result.
      </p>
      <h3>How many custom tracks can I publish?</h3>
      <p>
        The default maximum is five maps per account. The documentation says
        to contact the FR Legends team if you need more than that.
      </p>
      <h3>What is the maximum size of a custom track?</h3>
      <p>
        The final built asset bundle is limited to 10MB. If yours is larger,
        optimise meshes and textures, reuse prefabs for repeated objects and
        remove unused assets.
      </p>
      <h3>Does publishing make my track available immediately?</h3>
      <p>
        No. Publishing submits the track for review by the FR Legends team.
        It becomes available to all players only after it passes review and
        is approved.
      </p>
      <h3>Can I update a track after it is published?</h3>
      <p>
        Yes, but click Create Version in the UGC Map Manager first to
        generate a new version before making changes or uploading updated
        files.
      </p>

      <p className="source-note">
        References:{" "}
        <a href="https://github.com/iiley/FRLMapModCreator" target="_blank" rel="noopener noreferrer">
          FR Legends Custom Track Creator documentation
        </a>
        ,{" "}
        <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">
          FR Legends on Google Play
        </a>{" "}
        and{" "}
        <a href="https://apps.apple.com/us/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer">
          App Store version history
        </a>
        .
      </p>
    </ArticlePage>
  );
}
