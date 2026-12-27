// All site content lives here. To add a painting, drop the image into
// public/artworks/ and add an entry below. No database needed.

export interface Artwork {
  slug: string
  title: string
  alt: string
  // Set to false to show a painting in the works grid only, not in the hero slider
  inSlider?: boolean
  // The image's width and height in pixels. They let the grid save the right space
  // for each painting before it loads, so paintings don't jump around.
  w?: number
  h?: number
}

export const artist = {
  name: 'Aya Jaffar',
  email: 'aya.jafar002@gmail.com',
  instagram: '_aya.jaffar_',
  years: '2020 – present',
}

export const artworks: Artwork[] = [
  { slug: 'the-red-sweater', title: 'The red sweater', alt: 'A mother in a patterned red sweater holding her child against blue', w: 988, h: 1400 },
  { slug: 'at-the-piano', title: 'At the piano', alt: 'A young woman with closed eyes playing piano beneath a rose window', w: 976, h: 1400 },
  { slug: 'profile-in-red-leaves', title: 'Profile in red leaves', alt: 'Profile portrait of a woman in an ornate purple cap with red leaves', w: 1000, h: 1400 },
  { slug: 'mother-and-daughters', title: 'Mother and daughters', alt: 'A mother in a blue veil with two daughters leaning on her', w: 1120, h: 1400 },
  { slug: 'two-singers', title: 'Two singers', alt: 'Two women in white headdresses singing before a gold tapestry', w: 980, h: 1400 },
  { slug: 'sleeping-together', title: 'Sleeping together', alt: 'Two people asleep together on a sofa against a red wall', w: 1120, h: 1400 },
  { slug: 'woman-in-a-blue-scarf', title: 'Woman in a blue scarf', alt: 'A woman in a white and blue headscarf before shelves of plates', w: 884, h: 1106 },
  { slug: 'afternoon-rest', title: 'Afternoon rest', alt: 'A grandmother holding a sleeping child in a bright yellow room', w: 1400, h: 996 },
  { slug: 'holding-on', title: 'Holding on', alt: 'A girl in a red headscarf held by the shoulders', w: 1400, h: 975 },
  { slug: 'hidden-in-lilies', title: 'Hidden in lilies', alt: 'A face partly hidden behind large white lilies on a red background', w: 975, h: 1400 },
  { slug: 'mother-in-a-pink-headscarf', title: 'Mother in a pink headscarf', alt: 'A mother in a pink headscarf holding her sleeping blond child against an orange-red background', w: 1120, h: 1400 },
  { slug: 'among-the-birds', title: 'Among the birds', alt: 'A woman with curly hair and closed eyes raising her arms against a yellow sky, surrounded by colourful birds', w: 1101, h: 1400 },
  { slug: 'leaning-in', title: 'Leaning in', alt: 'A woman in a black beret and red scarf with someone resting their head on her shoulder, a family standing behind them', w: 1400, h: 986 },
  { slug: 'blue-vase', title: 'Blue vase', alt: 'A blue vase of branches with red and yellow leaves on a patterned table, a portrait hanging above', w: 1120, h: 1400 },
  { slug: 'carrying-water', title: 'Carrying water', alt: 'A girl with closed eyes balancing a blue jug on her head, a wide blue cloak spread like wings against yellow', w: 1175, h: 1400 },
  { slug: 'girl-in-a-green-dress', title: 'Girl in a green dress', alt: 'A girl with a long dark braid in a green floral dress, standing against a purple wall', w: 985, h: 1400 },
  // Grid only (not in the hero slider)
  { slug: 'among-the-water-lilies', title: 'Among the water lilies', alt: 'A figure with closed eyes floating among lily pads and flowers, words written across the skin', inSlider: false, w: 1120, h: 1400 },
  { slug: 'woman-in-red', title: 'Woman in red', alt: 'A woman with short dark hair in a red dress, framed by a large red flower and bright leaves on deep blue', inSlider: false, w: 1120, h: 1400 },
  { slug: 'at-the-keyboard', title: 'At the keyboard', alt: 'A blonde woman with a red headband singing at a keyboard and microphone in a yellow room with plants', inSlider: false, w: 1400, h: 963 },
  { slug: 'girl-with-a-bird', title: 'Girl with a bird', alt: 'A girl in a dress covered in bright plant patterns, with a small bird on her shoulder', inSlider: false, w: 1120, h: 1400 },
  { slug: 'the-crowd', title: 'The crowd', alt: 'A group of people of different ages standing together against a turquoise background', inSlider: false, w: 1400, h: 992 },
  { slug: 'tea-with-the-cat', title: 'Tea with the cat', alt: 'A woman with a dark bob holding a mug, a grey cat resting on the bookshelf behind her', inSlider: false, w: 1400, h: 988 },
  { slug: 'woman-with-a-green-necklace', title: 'Woman with a green necklace', alt: 'A woman with wavy brown hair in a purple shawl and green stone necklace, against a purple brick wall and green field', inSlider: false, w: 1120, h: 1400 },
  { slug: 'iris', title: 'Iris', alt: 'A large purple and magenta iris in a green vase on a pale yellow background', inSlider: false, w: 1262, h: 1400 },
  { slug: 'man-with-an-orange-scarf', title: 'Man with an orange scarf', alt: 'Profile of a red-haired man with closed eyes and an orange neckerchief against deep green', inSlider: false, w: 1159, h: 1400 },
  { slug: 'the-cat-portrait', title: 'The cat portrait', alt: 'A girl with an orange bob in a blue shirt and brown apron, a framed cat portrait on the flowered wall beside her', inSlider: false, w: 1400, h: 1015 },
  { slug: 'around-the-fire', title: 'Around the fire', alt: 'Four men in hats and jackets gathered around a small fire at night', inSlider: false, w: 1400, h: 968 },
  { slug: 'woman-with-a-guitar', title: 'Woman with a guitar', alt: 'A woman in a red headscarf and embroidered dress playing a guitar against deep blue', inSlider: false, w: 1400, h: 986 },
  { slug: 'man-with-a-pipe', title: 'Man with a pipe', alt: 'A bearded man in a pink hat and green checked shirt smoking a pipe, newspaper scraps on a yellow background', inSlider: false, w: 1400, h: 1400 },
  { slug: 'girl-with-a-fox', title: 'Girl with a fox', alt: 'A girl with red braids and closed eyes hugging a red fox against dark blue', inSlider: false, w: 1120, h: 1400 },
  { slug: 'floating-among-lilies', title: 'Floating among lilies', alt: 'A woman in a green sweater with a red flower in her hair floating with closed eyes among lily pads', inSlider: false, w: 1400, h: 979 },
  { slug: 'boy-with-a-dove', title: 'Boy with a dove', alt: 'A boy in a green spotted top with a white dove perched on his shoulder, against ochre', inSlider: false, w: 1238, h: 1400 },
  { slug: 'four-sisters', title: 'Four sisters', alt: 'Four long-haired women in embroidered cream dresses holding flowers against a blue sky', inSlider: false, w: 1400, h: 963 },
  { slug: 'grandmother-in-a-blue-scarf', title: 'Grandmother in a blue scarf', alt: 'An older woman with grey hair in a flowered blue headscarf and pink coat against bright red', inSlider: false, w: 1120, h: 1400 },
  { slug: 'by-the-window', title: 'By the window', alt: 'A woman with closed eyes in a green vest sitting before a night window framed by magenta curtains', inSlider: false, w: 1120, h: 1400 },
  { slug: 'blue-headdress', title: 'Blue headdress', alt: 'Profile of a woman with closed eyes in an ornate blue patterned headdress against deep blue', inSlider: false, w: 1120, h: 1400 },
  { slug: 'reading-together', title: 'Reading together', alt: 'A woman with a long braid reading a book while an older woman in glasses leans on her shoulder', inSlider: false, w: 958, h: 1400 },
  { slug: 'street-musicians', title: 'Street musicians', alt: 'A group of musicians in hats playing clarinet, violin and accordion in front of red brick walls', inSlider: false, w: 1400, h: 824 },
  { slug: 'the-painter', title: 'The painter', alt: 'A woman in green painting a sunset at an easel while four women watch from behind', inSlider: false, w: 1120, h: 1400 },
  { slug: 'the-new-baby', title: 'The new baby', alt: 'A mother in blue cradling a sleeping baby while a girl in a yellow dress leans on her shoulder', inSlider: false, w: 1120, h: 1400 },
  { slug: 'black-wings', title: 'Black wings', alt: 'A sorrowful woman in a blue dress with large black wings spread against a red background', inSlider: false, w: 1129, h: 1400 },
  { slug: 'at-the-table', title: 'At the table', alt: 'A bearded man in yellow, a woman in blue and a boy in glasses around a pink table with a bowl of fruit', inSlider: false, w: 1400, h: 980 },
  { slug: 'woman-in-black', title: 'Woman in black', alt: 'A woman with a dark bob in a black coat, outlined in blue against yellow and orange', inSlider: false, w: 1123, h: 1400 },
  { slug: 'tea-and-flowers', title: 'Tea and flowers', alt: 'A curly-haired woman in grey seated beside a vase of flowers and a tea tray on a purple table', inSlider: false, w: 1126, h: 1400 },
  { slug: 'the-band', title: 'The band', alt: 'A band performing under string lights: a guitarist, two singers at microphones and a man with closed eyes', inSlider: false, w: 1400, h: 987 },
  { slug: 'woman-with-mandalas', title: 'Woman with mandalas', alt: 'Portrait of a woman with short black hair in a red and white top, mandala patterns on a striped background', inSlider: false, w: 1182, h: 1400 },
  { slug: 'among-the-paintings', title: 'Among the paintings', alt: 'A woman with dark wavy hair in a patterned shirt, framed paintings hanging on the wall behind her', inSlider: false, w: 1177, h: 1400 },
  { slug: 'holding-a-sparrow', title: 'Holding a sparrow', alt: 'A long-haired woman with closed eyes holding a small bird to her chest, a colourful triangle pattern behind', inSlider: false, w: 1132, h: 1400 },
  { slug: 'family-portrait', title: 'Family portrait', alt: 'A man, a girl and a woman with closed eyes behind a striped table with a teapot, a clock and portrait on the yellow wall', inSlider: false, w: 1127, h: 1400 },
  { slug: 'with-the-cat', title: 'With the cat', alt: 'A woman on a blue sofa beside a vase of flowers and a black and white cat, small portraits on the wall', inSlider: false, w: 1400, h: 982 },
  { slug: 'woman-with-a-ukulele', title: 'Woman with a ukulele', alt: 'A curly-haired woman in a patterned sweater holding a ukulele before a decorated wooden screen', inSlider: false, w: 1400, h: 984 },
  { slug: 'on-the-lilac-sofa', title: 'On the lilac sofa', alt: 'A woman in a red apron and striped blue top seated on a lilac sofa, paintings on the wall behind her', inSlider: false, w: 1119, h: 1400 },
  { slug: 'child-in-an-orange-scarf', title: 'Child in an orange scarf', alt: 'A child with dark fringe and large eyes wearing an orange and red headscarf', inSlider: false, w: 1080, h: 1350 },
  { slug: 'girl-in-a-flowered-dress', title: 'Girl in a flowered dress', alt: 'A girl in a cream dress painted with flowers and leaves against a rainbow background', inSlider: false, w: 1118, h: 1400 },
  { slug: 'white-hair-and-flowers', title: 'White hair and flowers', alt: 'A woman with long white hair and closed eyes holding flowers, a small bird on her shoulder, against purple', inSlider: false, w: 1123, h: 1400 },
  { slug: 'portrait-in-blue', title: 'Portrait in blue', alt: 'A face built from blue, purple and yellow strokes, dark curly hair against a patterned blue background', inSlider: false, w: 1134, h: 1400 },
]

// The hero mosaic: two rows of tiles on a 12-column grid.
// `span` is how many of the 12 columns a tile takes; each row adds up to 12.
// `focus` sets which part of the painting stays visible when it is cropped.
export const heroTiles: { slug: string; span: number; focus?: string }[] = [
  { slug: 'hidden-in-lilies', span: 4, focus: 'center 25%' },
  { slug: 'at-the-piano', span: 5, focus: 'center 35%' },
  { slug: 'the-red-sweater', span: 3 },
  { slug: 'afternoon-rest', span: 5 },
  { slug: 'two-singers', span: 4, focus: 'center 20%' },
  { slug: 'profile-in-red-leaves', span: 3, focus: 'center 30%' },
]

export const imageSrc = (slug: string) => `/artworks/${slug}.jpg`
