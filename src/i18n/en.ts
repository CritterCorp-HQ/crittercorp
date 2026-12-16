import type { Messages } from "./index.ts";

export const en: Messages = {
  site: {
    name: "CritterCorp",
    description: "Self-hosted web apps for you and the people you share them with. Open source.",
  },
  apps: {
    leeroy: "Leeroy",
    "budget-budget": "Budget Budget",
    cats: "CATS",
    hampster: "Hampster",
    orly: "Orly",
  },
  nav: {
    apps: "Apps",
    about: "About",
    github: "GitHub ↗",
    home: "Home",
    language: "Language",
  },
  home: {
    title: "CritterCorp – Serious software. Questionable management.",
    meta: "Self-hosted open-source apps for you and the people you share them with: tasks, budgets, bookmarks, media and news.",
    headline: ["Serious", "software.", "Questionable", "management."],
    sub: "Open-source apps for you and the people you share them with. Hosted on your own server.",
    cta: "Explore the apps",
    alt: "The CritterCorp office kitchen. The squirrel from Management stands on top of the headline and points sternly at the staff, who do not look up: Leeroy the chicken raises a mug with its beak open, the badger keeps a ledger, CATS sprawls in the red swivel chair with three bookmarks in one claw, the hamster raises a lecturing finger, and the owl stares aghast into a newspaper.",
    team: "Meet the team",
    platform: "What every app brings",
    intro:
      "All apps run on the same platform, so the basics work the same everywhere, in German and in English.",
    points: [
      {
        title: "Accounts with two-factor authentication",
        text: "Strong passwords, an optional second factor and management of your sessions.",
      },
      {
        title: "Shared workspaces",
        text: "Share your workspace with others, with roles. New people join by invitation only.",
      },
      {
        title: "One container, one database",
        text: "Every app needs only itself and PostgreSQL. You start updates from the System page, and it backs up the database first.",
      },
      {
        title: "Signed images",
        text: "Images are built and signed by CI (Sigstore). The updater installs only signed ones.",
      },
    ],
  },
  product: {
    cta: "Get {app}",
    heading: "Self-hosting is boring. On purpose.",
    text: '{app} needs one app, one PostgreSQL database and one "docker compose up". You start updates from the System page; {app} backs up the database first and installs only signed images.',
  },
  products: {
    leeroy: {
      title: "Leeroy – self-hosted task management | CritterCorp",
      meta: "Leeroy is self-hosted task management: areas, your own types and statuses, an intake without sign-in, a REST API and an MCP server. Open source.",
      summary: "Task management that does exactly what it should.",
      headline: ["Less meeting.", "More doing."],
      sub: "Self-hosted task management for teams that already got the point.",
      alt: "Leeroy dashes off in the middle of a meeting, leaving only loose papers behind. The squirrel from Management points sternly at the empty spot next to a flip chart.",
      features: [
        {
          heading: "A nest for every task.",
          text: "Organise work into areas and sub-areas, such as Homelab, House or Backup. Projects pull tasks from different areas together toward one goal without moving them out of their home.",
          alt: "Leeroy happily sorts coloured sticky notes into three woven nests while Hampster refuses to let go of one pink note.",
        },
        {
          heading: "Your rules, your workflow.",
          text: "Define your own work item types, statuses and weight scales. A quick fix and a major release get the different workflows they deserve. It works without setup, too: a new workspace comes with types, statuses and scales that are usable as they are.",
          alt: "Leeroy slams a big red stamp onto an egg in the nest, next to a clipboard with two ticked lines of different lengths. Management watches glumly from behind a potted plant.",
        },
        {
          heading: "No account? No problem.",
          text: "Collect requests through a public intake link without anyone signing in; they land in a status where members triage them. Connect your tools with the REST API and scoped tokens, or let your assistant work through the MCP server, within the same limits the token grants.",
          alt: "Paper planes sail through the window and Leeroy leaps after them with a butterfly net. CATS points one claw into the room from the window.",
        },
      ],
      portraitAlt:
        "Leeroy the chicken with a visor and red comb, beak wide open, enthusiastically holding a sticky note in one wing tip.",
      why: "Redmine and Jira need too much configuration, Plane needs too many resources for features nobody here uses, Vikunja can do too little, and Todoist insists on one methodology. Leeroy is one container plus PostgreSQL, works without configuring it first, and adapts where the process needs it. It is named after Leeroy Jenkins, who had a plan, sort of.",
      character:
        "This chicken hears the first actionable sentence and leaves to do it. The joke is how delighted Leeroy is to have a task.",
    },
    "budget-budget": {
      title: "Budget Budget – self-hosted envelope budgeting | CritterCorp",
      meta: "Budget Budget is self-hosted envelope budgeting: give every cent a job, import from your bank via Enable Banking, share budgets. Open source.",
      summary: "Envelope budgeting with automatic bank import.",
      headline: ["Every cent", "has a job."],
      sub: "A self-hosted envelope budgeting app that feels like a real product, not like a database with a form in front of it.",
      alt: "Management proudly hands the badger a receipt for twelve emergency croissants. The badger keeps his eyes closed and raises one eyebrow.",
      features: [
        {
          heading: "The budget comes first.",
          text: "The budget is the home screen: you assign every cent a job, move money between categories and set targets. Accounts and transactions support the budget, not the other way around.",
          alt: "The badger sorts coins into envelopes with small pictograms and eyes the last coin in his paw. Hampster hopefully pushes a record towards the next envelope.",
        },
        {
          heading: "The import runs itself.",
          text: "Budget Budget fetches transactions from your bank automatically through Enable Banking, free for your own linked accounts and without duplicates. You set it up, and renew it when bank access expires, in the app. If you like, monitor the import from outside with Healthchecks.",
          alt: "A conveyor belt delivers tidy receipts straight into the ledger while the badger sips tea with his eyes closed. A duplicate receipt that Management sneaks on gets flipped off by a small gate.",
        },
        {
          heading: "One budget, several heads.",
          text: "Invite others to your budget, with roles, and keep several accounts in it. Accounts do not have to be synced: manual accounts and transactions work too.",
          alt: "The badger and the hamster lean over the same ledger with pencils. Hampster has just written a very large number and the badger's eyes fly open for the first time.",
        },
      ],
      portraitAlt:
        "The Budget Budget badger in square glasses, eyes closed and one eyebrow raised, pencil poised over a ledger.",
      why: "YNAB got expensive and started making existing features worse; Firefly III can do everything, but it feels like writing into a database. Budget Budget aims for YNAB's ease of use with Firefly III's openness. It is in daily use.",
      character:
        "The badger has already assigned every cent a job. Amid the noise, a single raised eyebrow can carry the scene.",
    },
    cats: {
      title: "CATS – self-hosted bookmark manager | CritterCorp",
      meta: "CATS is a lightweight, self-hosted bookmark manager: save links from the app, a bookmarklet or a drop link, with tags and search. Open source.",
      summary: "Bookmarks: save fast, sort later, find again.",
      headline: ["Your bookmarks", "now belong to CATS."],
      sub: "A lightweight, self-hosted bookmark manager with a modern layout. One container plus PostgreSQL, nothing more.",
      alt: "Management offers CATS in her red swivel chair a note with a link, like a petition. CATS grants an audience with a single long glance, bookmarks fanned in her claw.",
      features: [
        {
          heading: "One move is enough.",
          text: "Save a link from the app or with a bookmarklet from your browser. CATS fetches the page's title, description, favicon and preview image, but never a copy of the page.",
          alt: "CATS flicks a new page card with a preview picture onto a wall of cards. In the corner Hampster hugs a laptop with far too many tabs open and looks guilty.",
        },
        {
          heading: "Drop it in, no sign-in.",
          text: "A secret, write-only drop link lets anyone who has it put links into the inbox without signing in, but never read anything. Handy on computers where your password manager is not at hand; a member approves each link before anything else happens with it.",
          alt: "Management pushes a note with a link through a mail slot in the office door while looking over his shoulder. On the other side CATS waits with a metal claw to check it.",
        },
        {
          heading: "Sorting can wait.",
          text: "Tags and categories bring order when you have time; search covers title, URL, description, notes and tags. Optionally, a language model behind an OpenAI-compatible API adds tags and suggests categories; without that connection, no data leaves the server.",
          alt: "CATS pulls exactly the right bookmark from a chaotic pile without looking, in front of colour-coded drawers. Leeroy digs through the same pile and finds only paper.",
        },
      ],
      portraitAlt:
        "CATS the cat with one narrow yellow eye and a red lens, fanning three bookmarks in a metal claw.",
      why: "The alternatives are either heavy (Karakeep brings a headless browser, a search engine and AI tagging) or not self-hosted (Raindrop.io). CATS, short for Collected Articles, Tabs & Sites, is one container plus PostgreSQL. It is private by default; you share it with a household or a small team through collections with roles and invitations.",
      character:
        "The captain treats a bookmark collection like a conquered galaxy. One slow glance is enough to send Management back into the corridor.",
    },
    hampster: {
      title: "Hampster – self-hosted media management | CritterCorp",
      meta: "Hampster is self-hosted media management for a household: capture books, films and records with your camera, plus a wishlist. Open source.",
      summary: "Catalogue books, films and records with your camera.",
      headline: ["Hoard", "with a system."],
      sub: "Self-hosted media management for a household: books, films, records and anything else that fits on a shelf.",
      alt: "Hampster corners Orly by a shelf, finger raised, a record under one arm, liner notes unrolling across the floor. In the background Leeroy edges towards the door.",
      features: [
        {
          heading: "Hold it up to the camera.",
          text: "Hold books, films and records up to the laptop camera one after the other; Hampster recognises the barcode and adds the item. Whatever needs a decision, such as no match or several matches, waits in a queue instead of stopping the next scan.",
          alt: "Hampster holds a book up to a laptop camera, a scan beam crossing the barcode. Behind it a film case, a record and a board game wait patiently in line while the badger raises an eyebrow.",
        },
        {
          heading: "Data comes from sources.",
          text: "Hampster fetches book data from external sources by ISBN. What you corrected by hand stays corrected, even when the source is asked again.",
          alt: "A pneumatic tube drops a filled-in catalogue card while a typewriter gathers dust under a cloth. Hampster covers a hand-corrected card with a protective paw.",
        },
        {
          heading: "The wishlist.",
          text: "The wishlist holds what you would like to have, with a priority, who wants it and a note. Once bought, it moves into the collection in one step.",
          alt: "Hampster faces a gap in the shelf with a scroll of hearts in one paw and a fresh parcel in front. The badger watches the parcel, ledger under his arm.",
        },
      ],
      portraitAlt:
        "Hampster the hamster with round cheeks and sharp glasses, finger raised mid-sentence, a record under one arm.",
      why: 'Discogs and Goodreads each cover one kind of media, CLZ needs one app and subscription per kind, and Delicious Library, which scanned with the laptop camera, is discontinued. Hampster is meant to be the self-hosted place for all of it: scan a collection, fetch data from sources, keep a wishlist. The name: "hamstern" is German for hoarding, and the Hampster Dance (1998) really did end up as a single.',
      character:
        "One polite question about a novel buys you a guided tour of Romanian synth-wave in 1993. The enthusiasm is genuine; the audience is optional.",
      note: "Planned: the current new and used value of your collection, and public showcases for whatever is for sale.",
    },
    orly: {
      title: "Orly – your private, self-hosted daily newspaper | CritterCorp",
      meta: "Orly is your private, self-hosted daily newspaper: feeds become editions in the morning and in the evening, by your rules. Open source.",
      summary: "Your private daily newspaper, morning and evening.",
      headline: ["A newspaper", "has an end."],
      sub: "Your private daily newspaper, self-hosted: one edition in the morning, one in the evening, by your rules.",
      alt: "Orly reads the morning edition with huge eyes, a mug steaming beside her, as a small correction slip floats down in front of her beak. From the next chair the badger raises an eyebrow.",
      features: [
        {
          heading: "Sources in, edition out.",
          text: "Orly reads your feeds (RSS, Atom, JSON Feed) and puts together an edition of everything new at fixed times, by default at 6:30 and 18:00, at any times you like, or on demand.",
          alt: "A split scene: at sunrise Orly startledly assembles a newspaper from many paper strips; at moonrise the same owl sits calmly with a cup of tea. Leeroy delightedly brings the next stack.",
        },
        {
          heading: "Your rules, your front page.",
          text: "Orly sorts by format (news, column, video essay, comic) and topic. You set how often a topic should appear, hide topics completely and set quotas: every new comic, at most one long column, at most half an hour of video. Whatever you set by hand beats automatic detection.",
          alt: "Orly slides levers on a small mixing board: all the comics go in, one long column, a stopwatch for video time, a sports pile goes into the bin. Hampster hauls in a second huge column and Orly shakes her head.",
        },
        {
          heading: "Yesterday stays yesterday.",
          text: "A finished edition is fixed: the archive shows every past edition unchanged. There is no unread counter, and whatever did not make it into an edition waits for the next one or is dropped. When a new edition is ready, Orly can send you a link, for example via ntfy.",
          alt: "Orly leans back with the folded paper, for once with calm eyes, next to a tidy stack of past editions. Management bursts in with an armful of new pages and Orly raises a paw: that is for tomorrow.",
        },
      ],
      portraitAlt:
        "Orly the owl with her head tipped back, huge yellow eyes and reading glasses sliding down the beak, with a newspaper and coffee.",
      why: "Feed readers show an endless stream with unread counters. A newspaper is chosen, has an end, and yesterday's paper stays yesterday's. Orly reads your sources and puts together editions by your rules. It is built while it is being used: decisions are made when use shows what is missing.",
      character:
        "Every morning edition catches this owl completely by surprise. By evening the feathers settle and the same wide eyes are alert.",
    },
  },
  about: {
    title: "About CritterCorp",
    meta: "CritterCorp is a suite of self-hosted web apps, built by Pascal Greilach for his own household and the people he shares them with.",
    headline: ["One person.", "Six colleagues."],
    intro:
      "CritterCorp is a suite of self-hosted web apps. Pascal Greilach built them on his own, for his own household and the people he shares them with.",
    alt: "Management stands proudly in front of five desks and points a thumb at himself. In the back is a lone desk with a mug and headphones, and the badger raises an eyebrow.",
    why: {
      heading: "Why self-hosted and open source",
      text: 'Every app runs on your own server. CritterCorp does not run a service for others: offering the apps as a hosted service is explicitly a non-goal. Several apps exist because the hosted alternatives got too expensive or cannot be self-hosted. To keep self-hosting unspectacular, all apps are built the same way: one "docker compose up", updates with a backup first, signed images. The source code is open.',
    },
    platform: {
      heading: "One platform for all",
      text: "All apps grow from the same template, the platform of Budget Budget. It brings accounts with strong passwords and an optional second factor, shared workspaces with roles and invitations, a Docker deployment of one container plus PostgreSQL, and a German and English interface. You install updates from the System page, with a database backup first; images are signed with Sigstore and the updater installs only signed ones. Each app calls the shared workspace something different: workspace in Leeroy, budget in Budget Budget, collection in CATS and Hampster, newspaper in Orly. Orly is a one-person newspaper; sharing is switched off there.",
    },
    cast: "The cast",
    castIntro: "Five apps, five faces, one management.",
    manager: "Management",
    managerAlt:
      "Portrait of the squirrel from Management with a furious brow, black tie and an outstretched finger.",
    managerText:
      "The squirrel schedules a check-in to find out why nobody has time to work. Everyone gets a lecture except CATS, who gets a tentative knock.",
    work: {
      heading: "How the work is organised",
      text: "CritterCorp plans itself with Leeroy. Every app has its own area there, and so does this website; projects pull work items from several areas toward one goal. That way the company shows on itself what the first app can do.",
    },
    contact: {
      heading: "Contact",
      beforeEmail: "Questions, praise, bugs: ",
      afterEmail: ". You find the source code on GitHub in the CritterCorp-HQ organisation.",
      link: "CritterCorp on GitHub",
    },
  },
  imprint: {
    bubble: "This is serious business.",
    alt: 'The squirrel from Management stands next to the headline with a raised finger and a furious brow and says: "This is serious business."',
    title: "Legal notice",
    provider: "Information pursuant to § 5 DDG (German Digital Services Act)",
    country: "Germany",
    contact: "Contact",
    email: "Email",
  },
  privacy: {
    bubble: "I wanted tracking. I was overruled.",
    alt: "The squirrel from Management grimly holds an empty cookie jar and an unused magnifying glass, a padlock on the wall behind him. CATS glances over from her chair.",
    title: "Privacy policy",
    controller: "Controller",
  },
  footer: {
    copyright: "© CritterCorp",
    imprint: "Legal notice",
    privacy: "Privacy",
    source: "Source code",
  },
};
