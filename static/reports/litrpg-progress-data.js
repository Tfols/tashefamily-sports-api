/* =====================================================================
   LITRPG SERIES PROGRESS - DATA FILE

   This is the only file that needs editing when a book is bought,
   started, finished, or a print date is announced. The page
   (litrpg-progress.html) reads it and draws everything. Counts, group
   headings and the "Next" column are all COMPUTED from this data. Never
   type them in by hand.

   Keep this a plain .js file (not JSON): a <script src> tag works when
   the page is opened straight from disk and when served from the site.

   ---------------------------------------------------------------------
   TOP LEVEL
     asOf        'YYYY-MM-DD'  date this data was last checked. Shown in
                               the "Data as of" stamp. Bump it on every edit.
     started     [ series ]    series with at least one volume read
     unstarted   [ series ]    owned, nothing read yet (shown as the
                               secondary group). To promote a series,
                               move its block from `unstarted` to `started`.
     toBuy       [ entry ]     optional. Purchase list shown as the last
                               section, headed "To buy". PUBLIC PAGE: an
                               entry holds only the fields below. No prices,
                               store links, ISBNs, stock notes, publishers,
                               commentary or local paths. The page shows
                               out-now entries first (including any whose
                               date has passed), then upcoming ones by
                               release date. If the list is missing or empty,
                               the section is not drawn.
     radar       [ entry ]     optional. Books identified but not yet decided
                               on (not excluded, not bought, not on `toBuy`).
                               Shown below "To buy", headed "On the radar".
                               Same public-page rules and entry fields as
                               `toBuy`, same sort order. When Tom decides,
                               move the entry to `toBuy` (to buy it) or
                               delete it (not interested). If the list is
                               missing or empty, the section is not drawn.

   TO-BUY / RADAR ENTRY FIELDS  (one book per line; both lists use these)
     series      optional  series name, exactly as shown above
     n           required with series  book number, as text: '2'
     title       optional  book title, shown in italics after the number.
                           For a standalone book leave series and n out and
                           give only title.
     date        optional  'YYYY-MM-DD' release date. Leave it out for a
                           book that is out now (shown as "Out now"). A date
                           of today or earlier also shows "Out now" by itself,
                           so there is no need to remove it on release day.

   SERIES FIELDS
     name        required  series title
     author      required  author (add the publisher after a dot if useful)
     note        optional  one short caption shown under the author
     complete    optional  true if the series is finished; adds "complete"
     openEnded   optional  true if the list of volumes is NOT the whole
                           series (nothing announced past the last one).
                           Adds a dashed "+" cell and a "nothing announced
                           past vol N" line. The page never invents a total.
     volumes     required  list of volumes, in reading order

   VOLUME FIELDS  (one volume per line)
     n           required  label on the cell, as text: '1', '2.5', '1-2'
     state       required  one of the values below
     date        optional  'YYYY-MM-DD'. Only with state 'announced'.
                           Leave it out if the date is not announced.
     side        optional  true = side story (dog-eared corner)
     span        optional  2 = one printed book that covers two original
                           volumes (draws a double-width cell and counts
                           as 2 volumes in the total)
     unreleased  optional  true = not published in ANY format yet (only
                           announced). Left out of the "released" count.
     title       optional  book title (hover text and screen readers)
     note        optional  extra hover text

   STATES  (a volume has exactly one)
     'digital'    not in print (ebook / web serial only)
     'announced'  print edition announced, not out yet (add date: if known)
     'print'      in print, not bought
     'bought'     bought, not started
     'reading'    bought, reading now
     'read'       bought and read
     'unknown'    unconfirmed. Drawn as a dashed "?", never counted.

   HOW TO UPDATE
     Bought a volume that is in print:   state: 'print'   ->  'bought'
     Started reading it:                 state: 'bought'  ->  'reading'
     Finished it:                        state: 'reading' ->  'read'
     Print date announced:               state: 'digital' ->  'announced',
                                         and add  date: '2027-01-31'
     Announced book comes out:           state: 'announced' -> 'print'
                                         (remove date; remove unreleased
                                         if it had it)
     A new volume appears in a series:   add one line to that series'
                                         volumes list.
     Add a book to buy:                  add one line to `toBuy`.
     Bought it (or it was a mistake):    delete its line from `toBuy`. Then
                                         mark it 'bought' in its series
                                         block (or add the volume there).
     A to-buy book's date changes:       edit its date:. Once the date has
                                         passed it shows "Out now" on its
                                         own; no edit needed.
     Add a radar book:                   add one line to `radar`.
     Tom decides on a radar book:        move its line from `radar` to
                                         `toBuy`, or delete it from `radar`.
     Then change asOf at the top to today's date.

   Mind the commas: every line in a list ends with a comma. If the page
   shows a red "data problem" box at the top, the message names the
   series and volume to fix.
   ===================================================================== */

window.LITRPG_PROGRESS = {

  asOf: '2027-01-02',

  /* ------------------------------------------------------------------
     STARTED
     ------------------------------------------------------------------ */
  started: [

    {
      name: 'Dungeon Crawler Carl',
      author: 'Matt Dinniman',
      note: 'Book 9 is being split into two published books, 9 and 10. No dates yet. Owns the Book 1 Deluxe Edition (Nov 2026).',
      volumes: [
        { n: '1',  state: 'read' },
        { n: '2',  state: 'read' },
        { n: '3',  state: 'read' },
        { n: '4',  state: 'read' },
        { n: '5',  state: 'read' },
        { n: '6',  state: 'read' },
        { n: '7',  state: 'read' },
        { n: '8',  state: 'read' },
        { n: '9',  state: 'announced', unreleased: true },
        { n: '10', state: 'announced', unreleased: true }
      ]
    },

    {
      name: 'He Who Fights With Monsters',
      author: 'Shirtaloon',
      volumes: [
        { n: '1',  state: 'read' },
        { n: '2',  state: 'read' },
        { n: '3',  state: 'read', title: 'Hero', note: 'Released Nov 17, 2026.' },
        { n: '4',  state: 'announced', date: '2027-02-09' },
        { n: '5',  state: 'announced', date: '2027-04-20' },
        { n: '6',  state: 'digital' },
        { n: '7',  state: 'digital' },
        { n: '8',  state: 'digital' },
        { n: '9',  state: 'digital' },
        { n: '10', state: 'digital' },
        { n: '11', state: 'digital' },
        { n: '12', state: 'digital' },
        { n: '13', state: 'digital' }
      ]
    },

    {
      name: 'Heretical Fishing',
      author: 'Haylock Jobson',
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'read' },
        { n: '3', state: 'read' },
        { n: '4', state: 'read' },
        { n: '5', state: 'read' },
        { n: '6', state: 'unknown', note: 'Listings exist, but this volume is not confirmed as out. Not counted.' }
      ]
    },

    {
      name: 'The Wandering Inn',
      author: 'pirateaba · HarperCollins print edition',
      note: 'The web serial runs to 10 volumes and is ongoing. HarperCollins splits each web Book into 2 print volumes.',
      openEnded: true,
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'read' },
        { n: '3', state: 'read' },
        { n: '4', state: 'read', title: 'Immortal Games', note: 'Released Nov 10, 2026.' }
      ]
    },

    {
      name: 'Rune Seeker',
      author: 'J.M. Clarke & C.J. Thompson',
      complete: true,
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'announced', date: '2027-05-04' },
        { n: '3', state: 'digital' },
        { n: '4', state: 'digital' },
        { n: '5', state: 'digital' },
        { n: '6', state: 'digital' },
        { n: '7', state: 'digital' },
        { n: '8', state: 'digital' }
      ]
    },

    {
      name: 'Awaken Online',
      author: 'Travis Bagwell',
      note: '15 titles. Dog-eared corners are side stories.',
      volumes: [
        { n: '1',   state: 'read',      title: 'Catharsis' },
        { n: '2',   state: 'announced', title: 'Precipice', date: '2027-05-18' },
        { n: '2.5', state: 'digital',   title: 'Retribution', side: true },
        { n: '3',   state: 'digital',   title: 'Evolution' },
        { n: '3.5', state: 'digital',   title: 'Apathy', side: true },
        { n: '4',   state: 'digital',   title: 'Dominion' },
        { n: '4.5', state: 'digital',   title: 'Unity', side: true },
        { n: '5',   state: 'digital',   title: 'Ember' },
        { n: '6',   state: 'digital',   title: 'Flame' },
        { n: '7',   state: 'digital',   title: 'Inferno' },
        { n: '8',   state: 'digital',   title: 'Hellion' },
        /* Sources disagree on whether Happy is a side story. Following the
           agreed order, it is treated as a main volume. */
        { n: '9',   state: 'digital',   title: 'Happy' },
        { n: '10',  state: 'digital',   title: 'Armageddon' },
        { n: '11',  state: 'digital',   title: 'Timeless' },
        { n: '12',  state: 'digital',   title: 'Crucible' }
      ]
    },

    {
      name: "Jake's Magical Market",
      author: 'J.R. Mathews',
      complete: true,
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'announced', date: '2027-05-25' },
        { n: '3', state: 'digital' }
      ]
    },

    {
      name: 'Rise of Mankind',
      author: 'Jez Cajiao',
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'announced', date: '2027-07-27' },
        { n: '3', state: 'digital' },
        { n: '4', state: 'digital' },
        { n: '5', state: 'digital' },
        { n: '6', state: 'digital' },
        { n: '7', state: 'digital' },
        { n: '8', state: 'digital' }
      ]
    },

    {
      name: 'Battle Mage Farmer',
      author: 'Seth Ring',
      complete: true,
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'announced', title: 'Germination', date: '2027-05-04' },
        { n: '3', state: 'digital' },
        { n: '4', state: 'digital' },
        { n: '5', state: 'digital' },
        { n: '6', state: 'digital' },
        { n: '7', state: 'digital' },
        { n: '8', state: 'digital' },
        { n: '9', state: 'digital' }
      ]
    },

    {
      name: 'Mage Errant',
      author: 'John Bierce',
      note: 'The Vault hardcover Book 1 combines original volumes 1 and 2. The original run is 7 volumes.',
      complete: true,
      volumes: [
        { n: '1-2', state: 'read', span: 2, note: 'Vault hardcover Book 1 = original volumes 1 and 2' },
        { n: '3',   state: 'digital' },
        { n: '4',   state: 'digital' },
        { n: '5',   state: 'digital' },
        { n: '6',   state: 'digital' },
        { n: '7',   state: 'digital' }
      ]
    },

    {
      name: 'The Divine Dungeon',
      author: 'Dakota Krout',
      complete: true,
      volumes: [
        { n: '1', state: 'read' },
        { n: '2', state: 'read' },
        { n: '3', state: 'read' },
        { n: '4', state: 'read' },
        { n: '5', state: 'read' }
      ]
    },

    {
      name: 'The Sigilist',
      author: 'Django Wexler · Orbit',
      note: 'Orbit. Planned as a trilogy.',
      openEnded: true,
      volumes: [
        { n: '1', state: 'read', note: 'The Only Way Out Is Up — Orbit trade paperback, released Sep 29, 2026' },
        { n: '2', state: 'announced', title: 'There Are No Rules', date: '2027-07-13', unreleased: true }
      ]
    },

    {
      name: 'Azarinth Healer',
      author: 'Rhaegar · Aethon Vault',
      openEnded: true,
      volumes: [
        { n: '1', state: 'read', note: 'Released Oct 27, 2026.' },
        { n: '2', state: 'announced', date: '2027-06-22' }
      ]
    },

    {
      name: 'New Life as a Max Level Archmage',
      author: 'ArcaneCadence · Aethon Vault',
      openEnded: true,
      volumes: [
        { n: '1', state: 'read', note: 'Released Nov 10, 2026.' }
      ]
    },

    {
      name: 'Shadow Slave',
      author: 'GuiltyThree · Aethon Vault',
      openEnded: true,
      volumes: [
        { n: '1', state: 'read',      title: 'Child of Shadows', note: 'Released Nov 10, 2026.' },
        { n: '2', state: 'announced', date: '2027-02-16' },
        { n: '3', state: 'announced', date: '2027-04-27' },
        { n: '4', state: 'announced', title: 'Chainbreaker', date: '2027-06-08' },
        { n: '5', state: 'announced', title: 'Dread Night', date: '2027-08-03' }
      ]
    },

    {
      name: 'Fall of Radiance',
      author: 'Blake Arthur Peel · Aethon Vault',
      openEnded: true,
      volumes: [
        { n: '1', state: 'read',      title: "Ranger's Oath" },
        { n: '2', state: 'announced', date: '2027-03-02', title: 'Doom Bringers' }
      ]
    },

    {
      name: 'Cradle',
      author: 'Will Wight',
      complete: true,
      volumes: [
        { n: '1',  state: 'read', title: 'Unsouled' },
        { n: '2',  state: 'reading', title: 'Soulsmith' },
        { n: '3',  state: 'bought' },
        { n: '4',  state: 'print' },
        { n: '5',  state: 'print' },
        { n: '6',  state: 'print' },
        { n: '7',  state: 'print' },
        { n: '8',  state: 'print' },
        { n: '9',  state: 'print' },
        { n: '10', state: 'print' },
        { n: '11', state: 'print' },
        { n: '12', state: 'print' }
      ]
    }

  ],

  /* ------------------------------------------------------------------
     OWNED, NOT YET STARTED
     ------------------------------------------------------------------ */
  unstarted: [

    {
      name: 'Beware of Chicken',
      author: 'Casualfarmer · Podium',
      volumes: [
        { n: '1', state: 'bought' },
        { n: '2', state: 'print' },
        { n: '3', state: 'print' },
        { n: '4', state: 'bought' },
        { n: '5', state: 'bought' },
        { n: '6', state: 'announced', date: '2027-06-22', unreleased: true }
      ]
    },

    {
      name: 'Apocalypse Parenting',
      author: 'Erin Ampersand',
      complete: true,
      volumes: [
        { n: '1', state: 'bought',    title: 'Time to Play' },
        { n: '2', state: 'announced', date: '2026-11-10' },
        { n: '3', state: 'announced', date: '2027-02-16' },
        { n: '4', state: 'announced', date: '2027-05-18' },
        { n: '5', state: 'announced', date: '2027-08-24' }
      ]
    },

    {
      name: 'A Thousand Li',
      author: 'Tao Wong · Ace',
      openEnded: true,
      volumes: [
        { n: '1', state: 'bought', title: 'The First Step' },
        { n: '2', state: 'bought', title: 'The First Stop' },
        { n: '3', state: 'bought', title: 'The First War' }
      ]
    }

  ],

  /* ------------------------------------------------------------------
     TO BUY
     ------------------------------------------------------------------ */
  toBuy: [
    { series: 'Beware of Chicken', n: '2' },
    { series: 'Beware of Chicken', n: '3' },
    { series: 'Bobiverse', n: '6', title: 'The Infinite Extent', date: '2027-01-05' },
    { series: 'He Who Fights With Monsters', n: '4', title: 'Home', date: '2027-02-09' },
    { series: 'Shadow Slave', n: '2', title: 'Demon of Change', date: '2027-02-16' },
    { series: 'Fall of Radiance', n: '2', title: 'Doom Bringers', date: '2027-03-02' },
    { title: 'Overworld', date: '2027-03-23' },
    { series: 'He Who Fights With Monsters', n: '5', date: '2027-04-20' },
    { series: 'Shadow Slave', n: '3', title: 'Prince of Nothing', date: '2027-04-27' },
    { series: 'Rune Seeker', n: '2', title: "Legacy of Ur'Thul", date: '2027-05-04' },
    { series: 'Battle Mage Farmer', n: '2', title: 'Germination', date: '2027-05-04' },
    { series: 'Awaken Online', n: '2', title: 'Precipice', date: '2027-05-18' },
    { series: "Jake's Magical Market", n: '2', title: 'A Trek Through Time', date: '2027-05-25' },
    { series: 'Backyard Starship', n: '2', title: 'Red Bounty', date: '2027-06-01' },
    { series: 'Shadow Slave', n: '4', title: 'Chainbreaker', date: '2027-06-08' },
    { series: 'Azarinth Healer', n: '2', date: '2027-06-22' },
    { series: 'The Sigilist', n: '2', title: 'There Are No Rules', date: '2027-07-13' },
    { series: 'Rise of Mankind', n: '2', title: 'Age of Bronze', date: '2027-07-27' },
    { series: 'Shadow Slave', n: '5', title: 'Dread Night', date: '2027-08-03' }
  ],

  /* ------------------------------------------------------------------
     ON THE RADAR
     ------------------------------------------------------------------ */
  radar: [
    { series: 'The Dark Profit Saga', n: '1', title: 'Orconomics' },
    { series: 'Completionist Chronicles', n: '1', title: 'Ritualist' },
    { series: 'Threadbare', n: '1' },
    { series: 'Mother of Learning', n: '1' },
    { series: 'Arcane Ascension', n: '1', title: 'Sufficiently Advanced Magic' },
    { series: 'The Primal Hunter', n: '1' },
    { series: 'New Era Online', n: '1', title: 'Life Reset' },
    { series: 'Ascend Online', n: '1', date: '2026-12-01' },
    { series: 'Unorthodox Farming', n: '1', title: 'Oh, Great! I Was Reincarnated as a Farmer', date: '2026-12-15' },
    { title: 'Operation Bounce House', date: '2027-01-26' },
    { series: 'Chance Encounter', n: '1', title: "World's Only Hero", date: '2027-02-02' },
    { series: 'Battleborne', n: '1', date: '2027-02-09' },
    { series: 'Guardian of Aster Fall', n: '1', title: 'Battlefield Reclaimer', date: '2027-02-23' },
    { series: 'Zenith of Sorcery', n: '1', date: '2027-03-09' },
    { series: 'Defiance of the Fall', n: '1', date: '2027-04-20' },
    { series: 'My Vampire System', n: '1', date: '2027-06-15' },
    { series: "A Soldier's Life", n: '1', date: '2027-06-29' },
    { series: 'So You Want To Be A Hero?', n: '1', date: '2027-07-06' }
  ]
};
