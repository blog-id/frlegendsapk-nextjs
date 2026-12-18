import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-livery-editor-tutorial");

export default function FrLegendsLiveryEditorTutorialPage() {
  return (
    <ArticlePage slug="fr-legends-livery-editor-tutorial">
      <ProseImage
        src="/assets/images/fr-legends-livery-editor-tutorial-design-custom-livery-from-scratch.jpg"
        alt="FR Legends livery editor tutorial illustration of a white drift coupe with teal, black and orange custom livery layers and color panels"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        The FR Legends livery editor rewards a plan. A design built layer by
        layer — base paint first, large shapes second, small details and text
        last — looks deliberate from every angle, while a design built by
        adding random decals usually looks busy from one angle and empty from
        the rest. This tutorial walks through the full process from a blank
        car to a saved, shareable custom livery.
      </p>

      <h2>How the FR Legends livery editor works</h2>
      <p>
        Every livery is a stack of layers placed on one specific car. Each
        layer is a shape, graphic or piece of text with its own position,
        size, rotation and color, and layers higher in the stack draw over
        the layers below them. That single idea explains almost everything
        in the editor: if a stripe disappears behind a door graphic, the
        stripe is simply lower in the stack.
      </p>
      <p>
        A complete design also has two separate parts. The body editor
        covers the paint and graphics on the car itself, while the window or
        glass editor covers banners, stickers and graphics on the glass.
        You design, save and share those two parts separately, which is why
        shared designs come as a body code and a window code — our explainer
        on{" "}
        <Link href="/how-fr-legends-livery-codes-work/">
          how FR Legends livery codes work
        </Link>{" "}
        covers what those codes store.
      </p>
      <p>
        Because layers sit on a specific body, a livery belongs to the car
        it was designed on. The same shapes pasted onto a different car land
        in the wrong places, because the panels, wheel arches and window
        line are all different. Choose your car first and design for that
        car from the start.
      </p>

      <h2>Before you start: plan the design on paper first</h2>
      <p>
        Five minutes of planning saves an hour of dragging shapes around.
        Decide these four things before you open the editor, and the rest of
        the build becomes a sequence of small, easy decisions.
      </p>
      <ul>
        <li><strong>The car.</strong> Pick the exact car you drive most, because the design will only fit that body correctly.</li>
        <li><strong>The base color.</strong> One main paint color that covers most of the car and sets the mood of the design.</li>
        <li><strong>Two accent colors.</strong> A strong secondary color for the large shapes and a third color used sparingly for outlines and details.</li>
        <li><strong>The main graphic idea.</strong> One clear theme — diagonal stripes, a two-tone split, a large door number, a flowing side graphic — instead of five competing ideas.</li>
      </ul>
      <p>
        If you need inspiration before committing, browse the designs in our{" "}
        <Link href="/fr-legends-livery-codes/">FR Legends livery codes library</Link>{" "}
        and the{" "}
        <Link href="/best-anime-jdm-livery-codes/">anime and JDM livery ideas</Link>{" "}
        collection. Study how the good ones use a limited palette and one big
        shape, then close them and build your own version rather than copying
        a design layer for layer.
      </p>

      <h2>Step 1: Open the editor on the right car</h2>
      <ol>
        <li>Open FR Legends and go to the <strong>Garage</strong>.</li>
        <li>Select the car you planned the design for.</li>
        <li>Open the customization options for that car and tap the <strong>paint / livery editor</strong> option.</li>
        <li>Start with the <strong>body</strong> editor. The glass design comes later, once the body looks right.</li>
      </ol>
      <p>
        Work on a design slot you are willing to overwrite. If the car
        already wears a livery you like, do not start editing over it until
        you have exported its code as a backup, because layer edits are hard
        to undo once you have made dozens of them. A blank or throwaway slot
        is the safe place to learn.
      </p>

      <h2>Step 2: Set the base paint</h2>
      <p>
        The base color is the foundation every layer sits on, so set it
        before you add a single shape. A light base such as white or silver
        makes dark graphics read clearly and suits classic two-tone designs.
        A dark base such as black, deep blue or dark green makes bright
        accents glow, but thin dark details will vanish into it.
      </p>
      <p>
        Think about contrast, not just favorite colors. Your large shapes
        need to stand out against the base at a distance, in motion, and in
        a multiplayer lobby where other players see your car small. If the
        base and the main accent are similar in brightness, the design will
        look muddy no matter how good the shapes are.
      </p>
      <h3>Pick a palette you will actually stick to</h3>
      <div className="table-wrap">
        <table>
          <caption>Simple livery color palettes that work in the editor</caption>
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">Base</th>
              <th scope="col">Main accent</th>
              <th scope="col">Detail color</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Classic two-tone</td>
              <td>White</td>
              <td>Black</td>
              <td>Red</td>
            </tr>
            <tr>
              <td>Modern drift team</td>
              <td>White or silver</td>
              <td>Teal or cyan</td>
              <td>Orange</td>
            </tr>
            <tr>
              <td>Night street</td>
              <td>Black or dark blue</td>
              <td>White</td>
              <td>Red or gold</td>
            </tr>
            <tr>
              <td>Retro motorsport</td>
              <td>Cream or light grey</td>
              <td>Deep blue</td>
              <td>Red</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Three colors is a guideline, not a rule, but every extra color has
        to earn its place. When a design looks wrong, the cause is usually
        too many unrelated colors rather than bad shapes. Removing one color
        fixes more liveries than adding another decal ever will.
      </p>

      <h2>Step 3: Add the large shapes first</h2>
      <p>
        Build from the biggest elements down. Add the large side graphic,
        the main stripes or the two-tone split before anything small,
        because those shapes decide the character of the car. Small details
        added early only get covered, moved or deleted later.
      </p>
      <ol>
        <li>Add a large shape layer and scale it up to cover the door and rear quarter area.</li>
        <li>Rotate it so its angle follows the car: rising toward the rear usually looks fast, while a level shape looks calm and classic.</li>
        <li>Set its color to your main accent and check the contrast against the base paint.</li>
        <li>Add a second, thinner shape in your detail color along one edge of the first to create an outline or pinstripe effect.</li>
        <li>Rotate the car and view the design from the front three-quarter and rear three-quarter before continuing.</li>
      </ol>
      <p>
        Expect shapes to stretch and bend as they cross curved panels,
        wheel arches and panel gaps. That is normal in a layer editor, and
        it is why you should judge placement on the 3D car, not on the flat
        shape. A graphic that looks perfect from the side can fold strangely
        over the rear fender, so check every large shape from at least three
        angles.
      </p>
      <h3>Keep the design readable at a distance</h3>
      <p>
        Shrink your view of the car until it is small on screen. If you can
        still tell what the design is doing — one bold sweep, a clear
        two-tone split, a big number — the layout works. If it turns into
        noise, the shapes are too small or too numerous, and simplifying now
        is far easier than simplifying after the details go on.
      </p>

      <ProseImage
        src="/assets/images/fr-legends-livery-editor-tutorial-body-and-window-layers.jpg"
        alt="FR Legends livery editor tutorial illustration of a blue drift coupe with white and red body graphics and separate window banner layers"
        width={1200}
        height={675}
        caption="Body graphics and window graphics are designed in separate editors, then combined on the finished car."
      />

      <h2>Step 4: Mirror the design to the other side</h2>
      <p>
        Most liveries are symmetrical: the same graphic appears on both
        sides of the car. Design one side completely first, then use the
        editor&apos;s copy and mirror or flip tools to carry the finished
        layers to the other side instead of rebuilding them by hand.
        Rebuilding by hand almost guarantees two sides that nearly match,
        which looks worse than a design that is honestly asymmetrical.
      </p>
      <p>
        Text needs special care after mirroring. A mirrored word reads
        backwards, so check every text and number layer on the second side
        and flip it back if needed. Numbers usually survive mirroring
        better than words, but even a number can look wrong if its shape is
        directional, so look at both sides before you move on.
      </p>
      <p>
        Deliberate asymmetry is also a valid style, especially on the hood
        and roof where both sides are visible at once. The rule is simply
        that asymmetry should look chosen. If one side has a graphic the
        other lacks, make the difference obvious and balanced rather than
        accidental.
      </p>

      <h2>Step 5: Add medium details and the door number</h2>
      <p>
        With the large shapes mirrored, add the medium layer of the design:
        a door number, smaller stripes on the front fender, a graphic on
        the hood, or a contrasting panel on the rear. These elements sit
        above the large shapes in the stack, so add them after the shapes
        they overlap.
      </p>
      <ul>
        <li><strong>Door number:</strong> one large number reads better than a cluster of small stickers. Give it a contrasting outline or backing shape so it stays readable over the side graphic.</li>
        <li><strong>Hood graphic:</strong> keep it aligned with the car&apos;s center line or deliberately offset; a nearly-centered graphic looks like a mistake.</li>
        <li><strong>Front and rear:</strong> add at least one element to the front bumper area and the rear, or the car will look finished only from the side.</li>
        <li><strong>Roof:</strong> a simple stripe or plain base color both work, but decide on purpose rather than forgetting the roof exists.</li>
      </ul>
      <p>
        Watch the layer order as you go. If a detail disappears, it is
        probably underneath a larger shape; move it up in the stack instead
        of adding a second copy. Duplicate hidden layers waste your layer
        budget and make later edits confusing, because you end up moving
        the copy you can see while the hidden one stays behind.
      </p>

      <h2>Step 6: Add text last</h2>
      <p>
        Text is the finishing layer, not the foundation. Add your team name,
        a short word along the side skirt, or small lettering on the rear
        quarter only after the shapes are final, because text placement
        depends on the empty space the shapes leave behind. Keep words
        short: two to four letters at large size read better in motion than
        a full sentence at small size.
      </p>
      <p>
        Choose a text color with maximum contrast against whatever is
        directly behind the letters, which may be your accent shape rather
        than the base paint. White text on a teal shape and black text on
        white paint can both be right on the same car. Check the mirrored
        side again after adding text, since backwards lettering is the most
        common finishing mistake in the whole editor.
      </p>

      <h2>Step 7: Design the windows separately</h2>
      <p>
        Switch to the window or glass editor once the body is done. A
        simple banner strip across the top of the windshield, in your main
        accent or detail color, ties the glass into the body design. Small
        stickers in a rear side window and a matching rear-window graphic
        complete the look without blocking the glass completely.
      </p>
      <p>
        Keep the window design simpler than the body design. The glass area
        is small, curved and dark, so bold shapes and one short word work
        while fine detail disappears. Match at least one window color to
        the body palette so the two halves read as one design instead of
        two unrelated projects.
      </p>
      <p>
        Remember that the window design saves and shares separately from
        the body. If you later export the livery to share it, you need both
        parts, and anyone applying your design has to import each part into
        its own editor. A finished body with plain glass is a complete
        livery; a great window design on an unfinished body is not, which is
        why the body always comes first in this tutorial.
      </p>

      <h2>Step 8: Check the whole car, then save and apply</h2>
      <p>
        Before saving, walk around the car slowly. View both sides, the
        front, the rear, and a high angle that shows the hood and roof
        together. Look specifically for backwards text, shapes folding over
        arches, graphics cut off by panel edges, and any panel you forgot.
      </p>
      <ol>
        <li>Fix alignment and layer-order problems while you are still in the editor.</li>
        <li>Save the design to its livery slot.</li>
        <li>Apply or use the livery on the car, and check any in-game cost the game shows you before confirming.</li>
        <li>Take the car into a practice session and look at it in motion and in replay-style camera angles, not only in the garage.</li>
      </ol>
      <p>
        A livery that reads well while drifting is the real goal. If the
        design disappears at speed, increase the size or contrast of the
        main shape rather than adding more small decals. One bold change
        beats ten tiny ones, and it keeps the layer count — and the cost of
        applying complex designs — under control.
      </p>

      <h2>Step 9: Export and back up your livery code</h2>
      <p>
        Once the design is saved, export it from the editor and store the
        code somewhere safe outside the game, such as a notes app. Export
        the body and window parts separately and label each one with the car
        it belongs to. That backup lets you restore the design after an
        accidental edit, move it to a fresh save, or share it with other
        players.
      </p>
      <p>
        When you share a design, always include the car name and a
        screenshot alongside both codes. A code without a car name forces
        other players to guess, and a design pasted onto the wrong car
        looks broken even though the code is fine. If you want ready-made
        designs to study or apply while you learn, start from our{" "}
        <Link href="/fr-legends-livery-codes/">livery codes library</Link>{" "}
        and then edit an applied design to see how its layers are stacked.
      </p>

      <h2>Common livery editor problems and fixes</h2>
      <div className="table-wrap">
        <table>
          <caption>Common FR Legends livery editor problems and likely causes</caption>
          <thead>
            <tr>
              <th scope="col">Problem</th>
              <th scope="col">Likely cause and fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A shape or decal has disappeared</td>
              <td>It is underneath a larger layer. Move it up in the layer stack instead of adding a duplicate.</td>
            </tr>
            <tr>
              <td>Text reads backwards on one side</td>
              <td>The layer was mirrored with the rest of the design. Flip that text layer back on the second side.</td>
            </tr>
            <tr>
              <td>The design looks scrambled on another car</td>
              <td>Liveries are built for one specific body. Apply the design to the car it was made for.</td>
            </tr>
            <tr>
              <td>Graphics fold or stretch over the fenders</td>
              <td>The shape crosses a curved panel or wheel arch. Shrink it, move it, or rotate the car and judge it in 3D.</td>
            </tr>
            <tr>
              <td>The windows are plain after importing a design</td>
              <td>The window part is separate. Import the window code into the glass editor as its own step.</td>
            </tr>
            <tr>
              <td>The design looks busy and unreadable</td>
              <td>Too many small shapes or colors. Remove elements until one main graphic reads clearly at a distance.</td>
            </tr>
            <tr>
              <td>You cannot add more layers</td>
              <td>Complex designs need more layers than simple ones. Delete hidden duplicates first, and check what the editor offers before paying for anything.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Most editor frustration comes from layer order and mirroring, not
        from a lack of artistic skill. Slow down at those two steps and the
        rest of the process is straightforward. Save and export backups at
        each major stage, and no single mistake can destroy an evening of
        work.
      </p>

      <h2>Design habits that make liveries look professional</h2>
      <ul>
        <li><strong>Limit the palette.</strong> A base color, one main accent and one detail color cover almost every strong design.</li>
        <li><strong>Build big to small.</strong> Large shapes first, medium details second, text and tiny stickers last.</li>
        <li><strong>Follow the body lines.</strong> Angles that rise toward the rear and shapes that respect the wheel arches look intentional.</li>
        <li><strong>Leave breathing room.</strong> Empty base paint around a graphic makes the graphic stronger, not weaker.</li>
        <li><strong>Check every angle.</strong> Sides, front, rear, roof and a small distant view before you call it finished.</li>
        <li><strong>Back up with codes.</strong> Export body and window codes, label them with the car, and store them outside the game.</li>
      </ul>
      <p>
        Your first livery will teach you more than any tutorial can, so
        finish one simple design completely instead of abandoning three
        complex ones. A clean two-tone with one bold side graphic and a
        window banner, saved and exported properly, is a real result. The
        next design can be braver, because you will know exactly which step
        each effect belongs to.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Can I design a livery for a car I do not own yet?</h3>
      <p>
        Design on a car in your garage, because the editor works on that
        specific body. If you plan to buy a car later, wait and design on
        the real body rather than building on a substitute and hoping the
        shapes transfer.
      </p>
      <h3>Why does my livery need two codes?</h3>
      <p>
        The body design and the window design are separate editors with
        separate layer stacks. Exporting and importing therefore happens in
        two parts: a body code for the paint and graphics, and a window
        code for the glass.
      </p>
      <h3>How do I make both sides of the car match?</h3>
      <p>
        Finish one side, then copy and mirror those layers to the other
        side with the editor tools. Afterwards, check text and numbers on
        the mirrored side and flip any lettering that reads backwards.
      </p>
      <h3>Why did my decal disappear behind another graphic?</h3>
      <p>
        Layer order decides what draws on top. Move the missing layer up in
        the stack until it sits above the shape covering it, instead of
        adding a second copy of the same decal.
      </p>
      <h3>Can I edit a livery I imported from a code?</h3>
      <p>
        Yes. Once applied, an imported design is a normal layered livery on
        that car, so you can open it in the editor, move layers, change
        colors and make it your own. Export a backup of the original code
        first if you might want it back.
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
        <Link href="/how-fr-legends-livery-codes-work/">how livery codes work</Link>{" "}
        and{" "}
        <Link href="/best-anime-jdm-livery-codes/">anime and JDM livery ideas</Link>
        . The illustrations on this page are original artwork, not in-game
        screenshots.
      </p>
    </ArticlePage>
  );
}
