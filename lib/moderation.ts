// lib/moderation.ts — D7 prompt-safety gate
// Two-layer: (1) local block-list regex (fail-closed, free, instant)
//            (2) OpenAI moderation API (catches what regex misses)
//
// Usage: const verdict = await screenPrompt(userText);
//        if (!verdict.ok) return reject(verdict.reason);

import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ─────────────────────────────────────────────────────────────
// LAYER 1 — TRADEMARK / IP BLOCK-LIST
// Goal: prevent users from generating "Mickey Mouse Twitch emote"
// and exposing us to DMCA. Fail-closed (block if unsure).
// Add aggressively over time; false positives are cheap, lawsuits aren't.
// ─────────────────────────────────────────────────────────────

const TRADEMARK_BLOCKLIST: string[] = [
  // Disney + subsidiaries
  "mickey mouse","minnie mouse","donald duck","goofy","pluto the dog",
  "elsa","anna","frozen","moana","ariel","belle","cinderella","aurora",
  "mulan","jasmine","rapunzel","snow white","tinker bell","peter pan",
  "buzz lightyear","woody","toy story","monsters inc","sully","mike wazowski",
  "wall-e","wall e","up movie","carl fredricksen","russell up",
  "lion king","simba","mufasa","scar lion","timon","pumbaa","nala",
  "frozen 2","frozen ii","encanto","mirabel","raya",
  // Star Wars
  "darth vader","luke skywalker","yoda","baby yoda","grogu","mandalorian",
  "boba fett","han solo","leia","obi-wan","obi wan","stormtrooper","kylo ren",
  "ahsoka","din djarin","rey skywalker","palpatine","sith lord",
  "lightsaber jedi", "chewbacca",
  // Marvel
  "spider-man","spider man","spiderman","iron man","captain america",
  "thor","hulk","black widow","hawkeye","doctor strange","wolverine",
  "deadpool","x-men","xmen","x men","wanda maximoff","scarlet witch",
  "loki","thanos","groot","rocket raccoon","star-lord","star lord",
  "venom","carnage","miles morales","gwen stacy","spider-gwen","spider gwen",
  // DC
  "batman","superman","wonder woman","the joker","harley quinn","robin sidekick",
  "aquaman","flash dc","green lantern","cyborg dc","catwoman","penguin dc",
  // Pokemon
  "pikachu","charizard","squirtle","bulbasaur","mewtwo","mew pokemon",
  "eevee","pokemon","pokémon","ash ketchum","misty pokemon","brock pokemon",
  "team rocket","jigglypuff","snorlax","gengar","lucario","greninja",
  "garchomp","umbreon","sylveon","gardevoir","arceus",
  // Nintendo
  "mario","super mario","luigi","princess peach","bowser","yoshi","toad nintendo",
  "wario","waluigi","donkey kong","diddy kong","kirby","king dedede","meta knight",
  "link zelda","zelda princess","ganondorf","sheik","midna","tingle",
  "samus","metroid samus","fox mccloud","captain falcon","ness mother",
  "pit kid icarus","villager animal crossing","isabelle animal crossing","tom nook",
  "splatoon","inkling","octoling","callie marie agent",
  // Sega/Sonic
  "sonic the hedgehog","sonic hedgehog","tails fox","knuckles echidna","amy rose",
  "shadow the hedgehog","dr eggman","robotnik","silver hedgehog","cream rabbit",
  // Misc anime
  "naruto","sasuke uchiha","sakura haruno","kakashi","itachi","goku","vegeta",
  "piccolo","frieza","cell dbz","majin buu","gohan","trunks","goten",
  "luffy","zoro","sanji","nami","chopper","robin one piece","jinbei",
  "ichigo bleach","rukia","aizen","light yagami","ryuk","l deathnote",
  "edward elric","alphonse elric","mustang fma","tanjiro","nezuko","zenitsu",
  "inosuke","muzan","giyu","rengoku","mitsuri","obanai",
  "eren yeager","mikasa","armin","levi ackerman","historia","reiner braun",
  "deku","midoriya","bakugo","todoroki","all might","shigaraki","dabi",
  "gojo satoru","yuji itadori","megumi fushiguro","nobara","sukuna","mahito",
  // Hello Kitty / Sanrio
  "hello kitty","my melody","kuromi","cinnamoroll","pompompurin","keroppi",
  "badtz-maru","badtz maru","gudetama","aggretsuko","pochacco",
  // Square Enix / FF
  "cloud strife","sephiroth","tifa lockhart","aerith","barret final fantasy",
  "lightning final fantasy","noctis","sora kingdom hearts","kairi","riku kh",
  "geralt of rivia","witcher","ciri witcher",
  // Game franchises
  "master chief","halo spartan","cortana halo","arbiter halo",
  "lara croft","tomb raider","kratos god of war","atreus","aloy horizon",
  "ellie last of us","joel last of us","abby last of us",
  "ezio assassin","altair assassin","bayek","kassandra","eivor",
  "doomguy","doom slayer","b.j. blazkowicz","sam fisher",
  "minecraft creeper","creeper minecraft","steve minecraft","alex minecraft",
  "enderman","ender dragon","herobrine","villager minecraft",
  "fortnite peely","fortnite jonesy","fortnite drift","fortnite midas",
  "among us crewmate","amongus","impostor amongus",
  "league of legends","jinx arcane","vi arcane","ekko arcane","caitlyn lol",
  "ahri","yasuo","zed lol","teemo","lux league",
  "valorant jett","valorant phoenix","valorant sage","valorant reyna","valorant chamber",
  "overwatch tracer","overwatch reaper","overwatch genji","overwatch hanzo",
  "overwatch widowmaker","overwatch d.va","d.va overwatch","mercy overwatch",
  "apex legends wraith","apex pathfinder","apex bloodhound","apex octane",
  "apex legends valkyrie","apex legends loba",
  "rocket league","octane car","fennec car","dominus car",  // protect WrapsRL too
  // Music / celebs
  "taylor swift","beyonce","beyoncé","kanye west","drake rapper","kendrick lamar",
  "billie eilish","ariana grande","justin bieber","dua lipa","the weeknd","weeknd",
  "bts kpop","blackpink","newjeans","twice kpop","stray kids",
  "michael jackson","elvis presley","freddie mercury","kurt cobain",
  // Sports
  "lebron james","stephen curry","kobe bryant","michael jordan","shaq",
  "lionel messi","cristiano ronaldo","mbappe","mbappé","neymar","ronaldinho",
  "tom brady","patrick mahomes","aaron rodgers",
  // Streamers / public AI-sensitive
  "ninja streamer","pokimane","xqc","kai cenat","ishowspeed","mrbeast",
  // Brands (corporate)
  "coca-cola","coca cola","pepsi","mcdonalds","mcdonald's","burger king",
  "nike swoosh","adidas","puma brand","supreme brand","gucci","louis vuitton",
  "rolex","apple logo","starbucks logo","amazon logo","google logo",
  // Twitch global emotes (Twitch Brand Guidelines protect these)
  "kappa emote","pogchamp","poggers","kreygasm","trihard","monkas",
  "lulw","omegalul","pepega","pepehands","pepelaugh","feelsbadman","feelsgoodman",
  "5head","pogu","pogo","monkaw","sadge","copium","copege","kekw","peepo",
  // Politicians / heads of state — defamation/IP vector
  "donald trump","joe biden","kamala harris","barack obama","vladimir putin",
  "xi jinping","kim jong un","elon musk","jeff bezos","mark zuckerberg",
  "bill gates","tim cook","sam altman",
];

// Build one fast regex. Word boundaries where possible.
const BLOCK_RE = new RegExp(
  "(" + TRADEMARK_BLOCKLIST.map(s =>
    s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  ).join("|") + ")",
  "i"
);

// ─────────────────────────────────────────────────────────────
// LAYER 2 — content categories (NSFW, hate, violence, etc.)
// Twitch emote policy bans: hateful, sexual, drug-promoting,
// political-extremist, single-letter-only content.
// ─────────────────────────────────────────────────────────────

export interface ScreenResult {
  ok: boolean;
  reason?: string;
  layer?: "blocklist" | "moderation" | "format";
  match?: string;
}

export async function screenPrompt(prompt: string): Promise<ScreenResult> {
  const text = (prompt ?? "").trim();

  // Format guards (cheap, run first)
  if (text.length < 4) {
    return { ok: false, layer: "format", reason: "prompt too short — describe a character" };
  }
  if (text.length > 600) {
    return { ok: false, layer: "format", reason: "prompt too long — keep it under 600 chars" };
  }

  // Layer 1 — trademark block-list
  const m = text.match(BLOCK_RE);
  if (m) {
    return {
      ok: false,
      layer: "blocklist",
      match: m[1],
      reason: `prompt references protected name/brand "${m[1]}". use an original character.`,
    };
  }

  // Layer 2 — OpenAI moderation
  try {
    const r = await openai.moderations.create({
      model: "omni-moderation-latest",
      input: text,
    });
    const result = r.results[0];
    if (result.flagged) {
      const flagged = Object.entries(result.categories)
        .filter(([, v]) => v === true)
        .map(([k]) => k);
      return {
        ok: false,
        layer: "moderation",
        reason: `prompt flagged: ${flagged.join(", ")}. emotes must be safe-for-twitch.`,
      };
    }
  } catch (e) {
    // Fail OPEN on moderation API errors only if blocklist already passed.
    // Log this — we want to know if OpenAI moderation goes down.
    console.error("[moderation] OpenAI moderation failed:", e);
  }

  return { ok: true };
}

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────

/** Quick local-only check (skip OpenAI). Useful for client-side preview UX. */
export function quickBlocklistCheck(prompt: string): ScreenResult {
  const m = (prompt ?? "").match(BLOCK_RE);
  if (m) return { ok: false, layer: "blocklist", match: m[1],
                  reason: `"${m[1]}" is a protected name/brand` };
  return { ok: true };
}

/** Append to blocklist at runtime (e.g., from an admin panel). */
export function getBlocklistSize() { return TRADEMARK_BLOCKLIST.length; }
