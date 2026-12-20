import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("fr-legends-engine-swaps-explained");

export default function FrLegendsEngineSwapsExplainedPage() {
  return (
    <ArticlePage slug="fr-legends-engine-swaps-explained">
      <ProseImage
        src="/assets/images/fr-legends-engine-swaps-explained-choosing-the-right-engine.svg"
        alt="FR Legends engine swaps explained diagram showing a drift car choosing between J, S20B, S20R and R25 engine options"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        Engine swaps in FR Legends are simpler than most guides make them
        sound, and also easier to waste money on. The game uses short engine
        codes such as J, S20B, S20R and R25, each engine only fits certain
        cars, and the strongest swap is not always the right first purchase.
        This guide explains what a swap actually changes, which engines fit
        which cars, and how to choose by budget, weight and driving style
        instead of chasing the biggest horsepower number.
      </p>

      <h2>FR Legends engine swaps at a glance</h2>
      <p>
        If you only remember three things, remember these. First, a swap
        changes power, weight and maximum RPM together, so it changes how
        the car feels, not just how fast it goes. Second, the J engine is
        the high-power endgame swap for most non-rotary cars, but it is
        expensive and its final upgrade levels need Gold. Third, rotary
        cars keep their rotary engines, so RX-7 builds are about tuning
        what the car already has.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Quick answers for choosing an FR Legends engine swap</caption>
          <thead>
            <tr>
              <th scope="col">Your situation</th>
              <th scope="col">Sensible direction</th>
              <th scope="col">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Beginner with little cash</td>
              <td>Upgrade the stock engine first</td>
              <td>Cheaper learning, no wasted swap money</td>
            </tr>
            <tr>
              <td>Silvia or Altezza owner</td>
              <td>S20R or S20B swap</td>
              <td>Real step up without J-engine cost</td>
            </tr>
            <tr>
              <td>Endgame build, cash saved</td>
              <td>J swap</td>
              <td>Highest power ceiling in normal play</td>
            </tr>
            <tr>
              <td>RX-7 FC or FD owner</td>
              <td>Tune the rotary</td>
              <td>No normal swap option for rotary cars</td>
            </tr>
            <tr>
              <td>Light car that already spins</td>
              <td>Fix grip and gearing first</td>
              <td>More power makes spinning worse</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Exact prices and figures can change between game versions, and some
        community-compiled numbers disagree with each other. Treat the
        numbers in this guide as planning figures, then confirm the price
        shown in your own garage before you commit your cash.
      </p>

      <h2>What an engine swap actually changes</h2>
      <p>
        An engine swap replaces the engine your car came with. In FR Legends
        that means a new starting power figure, a new engine weight and a
        new rev limit, plus a new set of upgrade levels to buy. A heavier,
        stronger engine can make a light car feel nose-heavy and eager to
        spin, while a lighter engine can keep the car balanced even with
        less power.
      </p>
      <p>
        This is why two cars with the same horsepower can drift very
        differently. Weight affects how the car transfers load in
        transitions, and the rev limit affects how long you can hold a gear
        through a corner. When you compare engines, compare all three
        numbers, not horsepower alone.
      </p>
      <h3>Swap versus upgrading the stock engine</h3>
      <p>
        Upgrading and swapping are different decisions. Upgrades raise the
        engine you already own through categories such as engine enhance,
        camshafts, transmission and ECU, with turbo kits adding a further
        jump on engines that support them. A swap throws that progress
        away and starts again on a different engine, so swapping early and
        swapping again later is one of the fastest ways to burn cash.
      </p>
      <p>
        The practical rule is simple. If you plan to keep the car and the
        stock engine has a low ceiling, save for the swap before buying
        deep upgrades. If you are still learning, upgrade the stock engine
        lightly, learn the car, and swap once you know the build direction.
        Our{" "}
        <Link href="/how-to-build-the-perfect-drift-car/">
          guide to building a balanced drift car
        </Link>{" "}
        covers where power fits in the overall upgrade order.
      </p>

      <h2>The engines you will actually see in the garage</h2>
      <p>
        FR Legends lists its engines by short codes, and each code belongs
        to specific cars. The table below uses community-compiled stock
        figures for the engines most players compare. Fully upgraded
        figures without a turbo kit are included to show the ceiling you
        are buying into, because the ceiling matters more than the
        starting number.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends engine stock figures and upgrade ceilings</caption>
          <thead>
            <tr>
              <th scope="col">Engine</th>
              <th scope="col">Type</th>
              <th scope="col">Stock power</th>
              <th scope="col">Stock weight</th>
              <th scope="col">Stock rev limit</th>
              <th scope="col">Max power, no turbo</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>C18</td><td>Straight-4</td><td>175 hp</td><td>120 kg</td><td>7,500 rpm</td><td>415 hp</td></tr>
            <tr><td>4G</td><td>Straight-4</td><td>197 hp</td><td>110 kg</td><td>7,500 rpm</td><td>437 hp</td></tr>
            <tr><td>SA14</td><td>Straight-4</td><td>197 hp</td><td>106 kg</td><td>7,500 rpm</td><td>437 hp</td></tr>
            <tr><td>S20R</td><td>Straight-4</td><td>202 hp</td><td>145 kg</td><td>7,500 rpm</td><td>442 hp</td></tr>
            <tr><td>S20B</td><td>Straight-4</td><td>220 hp</td><td>150 kg</td><td>7,000 rpm</td><td>460 hp</td></tr>
            <tr><td>F20</td><td>Flat-4</td><td>200 hp</td><td>177 kg</td><td>8,000 rpm</td><td>442 hp</td></tr>
            <tr><td>BB</td><td>Rotary</td><td>202 hp</td><td>153 kg</td><td>8,500 rpm</td><td>442 hp</td></tr>
            <tr><td>R25</td><td>Straight-6</td><td>220 hp</td><td>230 kg</td><td>7,500 rpm</td><td>460 hp</td></tr>
            <tr><td>J</td><td>Straight-6</td><td>275 hp</td><td>165 kg</td><td>7,500 rpm</td><td>515 hp</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Turbo kits raise the ceiling well beyond the no-turbo figures. With
        a turbo fitted, the J reaches about 717 hp, the FD rotary REW about
        715 hp and the FC rotary BB about 617 hp. Those are endgame
        numbers after full upgrades, not what you get the day you buy the
        engine, so budget for the whole build and not just the swap itself.
      </p>
      <ProseImage
        src="/assets/images/fr-legends-engine-swaps-explained-power-weight-and-rpm-comparison.svg"
        alt="FR Legends engine swaps explained chart comparing power, weight and rev limit for J, S20B, S20R and R25 engines"
        width={1200}
        height={675}
      />

      <h2>Which engine fits which car</h2>
      <p>
        Compatibility is the part fake guides get wrong. You cannot put any
        engine in any car, and lists promising famous real-world swaps that
        never appear in the garage menu will waste your time. The honest
        picture is narrower: most engines belong to one car or one family,
        the S20 engines move around the Silvia family and Altezza, and the
        J is the widely swappable one.
      </p>
      <div className="table-wrap">
        <table>
          <caption>FR Legends engine compatibility by car</caption>
          <thead>
            <tr>
              <th scope="col">Engine</th>
              <th scope="col">Cars</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>C18</td><td>S13, 180SX, Altezza</td><td>Stock in S13 and 180SX</td></tr>
            <tr><td>S20R</td><td>S13, S14, 180SX, Altezza</td><td>Stock in S14, lighter and revvier</td></tr>
            <tr><td>S20B</td><td>S13, S14, S15, 180SX, Altezza</td><td>Stock in S15, strongest stock four-cylinder</td></tr>
            <tr><td>R25</td><td>R32 two-door and four-door</td><td>Stock R32 engine, heavy straight-six</td></tr>
            <tr><td>BB</td><td>RX-7 FC only</td><td>Rotary, no normal swap in or out</td></tr>
            <tr><td>REW</td><td>RX-7 FD only</td><td>Rotary, tune it rather than replace it</td></tr>
            <tr><td>50</td><td>E36 only</td><td>BMW straight-six for the E36</td></tr>
            <tr><td>J</td><td>Most non-rotary cars</td><td>Stock in JZX100 Mark II and Chaser</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Other engines, such as the 4G in the AE86, the SA14 in the E30, the
        F20 in the GT86 and the BP in the Miata, are effectively the stock
        heart of their cars. For those cars the real choice is usually
        upgrade the stock engine or save for a J swap. Always check the
        engine menu for your specific car, because that screen is the final
        word on what fits.
      </p>

      <h2>The J engine: the endgame swap</h2>
      <p>
        The J is a straight-six based on the Toyota 1JZ, whatever other
        sites claim, and it is the most powerful engine you can build
        through normal play. It starts at 275 hp, weighs 165 kg, and with
        full upgrades and a turbo kit reaches the famous 717 hp ceiling.
        It comes stock in the JZX100 Mark II and Chaser and swaps into most
        non-rotary cars, from the S13 and AE86 to the R32 and E36.
      </p>
      <p>
        The catch is cost. The engine itself is listed around 16,000 cash,
        the most expensive starting point in the game, and the top upgrade
        level in each category costs Gold rather than cash. A finished J
        build is therefore a long-term project. Players who buy it early
        often end up with a powerful engine in an unfinished car and no
        cash left for tires, suspension or the upgrades that make the
        power usable.
      </p>
      <h3>When the J swap is worth it</h3>
      <ul>
        <li>You have one main car you plan to keep and finish.</li>
        <li>Your suspension, tires and gearing are already sorted.</li>
        <li>You have cash for the engine plus its upgrade levels.</li>
        <li>You accept spending some Gold on the final levels.</li>
        <li>You drive fast, open tracks where big power helps.</li>
      </ul>
      <p>
        If several of those are not true yet, the J can wait. A balanced
        400 hp car you can hold at angle will outscore a twitchy 700 hp car
        you keep spinning, especially while you are still building
        consistency. Power is the last multiplier, not the foundation.
      </p>

      <h2>S20B versus S20R: the Silvia family choice</h2>
      <p>
        For S13, S14, 180SX and Altezza owners, the realistic mid-game swap
        is one of the S20 engines, the game versions of the SR20 family.
        The S20B is the blacktop: 220 hp stock, 150 kg, a 7,000 rpm limit
        and a ceiling around 460 hp before turbo effects. The S20R is the
        redtop: 202 hp, 145 kg, a 7,500 rpm limit and a ceiling around
        442 hp.
      </p>
      <p>
        Read those numbers as personalities. The S20B gives stronger
        starting power and suits drivers who like torque and earlier
        shifts. The S20R gives up some power for less weight and more revs,
        which many drivers prefer on technical tracks where holding a gear
        matters. Neither is a mistake; the mistake is buying one, then
        immediately wishing you had saved for the J instead.
      </p>
      <p>
        Community price lists put the S20B around 6,400 cash and the S20R
        lower, in the region of 4,800 cash, but listings disagree, so check
        your garage. Either way, both cost far less than a J build, which
        makes them the sensible step for a first serious Silvia build. Pair
        the swap with the setup work in our{" "}
        <Link href="/fr-legends-best-drift-settings-tuning-guide/">
          drift settings and tuning guide
        </Link>{" "}
        so the extra power lands on a car that can use it.
      </p>

      <h2>R25, rotaries and the engines you keep</h2>
      <p>
        The R25 is the R32 stock straight-six, based on the RB25, with
        220 hp and a heavy 230 kg weight. That weight is the story: the R32
        feels planted and stable, but it will never feel light. R32 owners
        either build around that character or save for a J swap, which is
        both stronger and considerably lighter on paper.
      </p>
      <p>
        Rotary cars play by different rules. The RX-7 FC runs the BB rotary
        and the FD runs the REW, and neither takes a normal engine swap.
        That is not a dead end: fully built, the BB reaches about 617 hp
        and the REW about 715 hp with turbo, with high rev limits that suit
        the RX-7 character. If you love the rotary feel, spend on upgrades
        and setup with confidence instead of waiting for a swap that is not
        coming.
      </p>
      <p>
        The same logic applies to cars with a single stock engine identity,
        such as the E36 and its 50 straight-six. Before assuming a swap
        exists, open the engine menu for that exact car. If the menu only
        offers upgrades, your build path is upgrades, gearing and setup,
        and that path is perfectly capable of producing a fast car.
      </p>

      <h2>How to choose an engine for your build</h2>
      <ol>
        <li>
          <strong>Start from the car, not the engine.</strong> Open the
          engine menu and list what actually fits your chassis.
        </li>
        <li>
          <strong>Set the budget for the whole build.</strong> Include the
          swap, every upgrade level, a turbo kit and setup parts, not just
          the engine price.
        </li>
        <li>
          <strong>Compare weight and rev limit.</strong> Light cars reward
          light engines; technical tracks reward revs you can hold.
        </li>
        <li>
          <strong>Match power to your control.</strong> If you spin now,
          more power will not fix it. Sort grip and gearing first.
        </li>
        <li>
          <strong>Commit once.</strong> Pick the engine, finish it, and
          resist swapping again mid-build.
        </li>
      </ol>
      <p>
        Cash planning matters as much as engine choice. Our guide on{" "}
        <Link href="/how-to-earn-cash-and-gold-in-fr-legends/">
          earning cash and Gold in FR Legends
        </Link>{" "}
        explains how the two currencies differ, which matters because the J
        build eventually asks for both. Knowing the full cost before you
        start stops the classic trap of a half-built car and an empty
        wallet.
      </p>

      <h2>Tuning after a swap</h2>
      <p>
        A swap changes the car balance, so the old setup rarely survives
        untouched. Test the car before changing anything, then adjust one
        thing at a time on a track you know. Gearing is usually first: a
        stronger engine may need longer gears so you are not bouncing off
        the limiter mid-corner, while a revvier engine may want shorter
        gears to stay in its power band.
      </p>
      <ul>
        <li><strong>Spinning on throttle:</strong> lengthen gears slightly or add rear grip before blaming the engine.</li>
        <li><strong>Running out of revs:</strong> lengthen the final drive or shift earlier and carry more speed.</li>
        <li><strong>Sluggish transitions:</strong> check front grip and steering settings; engine weight may have changed the balance.</li>
        <li><strong>Wheelspin everywhere:</strong> the power has outgrown the tires, so upgrade grip before more power.</li>
      </ul>
      <p>
        Give the new engine several full runs before judging it. Your
        throttle timing was learned on the old power delivery, and the
        first session on a stronger engine always feels worse than the
        third. Judge by mistake patterns across runs, not by one dramatic
        spin.
      </p>

      <h2>Common engine swap mistakes</h2>
      <h3>Buying the biggest engine first</h3>
      <p>
        A high-power engine in a car with stock tires and suspension is a
        spinning machine. Build the chassis first, then add power the
        chassis can hold. This single ordering decision saves more cash
        than any other in the game.
      </p>
      <h3>Trusting fake swap lists</h3>
      <p>
        Many websites list famous engines that do not exist in FR Legends
        under those names, with invented horsepower figures to match. The
        game uses codes such as J, S20B, S20R, R25, BB and REW. If a guide
        cannot name the in-game code and the cars it fits, do not plan a
        build around it.
      </p>
      <h3>Forgetting the Gold at the top</h3>
      <p>
        J builds need Gold for the final upgrade levels, on top of a large
        cash total. Discovering that at 90 percent finished is painful.
        Decide before you start whether the finished build is worth the
        Gold to you, or whether a strong S20 or stock-engine build is the
        smarter stopping point.
      </p>
      <h3>Swapping a car you do not enjoy</h3>
      <p>
        An engine cannot fix a chassis you dislike driving. If the car
        feels wrong now, a swap usually makes a faster version of the same
        problem. Spend the money on a car you enjoy, then build that one
        properly; our{" "}
        <Link href="/best-beginner-car-in-fr-legends/">
          beginner car guide
        </Link>{" "}
        covers what to look for in a first serious chassis.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>What is the best engine swap in FR Legends?</h3>
      <p>
        For outright power in most non-rotary cars, the J engine, which
        reaches about 717 hp fully upgraded with a turbo kit. For value,
        the S20B and S20R swaps in the Silvia family and Altezza are the
        better mid-game step. The best swap is the one your budget can
        finish and your chassis can control.
      </p>
      <h3>Can you engine swap an RX-7 in FR Legends?</h3>
      <p>
        Not through normal play. The FC keeps its BB rotary and the FD
        keeps its REW rotary. Both upgrade to high power, about 617 hp and
        715 hp respectively with turbo, so rotary builds focus on upgrades
        and setup instead.
      </p>
      <h3>Is the J engine a 2JZ?</h3>
      <p>
        No. Community references identify the J as a straight-six based on
        the Toyota 1JZ. It comes stock in the JZX100 Mark II and Chaser
        and swaps into most non-rotary cars. Guides calling it a 2JZ with
        far higher horsepower are describing a different game or inventing
        numbers.
      </p>
      <h3>S20B or S20R: which should I buy?</h3>
      <p>
        Choose the S20B for stronger stock power and torque, and the S20R
        for less weight and a higher rev limit. On technical tracks many
        drivers prefer the S20R feel; on faster layouts the S20B strength
        helps. Check both prices in your garage before deciding.
      </p>
      <h3>Should I swap engines or upgrade the stock one?</h3>
      <p>
        Upgrade the stock engine while learning or when its ceiling suits
        your goals. Swap when you are keeping the car long term and the
        stock ceiling is the limit, and save for the full build cost
        first. Swapping repeatedly is the expensive option either way.
      </p>

      <p className="source-note">
        References: community-compiled engine statistics and compatibility
        data, checked against{" "}
        <a href="https://frlmods.com/wiki/statistics" target="_blank" rel="noopener noreferrer">
          FR Legends engine stats and tuning costs
        </a>{" "}
        and the{" "}
        <a href="https://frlmods.com/engines/j-engine" target="_blank" rel="noopener noreferrer">
          J engine guide
        </a>
        , plus our guides on{" "}
        <Link href="/how-to-build-the-perfect-drift-car/">building a balanced drift car</Link>{" "}
        and{" "}
        <Link href="/how-to-earn-cash-and-gold-in-fr-legends/">earning cash and Gold</Link>
        . Prices and figures can vary by game version, so confirm them in
        your garage. The illustrations on this page are original diagrams,
        not in-game screenshots.
      </p>
    </ArticlePage>
  );
}
