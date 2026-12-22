/**
 * omiovibe's own compact emoji set. Plain Unicode emoji, drawn by the device's
 * emoji font, so nothing to download and it all works offline.
 * Each line: "emoji keywords…", entries separated by "|".
 */
export interface EmojiItem {
  e: string;
  k: string;
}
export interface EmojiGroup {
  id: string;
  label: string;
  icon: string;
  items: EmojiItem[];
}

const parse = (raw: string): EmojiItem[] =>
  raw
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const [e, ...k] = s.split(' ');
      return { e, k: k.join(' ') };
    });

export const EMOJI_GROUPS: EmojiGroup[] = [
  {
    id: 'faces',
    label: 'Faces',
    icon: '😊',
    items: parse(`
😀 grin happy|😃 smile happy|😄 smile laugh|😁 beam grin|😆 laugh xd|😅 sweat nervous laugh|🤣 rofl rolling laugh|😂 joy tears laugh lol|🙂 slight smile|🙃 upside down silly|😉 wink|😊 blush smile|😇 angel innocent|🥰 love hearts adore|😍 heart eyes love|🤩 star struck wow|😘 kiss|😗 kiss|😚 kiss blush|😋 yum tasty|😛 tongue|😜 wink tongue crazy|🤪 zany crazy|😝 tongue squint|🤑 money rich|🤗 hug|🤭 giggle oops|🫢 gasp|🤫 shh quiet secret|🤔 think hmm|🫡 salute|🤐 zip mouth|🤨 raised brow sus|😐 neutral meh|😑 expressionless|😶 no mouth|🫥 dotted invisible|😏 smirk|😒 unamused|🙄 eye roll|😬 grimace awkward|😮‍💨 exhale sigh|🤥 lie|😌 relieved calm|😔 pensive sad|😪 sleepy|🤤 drool|😴 sleep zzz|😷 mask sick|🤒 sick fever|🤕 hurt|🤢 nausea gross|🤮 vomit|🥵 hot|🥶 cold freezing|🥴 woozy dizzy|😵 dizzy|🤯 mind blown|🤠 cowboy|🥳 party celebrate|🥸 disguise|😎 cool sunglasses|🤓 nerd geek|🧐 monocle curious|😕 confused|🫤 diagonal unsure|😟 worried|🙁 frown|😮 open mouth wow|😯 hushed|😲 astonished shocked|😳 flushed embarrassed|🥺 pleading puppy eyes|🥹 holding tears touched|😦 frown|😧 anguished|😨 fearful scared|😰 anxious sweat|😥 sad relieved|😢 cry sad tear|😭 sob crying|😱 scream shock|😖 confounded|😣 persevere|😞 disappointed|😓 downcast sweat|😩 weary|😫 tired|🥱 yawn bored|😤 triumph huff|😡 angry mad|😠 angry|🤬 cursing swear|😈 devil smirk|💀 skull dead lol|☠️ skull crossbones|💩 poop|🤡 clown|👻 ghost boo|👽 alien|🤖 robot|😺 cat smile|😹 cat joy|😻 cat heart eyes|🙈 see no evil monkey|🙉 hear no evil|🙊 speak no evil`),
  },
  {
    id: 'hands',
    label: 'Hands & people',
    icon: '👋',
    items: parse(`
👋 wave hi hello bye|🤚 raised back hand|✋ hand stop high five|🖖 vulcan|🫶 heart hands|👌 ok perfect|🤌 pinched italian|🤏 pinch small|✌️ peace victory|🤞 fingers crossed luck|🫰 finger heart|🤟 love you|🤘 rock on|🤙 call me shaka|👈 left point|👉 right point|👆 up point|👇 down point|☝️ index up|👍 thumbs up yes like|👎 thumbs down no|✊ fist|👊 punch fist bump|🤛 left fist|🤜 right fist|👏 clap applause|🙌 raise hands yay|👐 open hands|🤲 palms up|🤝 handshake deal|🙏 pray please thanks|✍️ write|💅 nails sassy|💪 strong muscle flex|🧠 brain smart|👀 eyes look|👁️ eye|👄 lips|🫦 bite lip|🗣️ speaking|👶 baby|🧒 child|🧑 person|🧔 beard|👵 grandma|👴 grandpa|🙋 raising hand|🙅 no gesture|🙆 ok gesture|🤷 shrug idk|🤦 facepalm|🙇 bow|💁 info sassy|🧘 meditate zen|🏃 run|💃 dance|🕺 dance disco|👯 bunny dancers|🧑‍💻 coder technologist|🧑‍🎤 singer|🧑‍🍳 cook chef|🦸 superhero|🧙 wizard mage|🧛 vampire|🧟 zombie|🥷 ninja`),
  },
  {
    id: 'hearts',
    label: 'Hearts & vibes',
    icon: '💖',
    items: parse(`
❤️ red heart love|🧡 orange heart|💛 yellow heart|💚 green heart|💙 blue heart|🩵 light blue heart|💜 purple heart|🤎 brown heart|🖤 black heart|🩶 grey heart|🤍 white heart|🩷 pink heart|💖 sparkling heart|💗 growing heart|💓 beating heart|💞 revolving hearts|💕 two hearts|💘 cupid arrow|💝 heart gift|💟 heart decoration|❣️ heart exclamation|💔 broken heart|❤️‍🔥 heart on fire|❤️‍🩹 mending heart|💋 kiss mark|💯 hundred perfect|💢 anger|💥 boom|💫 dizzy star|💦 sweat drops|💨 dash fast|🕳️ hole|💬 speech chat|💭 thought|💤 zzz sleep|✨ sparkles magic vibe|⭐ star|🌟 glowing star|🔥 fire lit hot|⚡ zap lightning energy|🌈 rainbow|☀️ sun|🌙 moon night|🌊 wave ocean|🫧 bubbles`),
  },
  {
    id: 'nature',
    label: 'Animals & nature',
    icon: '🐱',
    items: parse(`
🐶 dog puppy|🐱 cat kitty|🐭 mouse|🐹 hamster|🐰 bunny rabbit|🦊 fox|🐻 bear|🐼 panda|🐨 koala|🐯 tiger|🦁 lion|🐮 cow|🐷 pig|🐸 frog|🐵 monkey|🐔 chicken|🐧 penguin|🐦 bird|🐤 chick|🦆 duck|🦉 owl|🦇 bat|🐺 wolf|🦄 unicorn|🐝 bee|🦋 butterfly|🐌 snail|🐞 ladybug|🐢 turtle|🐍 snake|🦖 dinosaur t-rex|🐙 octopus|🦑 squid|🦀 crab|🐠 fish|🐬 dolphin|🐳 whale|🦈 shark|🐊 crocodile|🦒 giraffe|🐘 elephant|🦥 sloth|🦦 otter|🐿️ squirrel|🦔 hedgehog|🌵 cactus|🌲 tree|🌴 palm|🍀 clover luck|🍁 maple leaf|🍄 mushroom|🌷 tulip|🌹 rose|🌻 sunflower|🌸 blossom|🌺 hibiscus|🌍 earth world`),
  },
  {
    id: 'food',
    label: 'Food & drink',
    icon: '🍕',
    items: parse(`
🍏 green apple|🍎 apple|🍐 pear|🍊 orange|🍋 lemon|🍌 banana|🍉 watermelon|🍇 grapes|🍓 strawberry|🫐 blueberries|🍒 cherries|🍑 peach|🥭 mango|🍍 pineapple|🥥 coconut|🥝 kiwi|🍅 tomato|🥑 avocado|🌶️ chili spicy|🌽 corn|🥕 carrot|🥔 potato|🍞 bread|🥐 croissant|🧀 cheese|🥚 egg|🍳 cooking fried egg|🥓 bacon|🍗 chicken leg|🍔 burger|🍟 fries|🍕 pizza|🌭 hotdog|🌮 taco|🌯 burrito|🍜 noodles ramen|🍝 spaghetti|🍣 sushi|🍱 bento|🍚 rice|🍛 curry|🍤 shrimp|🥟 dumpling|🍦 ice cream|🍩 donut|🍪 cookie|🎂 birthday cake|🍰 cake|🧁 cupcake|🍫 chocolate|🍬 candy|🍭 lollipop|🍿 popcorn|☕ coffee|🧋 boba milk tea|🍵 tea|🥤 soda|🧃 juice|🍺 beer|🥂 cheers|🍷 wine`),
  },
  {
    id: 'activity',
    label: 'Activities & places',
    icon: '🎮',
    items: parse(`
⚽ soccer football|🏀 basketball|🏈 american football|⚾ baseball|🎾 tennis|🏐 volleyball|🏓 ping pong|🏸 badminton|🥊 boxing|🛹 skateboard|⛸️ skate|🎿 ski|🏄 surf|🏊 swim|🚴 bike|🏆 trophy win|🥇 gold medal first|🎮 video game|🕹️ joystick arcade|🎲 dice|♟️ chess|🧩 puzzle|🎯 bullseye target|🎳 bowling|🎨 art paint|🎬 movie film|🎤 mic karaoke|🎧 headphones music|🎸 guitar|🎹 piano|🥁 drum|🎷 sax|🎺 trumpet|🎻 violin|🎉 party tada|🎊 confetti|🎈 balloon|🎁 gift present|🎄 christmas tree|🎃 pumpkin halloween|🎆 fireworks|🚗 car|🚕 taxi|🚌 bus|🚀 rocket launch|✈️ plane travel|🚲 bicycle|🛵 scooter|⛵ sailboat|🏠 home house|🏖️ beach|🏝️ island|⛰️ mountain|🏕️ camping|🌃 night city|🌅 sunrise|🗺️ map|🎡 ferris wheel`),
  },
  {
    id: 'objects',
    label: 'Objects & symbols',
    icon: '💡',
    items: parse(`
📱 phone|💻 laptop|⌨️ keyboard|🖥️ computer|🎥 camera movie|📷 camera|📺 tv|⏰ alarm clock|⌛ hourglass|💡 idea bulb|🔦 flashlight|🕯️ candle|💸 money flying|💰 money bag|💎 gem diamond|🔑 key|🔒 lock|🔓 unlock|🛠️ tools|🔮 crystal ball|🧿 nazar|📚 books study|📖 book read|✏️ pencil|📝 memo note|📌 pin|📎 paperclip|✂️ scissors|📦 package|✉️ envelope|📣 megaphone|🔔 bell|🎵 music note|🎶 music notes|🛒 cart|👑 crown king queen|🎓 graduation|👟 sneaker|👗 dress|🕶️ sunglasses|🧢 cap|💄 lipstick|💍 ring|☂️ umbrella|✅ check yes done|❌ cross no|⭕ circle|❗ exclamation|❓ question|‼️ double exclamation|⁉️ interrobang|⚠️ warning|🚫 no forbidden|♻️ recycle|🆗 ok|🆒 cool|🆕 new|🔝 top|🔜 soon|➕ plus|➖ minus|➗ divide|✖️ multiply|♾️ infinity|💲 dollar|🔴 red circle|🟠 orange circle|🟡 yellow circle|🟢 green circle|🔵 blue circle|🟣 purple circle|⚫ black circle|⚪ white circle|🏳️‍🌈 rainbow flag|🏴‍☠️ pirate flag|🇵🇭 philippines flag`),
  },
];

/** The six one-tap reactions, in omiovibe order. */
export const REACTIONS = ['❤️', '😂', '😮', '😢', '🔥', '👍'] as const;

const ALL = EMOJI_GROUPS.flatMap((g) => g.items);

export function searchEmoji(q: string): EmojiItem[] {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return ALL.filter((i) => i.k.split(' ').some((w) => w.startsWith(t)) || i.k.includes(t)).slice(0, 64);
}

const RECENT_KEY = 'omiovibe:recent-emoji';
export function getRecent(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, 16) : [];
  } catch {
    return [];
  }
}
export function pushRecent(e: string): void {
  try {
    const next = [e, ...getRecent().filter((x) => x !== e)].slice(0, 16);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* private mode: ignore */
  }
}

const EMOJI_ONLY = /^(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}])*|[\u{1F1E6}-\u{1F1FF}]{2}|\s)+$/u;
type GraphemeSegmenter = { segment: (s: string) => Iterable<unknown> };
const SegmenterCtor = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: 'grapheme' }) => GraphemeSegmenter }).Segmenter;
const segmenter = SegmenterCtor ? new SegmenterCtor(undefined, { granularity: 'grapheme' }) : null;

/** 1–3 emoji and nothing else: shown big, without a bubble. */
export function bigEmojiCount(text: string): number {
  const t = text.trim();
  if (!t || t.length > 40 || !EMOJI_ONLY.test(t)) return 0;
  const n = segmenter ? [...segmenter.segment(t.replace(/\s/g, ''))].length : 0;
  return n >= 1 && n <= 3 ? n : 0;
}

/** Turn :shortcode: into its emoji when it matches a keyword exactly, e.g. ":fire:" → 🔥 */
const ALIASES: Record<string, string> = {
  heart: '❤️', love: '❤️', fire: '🔥', lol: '😂', joy: '😂', laugh: '😂', cry: '😭', sad: '😢', wow: '😮',
  thumbsup: '👍', '+1': '👍', thumbsdown: '👎', '-1': '👎', ok: '👌', wave: '👋', party: '🥳', clap: '👏',
  pray: '🙏', eyes: '👀', skull: '💀', sparkles: '✨', star: '⭐', '100': '💯', smile: '😊', wink: '😉',
  cat: '🐱', dog: '🐶', cool: '😎', think: '🤔', shrug: '🤷', facepalm: '🤦', hug: '🤗', kiss: '😘', angry: '😠', tada: '🎉',
};
const byWord = new Map<string, string>(Object.entries(ALIASES));
// A word that is an emoji's first keyword wins over the same word used later in another entry.
for (const i of ALL) {
  const w = i.k.split(' ')[0];
  if (w && !byWord.has(w)) byWord.set(w, i.e);
}
for (const i of ALL) for (const w of i.k.split(' ')) if (!byWord.has(w)) byWord.set(w, i.e);
export function replaceShortcodes(text: string): string {
  return text.replace(/:([a-z0-9_+-]{2,20}):/gi, (m, w: string) => byWord.get(w.toLowerCase()) ?? m);
}
