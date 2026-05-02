# 12 Seed Pack Prompts — for the landing-page proof strip
# Goal: cover broad streamer personas. Each pack = 6 expressions, 1 character, 1 style.
# Use these as your hand-picked launch gallery so visitors see range immediately.
# Standard 6-expression set: LOVE · RAGE · CRY · POG · THINK · SIP
# (swap SIP→SLEEP for non-stream contexts; SIP is the streamer in-joke)

────────────────────────────────────────────────────────
01. SPACE CAT
style: chibi cartoon, soft pastel, thick black outline
character: chubby grey tabby cat in white astronaut helmet, glass dome reflects stars
palette: cream / lavender / soft pink
hook: cozy + cute, biggest crossover audience

02. RAGE GOBLIN
style: hand-drawn ink, crosshatch shading, off-white bg
character: green goblin with crooked teeth, oversized eyes, tiny hands
palette: mossy green / blood red accent
hook: "my chat irl" energy — high reuse value

03. CYBER FOX
style: retro pixel art, 32×32 source upscaled, slight crt scanline
character: orange-and-black anthro fox with neon visor and headset
palette: hot pink / electric cyan / black
hook: vtuber/synthwave streamers

04. GYM DAD
style: 3d render, claymation feel, soft studio light
character: bald muscular guy with dad mustache, white tank top
palette: skin tones + grey gym aesthetic
hook: gym/fitness streamers, big tiktok crossover

05. NOIR DETECTIVE
style: black and white film noir, heavy shadow, comic ink
character: trench coat, fedora, cigarette (swap for lollipop on twitch ToS)
palette: pure black / pure white / one red accent
hook: dev/podcast streamers, premium-feel

06. KAWAII GHOST
style: japanese anime sticker, thick white border, soft glow
character: white blob ghost with rosy cheeks and tiny black dot eyes
palette: white / soft mint / pale pink
hook: art/asmr/just-chatting streamers

07. DOOM KNIGHT
style: dark fantasy oil painting, low-res aesthetic
character: armored figure, glowing red visor, no face
palette: black / steel grey / ember orange
hook: souls/fps/horror streamers

08. VAPORWAVE BUST
style: greco-roman bust statue, vaporwave gradient bg, glitch
character: marble bust with sunglasses
palette: hot pink / cyan / lavender gradient
hook: chill/lofi/music streamers

09. COWBOY FROG
style: wild west sepia tone, cartoon outline
character: small green frog in tan cowboy hat, twig in mouth, vest
palette: sepia / desert tan / dusty green
hook: variety streamers, meme value high

10. MEDIEVAL SCRIBE
style: illuminated manuscript, gold leaf borders, parchment bg
character: hooded monk holding quill, comically serious face
palette: parchment cream / royal blue / gold
hook: dnd/strategy/history streamers

11. CYBERPUNK HACKER
style: cinematic 3d render, neon rim light
character: hooded figure, glowing eyes, cracked datamask
palette: electric blue / magenta / black
hook: dev/tech streamers, "matrix" energy

12. CHIBI SHIBA
style: super-deformed kawaii, sticker-style outline
character: cream-colored shiba inu, oversized head, tiny body
palette: cream / black / red collar accent
hook: dog content / wholesome / mass-appeal default

────────────────────────────────────────────────────────
EXPRESSION PROMPT TEMPLATES (apply per character above)
────────────────────────────────────────────────────────
LOVE   → eyes are pink hearts, cheeks blushing, tiny smile
RAGE   → red face, scrunched brow, steam from ears, teeth bared
CRY    → fat cartoon tears streaming, mouth quivering, eyes squeezed
POG    → eyes wide as saucers, jaw dropped open, hands on cheeks
THINK  → one eye narrowed, hand on chin, single sweat-drop
SIP    → eyes closed contentedly, holding small mug of coffee, steam rising

────────────────────────────────────────────────────────
GENERATION NOTES
────────────────────────────────────────────────────────
- Run all 6 expressions with same seed + IP-Adapter character lock to stop drift.
- Negative prompt: "extra limbs, text, watermark, signature, twitch logo,
  blurry, low contrast, full body" — emotes need tight headshot framing.
- Always 1024×1024 source → rembg matte → sharp triple-resize to 112/56/28.
- For animated webp v2: ping-pong between 2 expression frames, 12fps, 8-frame loop.
