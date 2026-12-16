import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-multiplayer-with-friends");

export default function FrLegendsMultiplayerWithFriendsPage() {
  return (
    <ArticlePage slug="fr-legends-multiplayer-with-friends">
      <ProseImage
        src="/assets/images/fr-legends-mobile-drift-gameplay-screen.jpg"
        alt="FR Legends drift gameplay displayed on a mobile screen"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        FR Legends multiplayer lets you take your driving online and share a
        session with other players. You can join an available public room or
        arrange a private session with friends. This guide covers the room
        workflow, what the host should prepare, how to use a collected custom
        track and what to check when a friend cannot join.
      </p>

      <h2>Before you start</h2>
      <ul>
        <li>Install FR Legends from the official app store and check for an available update.</li>
        <li>Make sure each player has a working internet connection.</li>
        <li>Agree on a server or region if the game offers that choice.</li>
        <li>Decide which track and session style you want to play.</li>
        <li>If you plan to use a community map, ask everyone to collect it before the room starts.</li>
      </ul>
      <p>
        Multiplayer depends on real-time communication between devices. A
        stable connection is more important than having the highest graphics
        settings. If one player's connection is unreliable, cars may appear
        to stutter or update position late even when the game itself runs
        smoothly.
      </p>

      <h2>Public rooms and private rooms</h2>
      <p>
        A public room is useful when you want to join a session that is
        already available. Open Multiplayer, review the room list and select
        a session with space available. Pay attention to the displayed track,
        room details and player count before joining.
      </p>
      <p>
        A private room is better when you want to play with a specific group.
        The host creates the room and shares the room details shown by the
        game. Depending on the current interface, that may include a room
        name and a code or password. Friends should use the exact details
        provided by the host rather than an older message or screenshot.
      </p>

      <h2>How to create a room for friends</h2>
      <ol>
        <li>Open FR Legends and choose <strong>Multiplayer</strong> from the game-mode screen.</li>
        <li>Open the room-creation option shown in the multiplayer interface.</li>
        <li>Choose the room settings that are available in your version, then create the room.</li>
        <li>Share the current room name and any code or password required to join.</li>
        <li>Wait for your friends to enter and confirm that everyone is in the same session.</li>
        <li>Choose the track and session options, then start when the group is ready.</li>
      </ol>
      <p>
        Menu wording and room controls can change between versions. Follow
        the labels displayed in your installed game; do not assume every
        version has a separate invite button or uses the same field names.
      </p>

      <h2>How to join a friend's room</h2>
      <ol>
        <li>Ask the host to create the room first and remain inside it.</li>
        <li>Open Multiplayer on your device.</li>
        <li>Use the room browser or join option shown in your version.</li>
        <li>Enter or select the exact room details that the host shared.</li>
        <li>Check the room name and track before confirming that you have joined.</li>
        <li>Wait for the host to start the session.</li>
      </ol>
      <p>
        If the room does not appear, refresh the room list and ask the host
        whether the session is still open. A room that has ended or been
        recreated may no longer accept the old details.
      </p>

      <h2>Choose a session style</h2>
      <div className="table-wrap">
        <table>
          <caption>Ways to use a multiplayer room</caption>
          <thead><tr><th scope="col">Session idea</th><th scope="col">What to do</th><th scope="col">Good for</th></tr></thead>
          <tbody>
            <tr><td>Practice tandem spacing</td><td>Take turns following at a comfortable distance and focus on smooth inputs.</td><td>Learning to follow another player without contact.</td></tr>
            <tr><td>Lead-and-chase battles</td><td>Agree on who leads first, then swap roles for the next run.</td><td>Comparing line choice, proximity and consistency.</td></tr>
            <tr><td>Open practice session</td><td>Use a familiar, wide course and leave room between cars.</td><td>Testing builds and learning a track together.</td></tr>
            <tr><td>Custom-map session</td><td>Have every player collect the same course, then select it in the room's track list.</td><td>Exploring a community-built layout together.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How to use a custom map with friends</h2>
      <p>
        If the host wants to drive a community-created map, ask every player
        to open Custom Tracks and use Collect on that same map before joining.
        The host can then select the custom-track category in the room's
        track selector, if the chosen session supports that map.
      </p>
      <p>
        Do not rely on a map thumbnail alone. Share the exact title and check
        that each player can preview or select the same course. If one person
        cannot load it, switch to a built-in track first and troubleshoot the
        custom map separately.
      </p>
      <p>
        Read <Link href="/fr-legends-custom-maps-guide/">how to find, save and play FR Legends custom maps</Link>
        for the full collection process.
      </p>

      <h2>Tips for smoother multiplayer drifting</h2>
      <ul>
        <li>Use a reliable Wi-Fi or mobile-data connection and avoid large downloads while playing.</li>
        <li>Choose a nearby region or server when the game offers the choice.</li>
        <li>Start on a track both drivers know instead of learning a narrow course at full speed.</li>
        <li>Leave space during the first runs and agree on which car will lead.</li>
        <li>Use moderate power until you can keep a consistent line beside another car.</li>
        <li>If movement appears delayed, check ping and network quality before changing graphics settings.</li>
      </ul>

      <h2>Common multiplayer problems</h2>
      <h3>My friend's room is not visible</h3>
      <p>Ask the host to confirm the room is still open, then refresh your room list. Check that you are looking at the same server or region if that choice is available.</p>
      <h3>The room details do not work</h3>
      <p>Request the current details again. The host may have closed and recreated the room, which can make an old room name or code invalid.</p>
      <h3>I joined, but the cars keep jumping or stuttering</h3>
      <p>Check both players' connections. Test another network if possible, stop background downloads and try a nearby server where available. Network delay can look different from low frame rate.</p>
      <h3>One player cannot load the selected custom map</h3>
      <p>Have that player collect and preview the map first. If it still fails, use a built-in track for the room and troubleshoot the custom map separately.</p>
      <h3>The session is not starting</h3>
      <p>Check whether all players have completed the ready step shown in the room, whether the host has selected a track and whether the room is still active.</p>

      <h2>Frequently asked questions</h2>
      <h3>Can I play only with friends?</h3>
      <p>Private rooms are intended for sessions shared with selected players. The host should share the current room details with the group.</p>
      <h3>Do all players need the same custom map?</h3>
      <p>Yes. Anyone joining a room that uses a community map should collect that same map and confirm it is available on their device first.</p>
      <h3>Does multiplayer need internet?</h3>
      <p>Yes. Multiplayer is an online mode, so a working internet connection is required.</p>

      <p>
        Want to improve before joining a room? Start with the
        <Link href="/how-to-drift-in-fr-legends/"> beginner drifting guide</Link>
        and the <Link href="/fr-legends-battle-mode-guide/">Battle Mode guide</Link>.
      </p>
      <p className="source-note">
        References: <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">FR Legends official Google Play listing</a>
        and the <a href="https://apps.apple.com/us/app/fr-legends/id1435740083" target="_blank" rel="noopener noreferrer">official App Store listing</a>.
      </p>
    </ArticlePage>
  );
}
