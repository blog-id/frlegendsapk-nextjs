import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import ProseImage from "@/components/ProseImage";
import { articleMetadata } from "@/lib/articles";

export const metadata: Metadata = articleMetadata("how-to-earn-cash-and-gold-in-fr-legends");

export default function HowToEarnCashAndGoldInFrLegendsPage() {
  return (
    <ArticlePage slug="how-to-earn-cash-and-gold-in-fr-legends">
      <ProseImage
        src="/assets/images/fr-legends-in-game-car-shop-screen.jpg"
        alt="FR Legends in-game car shop screen showing available cars and purchase options"
        width={1200}
        height={675}
        priority
      />
      <p className="lede">
        FR Legends uses two main currencies: cash for much of your garage and
        upgrade progression, and Gold for selected premium items. They are
        earned and spent differently. This guide explains the legitimate
        in-game routes, how to build a repeatable cash routine and how to avoid
        wasting currency on upgrades you do not need yet.
      </p>

      <h2>Cash and Gold are not the same</h2>
      <div className="table-wrap">
        <table>
          <caption>FR Legends currencies at a glance</caption>
          <thead><tr><th scope="col">Currency</th><th scope="col">How players obtain it</th><th scope="col">Typical use</th></tr></thead>
          <tbody>
            <tr><td>Cash</td><td>Rewards from scored driving sessions.</td><td>Cars, parts, upgrades, track access and repairs where priced in cash.</td></tr>
            <tr><td>Gold</td><td>Rewarded video ads where offered, or optional in-game bundles.</td><td>Selected premium cars and certain high-tier upgrade purchases.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Check the current shop price before spending. A purchase that uses
        Gold is not interchangeable with a cash purchase, and regular scored
        driving should not be assumed to award Gold.
      </p>

      <h2>How to earn cash from driving</h2>
      <p>
        Cash is tied to your scored runs. The practical way to improve income
        is to make your runs more consistent, choose a difficulty you can
        handle and avoid damage that reduces what you keep after a session.
      </p>

      <h3>1. Use Practice to learn before trying to earn</h3>
      <p>
        Practice is where you can learn the layout without worrying about
        earning a payout. Start on the easier Drift Park routes, such as A,
        B or C. Work on hitting the intended line, keeping a controlled angle
        and finishing a run without unnecessary wall contact.
      </p>
      <p>
        Use the <Link href="/how-to-drift-in-fr-legends/">drifting fundamentals guide</Link>
        to build a simple practice routine. Do not increase power just because
        the car feels slow; first check whether your entries and throttle
        control are consistent.
      </p>

      <h3>2. Move to Solo Run when your line is reliable</h3>
      <p>
        Solo Run lets you focus on your own driving without following an AI
        opponent. It is a useful way to turn the skills you practiced into
        scored sessions. Choose a course you know well and aim for clean,
        repeatable runs rather than one risky high-score attempt.
      </p>

      <h3>3. Use Battle when you can handle lead and chase</h3>
      <p>
        Battle can pay more than an easier solo session, but it also asks for
        better control. Your run is judged against an AI opponent and your
        result depends on more than simply holding maximum angle. In a chase
        run, proximity and the ability to follow the leader matter. Contact
        and missed sections can turn an otherwise good run into a poor one.
      </p>
      <p>
        Start with a difficulty you can complete cleanly. Increase the
        opponent's difficulty gradually as your car and technique improve.
        A slightly lower reward from a clean run can be better than repeatedly
        crashing while trying to beat a level that is too difficult.
      </p>

      <h2>A practical cash-earning routine</h2>
      <ol>
        <li>Use Practice on Drift Park to rehearse the corners that cause mistakes.</li>
        <li>Run Solo on a familiar course and focus on a complete, controlled line.</li>
        <li>Move to Battle when you can manage both lead and chase without frequent contact.</li>
        <li>Increase difficulty one step at a time, not all at once.</li>
        <li>Compare the reward with any repair costs before deciding whether a setup or track is worth repeating.</li>
      </ol>

      <h2>What affects your scored result?</h2>
      <p>
        Drift score is influenced by factors such as angle and speed, while
        tandem chase runs also reward how closely you follow the lead car.
        The course and selected difficulty change the challenge. That is why
        there is no single cash amount that every player should expect from
        every run.
      </p>
      <ul>
        <li><strong>Line:</strong> follow the intended route and pass the scoring markers.</li>
        <li><strong>Angle:</strong> maintain a controlled drift rather than forcing a large angle that makes you lose the line.</li>
        <li><strong>Speed:</strong> carry enough speed for the course without arriving too fast to control.</li>
        <li><strong>Proximity:</strong> in chase, stay close enough to follow the leader without contact.</li>
        <li><strong>Clean driving:</strong> avoid wall impacts and spins that interrupt the run and create repair costs.</li>
      </ul>

      <h2>How to earn Gold</h2>
      <p>
        The documented in-game routes for Gold are rewarded video ads when
        they are available and optional bundles in the shop. The number of
        ads or offers shown can vary, so use the reward option displayed in
        your own game rather than relying on a fixed daily quota from an old
        guide.
      </p>
      <ol>
        <li>Open the game's Gold or shop area.</li>
        <li>Look for a rewarded-video option and read the amount shown before watching.</li>
        <li>If no ad is available, check again later or use the other options displayed in the official shop.</li>
        <li>Only purchase a bundle if you actually want it and have checked the price shown by your app store.</li>
      </ol>
      <p>
        Gold is deliberately more limited than cash. Decide what you want to
        save for before spending it on a premium item.
      </p>

      <h2>How to spend cash wisely</h2>
      <ul>
        <li><strong>Keep one car reliable:</strong> build a car you can use for practice and scored sessions before buying several vehicles.</li>
        <li><strong>Upgrade with a purpose:</strong> choose power, differential, tires or suspension changes to solve a driving problem you can identify.</li>
        <li><strong>Budget for repairs:</strong> repeated collisions can consume the benefit of a high-risk run.</li>
        <li><strong>Buy tracks selectively:</strong> choose a course that helps you practice or score consistently rather than purchasing every venue immediately.</li>
        <li><strong>Compare before buying:</strong> check the price and effect of a part in the garage instead of assuming the most expensive option is the best first upgrade.</li>
      </ul>
      <p>
        Our <Link href="/how-to-build-the-perfect-drift-car/">drift-car build guide</Link>
        explains upgrade order, while the
        <Link href="/fr-legends-best-drift-settings-tuning-guide/"> tuning guide</Link>
        covers how setup changes can affect handling.
      </p>

      <h2>What to avoid</h2>
      <p>
        Do not give your account details to a site or person promising free
        currency. Avoid apps, surveys or files that claim to add cash or Gold
        to your game. They are not an official reward route and can put your
        account or device at risk. Use the game's own reward and shop screens.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Does Practice pay cash?</h3>
      <p>Practice is for learning the track and your car. Use scored modes such as Solo Run or Battle when your goal is to earn cash.</p>
      <h3>Does Battle pay more than Solo Run?</h3>
      <p>Community gameplay references describe Battle as the higher-payout route, but the amount depends on your run and difficulty. Compare actual results in your game.</p>
      <h3>Can I earn Gold from ordinary scored runs?</h3>
      <p>Do not assume so. The documented Gold routes are rewarded videos when offered and optional shop bundles.</p>
      <h3>What is the best track for beginners?</h3>
      <p>Start by learning Drift Park routes. They offer room to practice basic control before moving to more demanding venues.</p>

      <p>
        For a complete overview of Practice, Solo Run, Battle and other
        sessions, read <Link href="/fr-legends-game-modes-explained/">all FR Legends game modes explained</Link>.
      </p>
      <p className="source-note">
        References: <a href="https://play.google.com/store/apps/details?id=com.fengiiley.frlegends" target="_blank" rel="noopener noreferrer">FR Legends official Google Play listing</a>
        and the game's in-app currency and reward options. Availability and offer values may vary by account and region.
      </p>
    </ArticlePage>
  );
}
