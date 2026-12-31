// Real catalog extracted verbatim from shahjahankabir22459-ship-it/plantipedia-upgrade (src/data/plants.data.js)
export interface CatalogSpecies {
  id: number;
  name: string;
  scientificName: string;
  category: string;
  slug: string;
  articleMode: 'static' | 'dynamic';
  featured: boolean;
  synonyms: string[];
  imageHost: 'Pexels' | 'Wikimedia' | 'Fallback';
  file: string;
  image: string;
  description: string;
}

export const CATEGORY_GROUPS = [
  {
    slug: 'flowering-plants',
    label: 'Flowering Plants',
    categories: ['Flowering Plant', 'Flowering Shrub', 'Flowering Climber', 'Flowering Tree', 'Aquatic Plant']
  },
  {
    slug: 'fruit-plants',
    label: 'Fruit Plants',
    categories: ['Fruit Tree', 'Fruit Plant', 'Fruit Shrub', 'Fruit Climber', 'Fruit Cactus', 'Fruit Palm']
  },
  {
    slug: 'trees-palms',
    label: 'Trees & Palms',
    categories: ['Tree', 'Flowering Tree', 'Fruit Tree', 'Medicinal Tree', 'Palm', 'Fruit Palm']
  },
  {
    slug: 'herbs-shrubs',
    label: 'Herbs & Shrubs',
    categories: ['Herb', 'Medicinal Herb', 'Medicinal Plant', 'Flowering Shrub', 'Fruit Shrub', 'Succulent Shrub', 'Vegetable Plant', 'Grass']
  },
  {
    slug: 'succulents-cacti',
    label: 'Succulents & Cacti',
    categories: ['Succulent Plant', 'Succulent Shrub', 'Fruit Cactus']
  },
  {
    slug: 'indoor-climbers',
    label: 'Indoor & Climbers',
    categories: ['Indoor Plant', 'Flowering Climber', 'Fruit Climber']
  }
] as const;

export const PLANT_CATALOG: CatalogSpecies[] = [
  {
    "id": 1,
    "name": "Ixora",
    "scientificName": "Ixora coccinea",
    "category": "Flowering Shrub",
    "slug": "ixora",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "jungle geranium",
      "jungle flame",
      "flame of the woods",
      "rangan"
    ],
    "imageHost": "Pexels",
    "file": "plants/ixora.html",
    "image": "https://images.pexels.com/photos/30122830/pexels-photo-30122830.jpeg",
    "description": "A tropical evergreen shrub known for its dense clusters of colourful flowers."
  },
  {
    "id": 2,
    "name": "Mango",
    "scientificName": "Mangifera indica",
    "category": "Fruit Tree",
    "slug": "mango",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "mango tree",
      "aam",
      "mango plant"
    ],
    "imageHost": "Pexels",
    "file": "plants/mango.html",
    "image": "https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A tropical evergreen tree cultivated for its delicious edible fruits."
  },
  {
    "id": 3,
    "name": "Marigold",
    "scientificName": "Tagetes",
    "category": "Flowering Plant",
    "slug": "marigold",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "genda",
      "genda phool",
      "african marigold",
      "tagetes"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/marigold.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Tagetes_erecta_chendumalli_chedi.jpg/960px-Tagetes_erecta_chendumalli_chedi.jpg",
    "description": "A popular flowering plant recognized for its bright orange and yellow flowers."
  },
  {
    "id": 4,
    "name": "Periwinkle",
    "scientificName": "Catharanthus roseus",
    "category": "Flowering Plant",
    "slug": "periwinkle",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "sadabahar",
      "vinca",
      "madagascar periwinkle",
      "nayantara"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/periwinkle.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Vinca_%28Catharanthus_roseus%29_cultivada_em_Bag%C3%A9%2C_RS%2C_Brasil_-_55231652268.jpg/960px-Vinca_%28Catharanthus_roseus%29_cultivada_em_Bag%C3%A9%2C_RS%2C_Brasil_-_55231652268.jpg",
    "description": "A tropical perennial plant known for its attractive pink and white flowers."
  },
  {
    "id": 5,
    "name": "Rose",
    "scientificName": "Rosa",
    "category": "Flowering Shrub",
    "slug": "rose",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "roses",
      "garden rose",
      "rose plant"
    ],
    "imageHost": "Pexels",
    "file": "plants/rose.html",
    "image": "https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A famous flowering plant cultivated for its beautiful and fragrant flowers."
  },
  {
    "id": 6,
    "name": "Sunflower",
    "scientificName": "Helianthus annuus",
    "category": "Flowering Plant",
    "slug": "sunflower",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "sun flower",
      "common sunflower"
    ],
    "imageHost": "Pexels",
    "file": "plants/sunflower.html",
    "image": "https://images.pexels.com/photos/46216/sunflower-flowers-beautiful-yellow-46216.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "An annual flowering plant known for its large flower heads and edible seeds."
  },
  {
    "id": 7,
    "name": "Hibiscus",
    "scientificName": "Hibiscus rosa-sinensis",
    "category": "Flowering Shrub",
    "slug": "hibiscus",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "hibiscus flower",
      "hibiscus plant",
      "joba",
      "china rose"
    ],
    "imageHost": "Pexels",
    "file": "plants/hibiscus.html",
    "image": "https://images.pexels.com/photos/13339812/pexels-photo-13339812.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "An evergreen tropical shrub known for its large, colourful flowers."
  },
  {
    "id": 8,
    "name": "Jasmine",
    "scientificName": "Jasminum sambac",
    "category": "Flowering Shrub",
    "slug": "jasmine",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "jasmine flower",
      "jasmine plant",
      "beli",
      "mogra",
      "arabian jasmine"
    ],
    "imageHost": "Pexels",
    "file": "plants/jasmine.html",
    "image": "https://images.pexels.com/photos/8438328/pexels-photo-8438328.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A fragrant flowering shrub widely cultivated for its beautiful white flowers."
  },
  {
    "id": 9,
    "name": "Dahlia",
    "scientificName": "Dahlia pinnata",
    "category": "Flowering Plant",
    "slug": "dahlia",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "dahlia flower",
      "dahlia plant"
    ],
    "imageHost": "Pexels",
    "file": "plants/dahlia.html",
    "image": "https://images.pexels.com/photos/36449814/pexels-photo-36449814.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A tuberous perennial plant known for its large and colourful flower heads."
  },
  {
    "id": 10,
    "name": "Bougainvillea",
    "scientificName": "Bougainvillea glabra",
    "category": "Flowering Climber",
    "slug": "bougainvillea",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "bougainvillea flower",
      "bougainvillea plant",
      "paper flower",
      "boganbel"
    ],
    "imageHost": "Pexels",
    "file": "plants/bougainvillea.html",
    "image": "https://images.pexels.com/photos/14817403/pexels-photo-14817403.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A woody ornamental climber known for its brilliant and colourful flower-like bracts."
  },
  {
    "id": 11,
    "name": "Chrysanthemum",
    "scientificName": "Chrysanthemum × morifolium",
    "category": "Flowering Plant",
    "slug": "chrysanthemum",
    "articleMode": "static",
    "featured": true,
    "synonyms": [
      "chrysanthemum flower",
      "chrysanthemum plant",
      "mum",
      "garden mum"
    ],
    "imageHost": "Pexels",
    "file": "plants/chrysanthemum.html",
    "image": "https://images.pexels.com/photos/2795605/pexels-photo-2795605.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A popular ornamental perennial cultivated for its colourful and diverse flower forms."
  },
  {
    "id": 12,
    "name": "Lotus",
    "scientificName": "Nelumbo nucifera",
    "category": "Aquatic Plant",
    "slug": "lotus",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Sacred Lotus",
      "Indian Lotus",
      "Padma"
    ],
    "imageHost": "Pexels",
    "file": "plants/lotus.html",
    "image": "https://images.pexels.com/photos/12737981/pexels-photo-12737981.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A beautiful aquatic plant with large floating leaves and distinctive flowers."
  },
  {
    "id": 13,
    "name": "Water Lily",
    "scientificName": "Nymphaea nouchali",
    "category": "Aquatic Plant",
    "slug": "water-lily",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Blue Water Lily",
      "Shapla",
      "Nymphaea"
    ],
    "imageHost": "Pexels",
    "file": "plants/water-lily.html",
    "image": "https://images.pexels.com/photos/8175951/pexels-photo-8175951.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "An aquatic flowering plant with floating leaves and attractive flowers."
  },
  {
    "id": 14,
    "name": "Tulip",
    "scientificName": "Tulipa gesneriana",
    "category": "Flowering Plant",
    "slug": "tulip",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Garden Tulip"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/tulip.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG/960px-%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG",
    "description": "A popular ornamental bulbous plant known for its colourful cup-shaped flowers."
  },
  {
    "id": 15,
    "name": "Lily",
    "scientificName": "Lilium candidum",
    "category": "Flowering Plant",
    "slug": "lily",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "White Lily",
      "Madonna Lily",
      "True Lily"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/lily.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/ShoshanTzachor-2-wiki-Zachi-Evenor.jpg/960px-ShoshanTzachor-2-wiki-Zachi-Evenor.jpg",
    "description": "An elegant flowering plant with large, often fragrant flowers."
  },
  {
    "id": 16,
    "name": "Orchid",
    "scientificName": "Phalaenopsis amabilis",
    "category": "Flowering Plant",
    "slug": "orchid",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Moth Orchid",
      "Moon Orchid"
    ],
    "imageHost": "Pexels",
    "file": "plants/orchid.html",
    "image": "https://images.pexels.com/photos/7412461/pexels-photo-7412461.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A diverse group of flowering plants famous for their unusual and beautiful blooms."
  },
  {
    "id": 17,
    "name": "Lavender",
    "scientificName": "Lavandula angustifolia",
    "category": "Herb",
    "slug": "lavender",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "English Lavender",
      "Common Lavender"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/lavender.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Lavandula_angustifolia_in_Sedovo_1.jpg/960px-Lavandula_angustifolia_in_Sedovo_1.jpg",
    "description": "An aromatic shrub cultivated for its fragrant flowers and essential oils."
  },
  {
    "id": 18,
    "name": "Geranium",
    "scientificName": "Pelargonium zonale",
    "category": "Flowering Plant",
    "slug": "geranium",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Zonal Geranium",
      "Garden Geranium"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/geranium.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pelargonium_zonale_in_wild.jpg/960px-Pelargonium_zonale_in_wild.jpg",
    "description": "A popular ornamental plant with rounded leaves and clusters of colourful flowers."
  },
  {
    "id": 19,
    "name": "Petunia",
    "scientificName": "Petunia × atkinsiana",
    "category": "Flowering Plant",
    "slug": "petunia",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Garden Petunia"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/petunia.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/PetuniaFlower.JPG/960px-PetuniaFlower.JPG",
    "description": "A colourful annual or short-lived perennial commonly grown in gardens and containers."
  },
  {
    "id": 20,
    "name": "Zinnia",
    "scientificName": "Zinnia elegans",
    "category": "Flowering Plant",
    "slug": "zinnia",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Common Zinnia",
      "Youth-and-Age"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/zinnia.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg/960px-Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg",
    "description": "A sun-loving flowering plant producing bright, long-lasting blooms."
  },
  {
    "id": 21,
    "name": "Cosmos",
    "scientificName": "Cosmos bipinnatus",
    "category": "Flowering Plant",
    "slug": "cosmos",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Garden Cosmos",
      "Mexican Aster"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/cosmos.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Cosmos_bipinnatus_pink%2C_Burdwan%2C_West_Bengal%2C_India_10_01_2013.jpg/960px-Cosmos_bipinnatus_pink%2C_Burdwan%2C_West_Bengal%2C_India_10_01_2013.jpg",
    "description": "An annual flowering plant with delicate foliage and daisy-like flowers."
  },
  {
    "id": 22,
    "name": "Poppy",
    "scientificName": "Papaver rhoeas",
    "category": "Flowering Plant",
    "slug": "poppy",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Corn Poppy",
      "Common Poppy"
    ],
    "imageHost": "Pexels",
    "file": "plants/poppy.html",
    "image": "https://images.pexels.com/photos/12433725/pexels-photo-12433725.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A flowering herb recognised for its delicate petals and distinctive seed capsules."
  },
  {
    "id": 23,
    "name": "Pansy",
    "scientificName": "Viola × wittrockiana",
    "category": "Flowering Plant",
    "slug": "pansy",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Garden Pansy",
      "Heartsease"
    ],
    "imageHost": "Pexels",
    "file": "plants/pansy.html",
    "image": "https://images.pexels.com/photos/23961442/pexels-photo-23961442.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A compact ornamental plant with colourful flowers and characteristic dark markings."
  },
  {
    "id": 24,
    "name": "Snapdragon",
    "scientificName": "Antirrhinum majus",
    "category": "Flowering Plant",
    "slug": "snapdragon",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Dragon Flower",
      "Common Snapdragon"
    ],
    "imageHost": "Wikimedia",
    "file": "plants/snapdragon.html",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Antirrhinum_majus_BCBG_%2802%29.jpg/960px-Antirrhinum_majus_BCBG_%2802%29.jpg",
    "description": "An ornamental flowering plant with tall spikes of colourful, distinctive flowers."
  },
  {
    "id": 25,
    "name": "Morning Glory",
    "scientificName": "Ipomoea purpurea",
    "category": "Flowering Climber",
    "slug": "morning-glory",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Common Morning Glory",
      "Purple Morning Glory"
    ],
    "imageHost": "Pexels",
    "file": "plants/morning-glory.html",
    "image": "https://images.pexels.com/photos/16690234/pexels-photo-16690234.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A fast-growing climbing plant known for its trumpet-shaped morning flowers."
  },
  {
    "id": 26,
    "name": "Passion Flower",
    "scientificName": "Passiflora incarnata",
    "category": "Flowering Climber",
    "slug": "passion-flower",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Maypop",
      "Purple Passionflower"
    ],
    "imageHost": "Pexels",
    "file": "plants/passion-flower.html",
    "image": "https://images.pexels.com/photos/5943108/pexels-photo-5943108.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A climbing vine with intricate flowers and, in some species, edible fruits."
  },
  {
    "id": 27,
    "name": "Plumeria",
    "scientificName": "Plumeria rubra",
    "category": "Flowering Tree",
    "slug": "plumeria",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Frangipani",
      "Temple Tree",
      "Kath Golap"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=27",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg/960px-Champa_tree_with_pink_flowers_in_Islamabad%2C_Pakistan.jpg",
    "description": "A tropical flowering tree famous for its fragrant, waxy flowers."
  },
  {
    "id": 28,
    "name": "Oleander",
    "scientificName": "Nerium oleander",
    "category": "Flowering Shrub",
    "slug": "oleander",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Rose Bay",
      "Kaner"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=28",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Nerium_oleander_flowers_leaves.jpg/960px-Nerium_oleander_flowers_leaves.jpg",
    "description": "An evergreen ornamental shrub with clusters of flowers; all parts are highly toxic."
  },
  {
    "id": 29,
    "name": "Gardenia",
    "scientificName": "Gardenia jasminoides",
    "category": "Flowering Shrub",
    "slug": "gardenia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Cape Jasmine",
      "Gandharaj"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=29",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Gardenia_jasminoides_flower_Argentina.jpg/960px-Gardenia_jasminoides_flower_Argentina.jpg",
    "description": "An evergreen shrub valued for its glossy leaves and intensely fragrant white flowers."
  },
  {
    "id": 30,
    "name": "Magnolia",
    "scientificName": "Magnolia grandiflora",
    "category": "Flowering Tree",
    "slug": "magnolia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Southern Magnolia",
      "Bull Bay"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=30",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Magn%C3%B2lia_a_Verbania.JPG/960px-Magn%C3%B2lia_a_Verbania.JPG",
    "description": "A tree with large, fragrant flowers and glossy evergreen foliage."
  },
  {
    "id": 31,
    "name": "Camellia",
    "scientificName": "Camellia japonica",
    "category": "Flowering Shrub",
    "slug": "camellia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Japanese Camellia",
      "Tsubaki"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=31",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Camellia_japonica_%27Pink_Perfection%27.jpg/960px-Camellia_japonica_%27Pink_Perfection%27.jpg",
    "description": "An evergreen shrub producing large, elegant flowers in several colours."
  },
  {
    "id": 32,
    "name": "Azalea",
    "scientificName": "Rhododendron simsii",
    "category": "Flowering Shrub",
    "slug": "azalea",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Indian Azalea",
      "Flame Azalea"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=32",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Rhododendron_simsii-bunga_2-Lany_pirna.jpg/960px-Rhododendron_simsii-bunga_2-Lany_pirna.jpg",
    "description": "A flowering shrub with abundant colourful blooms, commonly grown as an ornamental plant."
  },
  {
    "id": 33,
    "name": "Rhododendron",
    "scientificName": "Rhododendron arboreum",
    "category": "Flowering Shrub",
    "slug": "rhododendron",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Tree Rhododendron",
      "Burans"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=33",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Lali_Gurans.JPG/960px-Lali_Gurans.JPG",
    "description": "A flowering shrub or small tree producing dense clusters of colourful flowers."
  },
  {
    "id": 34,
    "name": "Hydrangea",
    "scientificName": "Hydrangea macrophylla",
    "category": "Flowering Shrub",
    "slug": "hydrangea",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Bigleaf Hydrangea",
      "French Hydrangea"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=34",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg/960px-Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg",
    "description": "An ornamental shrub with large flower clusters whose colour can vary with soil conditions."
  },
  {
    "id": 35,
    "name": "Butterfly Pea",
    "scientificName": "Clitoria ternatea",
    "category": "Flowering Climber",
    "slug": "butterfly-pea",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Blue Pea",
      "Aparajita",
      "Shankhpushpi"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=35",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Asian_pigeonwings_in_Bhopal_04.jpg/960px-Asian_pigeonwings_in_Bhopal_04.jpg",
    "description": "A tropical climbing legume with vivid blue flowers used traditionally as a natural colouring agent."
  },
  {
    "id": 36,
    "name": "Madhabilata",
    "scientificName": "Hiptage benghalensis",
    "category": "Flowering Climber",
    "slug": "madhabilata",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Helicopter Flower",
      "Bengal Clock Vine"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=36",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Hiptage_benghalensis_011.JPG/960px-Hiptage_benghalensis_011.JPG",
    "description": "A tropical woody climber known for fragrant flowers and distinctive winged fruits."
  },
  {
    "id": 37,
    "name": "Night-blooming Jasmine",
    "scientificName": "Cestrum nocturnum",
    "category": "Flowering Shrub",
    "slug": "night-blooming-jasmine",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Night Jasmine",
      "Queen of the Night",
      "Hasnahena"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=37",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Cestrum_nocturnum_%282464189820%29.jpg/960px-Cestrum_nocturnum_%282464189820%29.jpg",
    "description": "A tropical shrub famous for its powerful fragrance released mainly at night."
  },
  {
    "id": 38,
    "name": "Tuberose",
    "scientificName": "Agave amica",
    "category": "Flowering Plant",
    "slug": "tuberose",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Polianthes tuberosa",
      "Rajnigandha"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=38",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Tuberose_flower.jpg/960px-Tuberose_flower.jpg",
    "description": "A bulbous perennial cultivated for its tall spikes of intensely fragrant white flowers."
  },
  {
    "id": 39,
    "name": "Rangoon Creeper",
    "scientificName": "Combretum indicum",
    "category": "Flowering Climber",
    "slug": "rangoon-creeper",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Chinese Honeysuckle",
      "Madhumalati"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=39",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Combretum_indicum_01.JPG/960px-Combretum_indicum_01.JPG",
    "description": "A vigorous tropical climber whose fragrant flowers change colour as they mature."
  },
  {
    "id": 40,
    "name": "Allamanda",
    "scientificName": "Allamanda cathartica",
    "category": "Flowering Climber",
    "slug": "allamanda",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Golden Trumpet",
      "Yellow Allamanda"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=40",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Flowers_of_Allamanda_cathartica_in_West_Bengal%2C_India.jpg/960px-Flowers_of_Allamanda_cathartica_in_West_Bengal%2C_India.jpg",
    "description": "A tropical ornamental climber with large, bright yellow trumpet-shaped flowers."
  },
  {
    "id": 41,
    "name": "Crown of Thorns",
    "scientificName": "Euphorbia milii",
    "category": "Succulent Shrub",
    "slug": "crown-of-thorns",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Christ Plant",
      "Christ Thorn"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=41",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Euphorbia_Milii_flowers.jpg/960px-Euphorbia_Milii_flowers.jpg",
    "description": "A thorny succulent shrub with small colourful bracts surrounding its flowers."
  },
  {
    "id": 42,
    "name": "Desert Rose",
    "scientificName": "Adenium obesum",
    "category": "Succulent Shrub",
    "slug": "desert-rose",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Adenium",
      "Sabi Star"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=42",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Adenium_obesum_socotranum_-_Morten_Ross_-_1859603.jpeg/960px-Adenium_obesum_socotranum_-_Morten_Ross_-_1859603.jpeg",
    "description": "A drought-tolerant succulent shrub with a swollen stem and attractive flowers."
  },
  {
    "id": 43,
    "name": "Kalanchoe",
    "scientificName": "Kalanchoe blossfeldiana",
    "category": "Succulent Plant",
    "slug": "kalanchoe",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Flaming Katy",
      "Christmas Kalanchoe"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=43",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Kalanchoe_blossfeldiana_3.jpg/960px-Kalanchoe_blossfeldiana_3.jpg",
    "description": "A compact succulent known for its clusters of long-lasting colourful flowers."
  },
  {
    "id": 44,
    "name": "Begonia",
    "scientificName": "Begonia semperflorens",
    "category": "Flowering Plant",
    "slug": "begonia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Wax Begonia",
      "Fibrous Begonia"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=44",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Begonia_cucullata_%2817996084090%29.jpg/960px-Begonia_cucullata_%2817996084090%29.jpg",
    "description": "A diverse ornamental plant grown for its attractive foliage and colourful flowers."
  },
  {
    "id": 45,
    "name": "Impatiens",
    "scientificName": "Impatiens walleriana",
    "category": "Flowering Plant",
    "slug": "impatiens",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Busy Lizzie",
      "Sultana"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=45",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Impatienswalleriana.jpg/960px-Impatienswalleriana.jpg",
    "description": "A shade-tolerant flowering plant producing abundant blooms in many colours."
  },
  {
    "id": 46,
    "name": "Torenia",
    "scientificName": "Torenia fournieri",
    "category": "Flowering Plant",
    "slug": "torenia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Wishbone Flower",
      "Bluewings"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=46",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Torenia_fournieri_in_Kudayathoor.jpg/960px-Torenia_fournieri_in_Kudayathoor.jpg",
    "description": "A compact flowering plant suitable for shaded gardens and containers."
  },
  {
    "id": 47,
    "name": "Portulaca",
    "scientificName": "Portulaca grandiflora",
    "category": "Succulent Plant",
    "slug": "portulaca",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Moss Rose",
      "Sun Rose",
      "Time Flower"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=47",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/PortulacaGrandiflora.jpg/960px-PortulacaGrandiflora.jpg",
    "description": "A sun-loving succulent with colourful flowers and excellent drought tolerance."
  },
  {
    "id": 48,
    "name": "Daffodil",
    "scientificName": "Narcissus pseudonarcissus",
    "category": "Flowering Plant",
    "slug": "daffodil",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Wild Daffodil",
      "Lent Lily"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=48",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Narcissus_pseudonarcissus_flower_300303.jpg/960px-Narcissus_pseudonarcissus_flower_300303.jpg",
    "description": "A spring-flowering bulbous plant with a distinctive trumpet-shaped central corona."
  },
  {
    "id": 49,
    "name": "Freesia",
    "scientificName": "Freesia refracta",
    "category": "Flowering Plant",
    "slug": "freesia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Common Freesia"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=49",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/FreesiaRefracta1.JPG/960px-FreesiaRefracta1.JPG",
    "description": "A bulbous flowering plant appreciated for its colourful and fragrant blooms."
  },
  {
    "id": 50,
    "name": "Gladiolus",
    "scientificName": "Gladiolus dalenii",
    "category": "Flowering Plant",
    "slug": "gladiolus",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Sword Lily",
      "Gladiola"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=50",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Gladiolus_dalenii_1DS-II_1-7221.png/960px-Gladiolus_dalenii_1DS-II_1-7221.png",
    "description": "A corm-producing plant with tall flower spikes and striking blossoms."
  },
  {
    "id": 51,
    "name": "Iris",
    "scientificName": "Iris germanica",
    "category": "Flowering Plant",
    "slug": "iris",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Bearded Iris",
      "German Iris"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=51",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Iris_Germanica_2012-2.jpg/960px-Iris_Germanica_2012-2.jpg",
    "description": "An ornamental perennial recognised by its distinctive three-part flowers."
  },
  {
    "id": 52,
    "name": "Hellebore",
    "scientificName": "Helleborus niger",
    "category": "Flowering Plant",
    "slug": "hellebore",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Christmas Rose",
      "Black Hellebore"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=52",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Helleborus_niger_Kaiser.jpg/960px-Helleborus_niger_Kaiser.jpg",
    "description": "A shade-tolerant perennial with distinctive flowers that bloom in cooler seasons."
  },
  {
    "id": 53,
    "name": "Calendula",
    "scientificName": "Calendula officinalis",
    "category": "Flowering Plant",
    "slug": "calendula",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Pot Marigold",
      "Common Marigold"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=53",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Calendula_officinalis%2C_pot_marigold.JPG/960px-Calendula_officinalis%2C_pot_marigold.JPG",
    "description": "An annual herb with bright orange or yellow flowers, grown ornamentally and traditionally used in herbal preparations."
  },
  {
    "id": 54,
    "name": "Dianthus",
    "scientificName": "Dianthus caryophyllus",
    "category": "Flowering Plant",
    "slug": "dianthus",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Carnation",
      "Clove Pink"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=54",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/W_carnation4051.jpg/960px-W_carnation4051.jpg",
    "description": "A popular flowering plant with fragrant, often fringed petals."
  },
  {
    "id": 55,
    "name": "Sweet Pea",
    "scientificName": "Lathyrus odoratus",
    "category": "Flowering Climber",
    "slug": "sweet-pea",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Sweetpea",
      "Garden Sweet Pea"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=55",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sweet_Pea-7.jpg/960px-Sweet_Pea-7.jpg",
    "description": "An annual climbing plant cultivated for its delicate and fragrant flowers."
  },
  {
    "id": 56,
    "name": "Verbena",
    "scientificName": "Verbena × hybrida",
    "category": "Flowering Plant",
    "slug": "verbena",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Garden Verbena",
      "Hybrid Verbena"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=56",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Eisenkraut%2C_Passau.JPG/960px-Eisenkraut%2C_Passau.JPG",
    "description": "A flowering ornamental plant producing clusters of small colourful blooms."
  },
  {
    "id": 57,
    "name": "Salvia",
    "scientificName": "Salvia splendens",
    "category": "Flowering Plant",
    "slug": "salvia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Scarlet Sage",
      "Tropical Sage"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=57",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Mudas_de_alegrias-de-jardim%2C_ou_s%C3%A1lvia_01.jpg/960px-Mudas_de_alegrias-de-jardim%2C_ou_s%C3%A1lvia_01.jpg",
    "description": "An ornamental sage with upright spikes of bright flowers."
  },
  {
    "id": 58,
    "name": "Aster",
    "scientificName": "Symphyotrichum novi-belgii",
    "category": "Flowering Plant",
    "slug": "aster",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "New York Aster",
      "Michaelmas Daisy"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=58",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Symphyotrichum_novi-belgii_97930086.jpg/960px-Symphyotrichum_novi-belgii_97930086.jpg",
    "description": "A daisy-like flowering perennial that produces abundant blooms."
  },
  {
    "id": 59,
    "name": "Gaillardia",
    "scientificName": "Gaillardia pulchella",
    "category": "Flowering Plant",
    "slug": "gaillardia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Firewheel",
      "Indian Blanket"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=59",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Gaillardia_in_Aspen_%2891273%29.jpg/960px-Gaillardia_in_Aspen_%2891273%29.jpg",
    "description": "A drought-tolerant flowering plant with striking red and yellow daisy-like blooms."
  },
  {
    "id": 60,
    "name": "Celosia",
    "scientificName": "Celosia argentea",
    "category": "Flowering Plant",
    "slug": "celosia",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Cockscomb",
      "Plumed Celosia"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=60",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Celosia_argentea_flowering_q1.jpg/960px-Celosia_argentea_flowering_q1.jpg",
    "description": "An ornamental annual known for its unusual plume-shaped or crested flower heads."
  },
  {
    "id": 61,
    "name": "Amaranth",
    "scientificName": "Amaranthus tricolor",
    "category": "Vegetable Plant",
    "slug": "amaranth",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Joseph's Coat",
      "Red Amaranth",
      "Lal Shak"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=61",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Amaranthus_tricolor_in_a_flower_bed_near_Notre-Dame_cathedral_in_Paris3.jpg/960px-Amaranthus_tricolor_in_a_flower_bed_near_Notre-Dame_cathedral_in_Paris3.jpg",
    "description": "A leafy plant cultivated for its edible leaves and colourful foliage."
  },
  {
    "id": 62,
    "name": "Canna Lily",
    "scientificName": "Canna indica",
    "category": "Flowering Plant",
    "slug": "canna-lily",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Indian Shot",
      "Canna"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=62",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Canna_indica_BW_1.JPG/960px-Canna_indica_BW_1.JPG",
    "description": "A tropical perennial with large leaves and vivid flowers."
  },
  {
    "id": 63,
    "name": "Bird of Paradise",
    "scientificName": "Strelitzia reginae",
    "category": "Flowering Plant",
    "slug": "bird-of-paradise",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Crane Flower",
      "Bird's Tongue Flower"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=63",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Ave-do-para%C3%ADso%2C_Strelitzia_reginae%2C_em_Bag%C3%A9%2C_Rio_Grande_do_Sul%2C_Brasil_-_55211233712.jpg/960px-Ave-do-para%C3%ADso%2C_Strelitzia_reginae%2C_em_Bag%C3%A9%2C_Rio_Grande_do_Sul%2C_Brasil_-_55211233712.jpg",
    "description": "An exotic ornamental plant with flowers resembling the head of a tropical bird."
  },
  {
    "id": 64,
    "name": "Anthurium",
    "scientificName": "Anthurium andraeanum",
    "category": "Flowering Plant",
    "slug": "anthurium",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Flamingo Flower",
      "Laceleaf"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=64",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/AnthuriumAndraenum.jpg/960px-AnthuriumAndraenum.jpg",
    "description": "A tropical plant with glossy leaves and colourful, heart-shaped flower spathes."
  },
  {
    "id": 65,
    "name": "Peace Lily",
    "scientificName": "Spathiphyllum wallisii",
    "category": "Indoor Plant",
    "slug": "peace-lily",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "White Sails",
      "Spathe Flower"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=65",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Peace_lily_-_1_-_cropped.jpg/960px-Peace_lily_-_1_-_cropped.jpg",
    "description": "A popular indoor plant with dark green foliage and elegant white flower spathes."
  },
  {
    "id": 66,
    "name": "Snake Plant",
    "scientificName": "Dracaena trifasciata",
    "category": "Indoor Plant",
    "slug": "snake-plant",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Sansevieria",
      "Mother-in-Law's Tongue"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=66",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/960px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg",
    "description": "A hardy foliage plant with upright, sword-shaped leaves and high drought tolerance."
  },
  {
    "id": 67,
    "name": "ZZ Plant",
    "scientificName": "Zamioculcas zamiifolia",
    "category": "Indoor Plant",
    "slug": "zz-plant",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Zanzibar Gem",
      "Zuzu Plant"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=67",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Zamioculcas_zamiifolia_1.jpg/960px-Zamioculcas_zamiifolia_1.jpg",
    "description": "A drought-tolerant tropical foliage plant with glossy, dark green leaves."
  },
  {
    "id": 68,
    "name": "Money Plant",
    "scientificName": "Epipremnum aureum",
    "category": "Indoor Plant",
    "slug": "money-plant",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Golden Pothos",
      "Devil's Ivy",
      "Pothos"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=68",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Money_Plant_%28Epipremnum_aureum%29_4.jpg/960px-Money_Plant_%28Epipremnum_aureum%29_4.jpg",
    "description": "A popular trailing or climbing houseplant with attractive green and yellow leaves."
  },
  {
    "id": 69,
    "name": "Spider Plant",
    "scientificName": "Chlorophytum comosum",
    "category": "Indoor Plant",
    "slug": "spider-plant",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Airplane Plant",
      "Ribbon Plant"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=69",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Malamadre_%28Chlorophytum_comosum%29.jpg/960px-Malamadre_%28Chlorophytum_comosum%29.jpg",
    "description": "A resilient houseplant with arching leaves and small plantlets that develop on runners."
  },
  {
    "id": 70,
    "name": "Areca Palm",
    "scientificName": "Dypsis lutescens",
    "category": "Palm",
    "slug": "areca-palm",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Butterfly Palm",
      "Golden Cane Palm"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=70",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg/960px-%E6%95%A3%E5%B0%BE%E8%91%B5Dypsis_lutescens_20210511145013_05.jpg",
    "description": "A tropical palm with graceful feather-like fronds, widely grown as an ornamental plant."
  },
  {
    "id": 71,
    "name": "Rubber Plant",
    "scientificName": "Ficus elastica",
    "category": "Indoor Plant",
    "slug": "rubber-plant",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Rubber Fig",
      "Indian Rubber Tree"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=71",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Ficus_elastica_leaves_02.JPG/960px-Ficus_elastica_leaves_02.JPG",
    "description": "An evergreen tree commonly grown indoors for its large, glossy leaves."
  },
  {
    "id": 72,
    "name": "Fiddle-leaf Fig",
    "scientificName": "Ficus lyrata",
    "category": "Indoor Plant",
    "slug": "fiddle-leaf-fig",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Banjo Fig",
      "Fiddle Leaf"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=72",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Starr_031108-0130_Ficus_lyrata.jpg/960px-Starr_031108-0130_Ficus_lyrata.jpg",
    "description": "A tropical evergreen tree with large, violin-shaped leaves."
  },
  {
    "id": 73,
    "name": "Monstera",
    "scientificName": "Monstera deliciosa",
    "category": "Indoor Plant",
    "slug": "monstera",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Swiss Cheese Plant",
      "Split-leaf Philodendron"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=73",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Monstera_deliciosa2.jpg/960px-Monstera_deliciosa2.jpg",
    "description": "A tropical climbing plant known for its large leaves with natural splits and holes."
  },
  {
    "id": 74,
    "name": "Aloe Vera",
    "scientificName": "Aloe vera",
    "category": "Medicinal Plant",
    "slug": "aloe-vera",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Aloe",
      "Medicinal Aloe",
      "Ghritakumari"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=74",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/960px-Aloe_vera_flower_inset.png",
    "description": "A succulent plant whose leaf gel is widely used in cosmetics and traditional preparations."
  },
  {
    "id": 75,
    "name": "Jade Plant",
    "scientificName": "Crassula ovata",
    "category": "Succulent Plant",
    "slug": "jade-plant",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Money Tree",
      "Lucky Plant"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=75",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Crassula_ovata_700.jpg/960px-Crassula_ovata_700.jpg",
    "description": "A succulent shrub with thick branches and fleshy oval leaves."
  },
  {
    "id": 76,
    "name": "Echeveria",
    "scientificName": "Echeveria elegans",
    "category": "Succulent Plant",
    "slug": "echeveria",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Mexican Snowball",
      "White Mexican Rose"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=76",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Echeveria_elegans_-_1.png/960px-Echeveria_elegans_-_1.png",
    "description": "A rosette-forming succulent widely cultivated for its attractive geometric appearance."
  },
  {
    "id": 77,
    "name": "Cactus",
    "scientificName": "Echinopsis oxygona",
    "category": "Succulent Plant",
    "slug": "cactus",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Easter Lily Cactus",
      "Hedgehog Cactus"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=77",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Echinopsis_oxygona_%285%29.jpg/960px-Echinopsis_oxygona_%285%29.jpg",
    "description": "A spiny succulent adapted to dry environments, with specialised water-storing stems."
  },
  {
    "id": 78,
    "name": "Bamboo",
    "scientificName": "Bambusa vulgaris",
    "category": "Grass",
    "slug": "bamboo",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Common Bamboo",
      "Golden Bamboo"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=78",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Golden_Bamboo%28Bambusa_vulgaris%29_in_Hong_Kong.jpg/960px-Golden_Bamboo%28Bambusa_vulgaris%29_in_Hong_Kong.jpg",
    "description": "A fast-growing woody grass used for construction, crafts, food and landscaping."
  },
  {
    "id": 79,
    "name": "Neem",
    "scientificName": "Azadirachta indica",
    "category": "Medicinal Tree",
    "slug": "neem",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Indian Lilac",
      "Margosa"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=79",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Neem_Tree_in_Rajasthan%2C_India.jpg/960px-Neem_Tree_in_Rajasthan%2C_India.jpg",
    "description": "A tropical evergreen tree valued for its traditional medicinal and agricultural uses."
  },
  {
    "id": 80,
    "name": "Banyan",
    "scientificName": "Ficus benghalensis",
    "category": "Tree",
    "slug": "banyan",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Banyan Tree",
      "Indian Banyan"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=80",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Great_banyan_tree_kol.jpg/960px-Great_banyan_tree_kol.jpg",
    "description": "A massive tropical tree recognised by its spreading crown and aerial prop roots."
  },
  {
    "id": 81,
    "name": "Peepal",
    "scientificName": "Ficus religiosa",
    "category": "Tree",
    "slug": "peepal",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Sacred Fig",
      "Bodhi Tree",
      "Ashvattha"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=81",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Ficus_religiosa_Bo.jpg/960px-Ficus_religiosa_Bo.jpg",
    "description": "A large deciduous tree with distinctive heart-shaped leaves and cultural significance."
  },
  {
    "id": 82,
    "name": "Jackfruit",
    "scientificName": "Artocarpus heterophyllus",
    "category": "Fruit Tree",
    "slug": "jackfruit",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Kathal",
      "Kanthal"
    ],
    "imageHost": "Pexels",
    "file": "plants/jackfruit.html",
    "image": "https://images.pexels.com/photos/37541294/pexels-photo-37541294.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A tropical evergreen tree producing the world's largest tree-borne fruit."
  },
  {
    "id": 83,
    "name": "Guava",
    "scientificName": "Psidium guajava",
    "category": "Fruit Tree",
    "slug": "guava",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Common Guava",
      "Peyara"
    ],
    "imageHost": "Pexels",
    "file": "plants/guava.html",
    "image": "https://images.pexels.com/photos/32650716/pexels-photo-32650716.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A tropical fruit tree producing aromatic fruits rich in vitamin C."
  },
  {
    "id": 84,
    "name": "Litchi",
    "scientificName": "Litchi chinensis",
    "category": "Fruit Tree",
    "slug": "litchi",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Lychee",
      "Lichi"
    ],
    "imageHost": "Pexels",
    "file": "plants/lychee.html",
    "image": "https://images.pexels.com/photos/2161935/pexels-photo-2161935.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A subtropical evergreen tree cultivated for its sweet, juicy fruits."
  },
  {
    "id": 85,
    "name": "Papaya",
    "scientificName": "Carica papaya",
    "category": "Fruit Plant",
    "slug": "papaya",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Papaw",
      "Pawpaw"
    ],
    "imageHost": "Pexels",
    "file": "plants/papaya.html",
    "image": "https://images.pexels.com/photos/14100444/pexels-photo-14100444.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A fast-growing tropical plant producing large edible fruits with orange flesh."
  },
  {
    "id": 86,
    "name": "Banana",
    "scientificName": "Musa acuminata",
    "category": "Fruit Plant",
    "slug": "banana",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Dessert Banana",
      "Kola"
    ],
    "imageHost": "Pexels",
    "file": "plants/banana.html",
    "image": "https://images.pexels.com/photos/2168838/pexels-photo-2168838.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A large herbaceous plant cultivated worldwide for its nutritious fruits."
  },
  {
    "id": 87,
    "name": "Lemon",
    "scientificName": "Citrus limon",
    "category": "Fruit Tree",
    "slug": "lemon",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Common Lemon",
      "Kagzi Lebu"
    ],
    "imageHost": "Pexels",
    "file": "plants/lemon.html",
    "image": "https://images.pexels.com/photos/2872846/pexels-photo-2872846.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A small evergreen citrus tree producing acidic, aromatic fruits."
  },
  {
    "id": 88,
    "name": "Coconut",
    "scientificName": "Cocos nucifera",
    "category": "Palm",
    "slug": "coconut",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Coconut Palm",
      "Narkel"
    ],
    "imageHost": "Pexels",
    "file": "plants/coconut.html",
    "image": "https://images.pexels.com/photos/5008822/pexels-photo-5008822.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A tropical palm producing versatile fruits used for food, oil and fibre."
  },
  {
    "id": 89,
    "name": "Pomegranate",
    "scientificName": "Punica granatum",
    "category": "Fruit Shrub",
    "slug": "pomegranate",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Anar",
      "Dalim"
    ],
    "imageHost": "Pexels",
    "file": "plants/pomegranate.html",
    "image": "https://images.pexels.com/photos/13709622/pexels-photo-13709622.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A small tree or shrub producing round fruits filled with juicy edible seeds."
  },
  {
    "id": 90,
    "name": "Jamun",
    "scientificName": "Syzygium cumini",
    "category": "Fruit Tree",
    "slug": "jamun",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Java Plum",
      "Black Plum",
      "Indian Blackberry"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=90",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Syzygium_cumini_Bra30.png/960px-Syzygium_cumini_Bra30.png",
    "description": "A tropical evergreen tree producing dark purple edible fruits."
  },
  {
    "id": 91,
    "name": "Jujube",
    "scientificName": "Ziziphus mauritiana",
    "category": "Fruit Tree",
    "slug": "jujube",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Indian Jujube",
      "Ber",
      "Boroi"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=91",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Ziziphus_mauritiana_-_Jujube.jpg/960px-Ziziphus_mauritiana_-_Jujube.jpg",
    "description": "A hardy tropical tree producing sweet or sour edible fruits."
  },
  {
    "id": 92,
    "name": "Indian Gooseberry",
    "scientificName": "Phyllanthus emblica",
    "category": "Medicinal Tree",
    "slug": "indian-gooseberry",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Amla",
      "Amalaki"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=92",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Phyllanthus_officinalis.jpg/960px-Phyllanthus_officinalis.jpg",
    "description": "A small deciduous tree producing sour fruits traditionally used in food and herbal preparations."
  },
  {
    "id": 93,
    "name": "Tamarind",
    "scientificName": "Tamarindus indica",
    "category": "Fruit Tree",
    "slug": "tamarind",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Imli",
      "Tetul"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=93",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Tamarindus_indica_pods.JPG/960px-Tamarindus_indica_pods.JPG",
    "description": "A long-lived tropical tree producing brown pods with tangy edible pulp."
  },
  {
    "id": 94,
    "name": "Drumstick Tree",
    "scientificName": "Moringa oleifera",
    "category": "Medicinal Tree",
    "slug": "drumstick-tree",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Moringa",
      "Sajina",
      "Horseradish Tree"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=94",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/DrumstickFlower.jpg/960px-DrumstickFlower.jpg",
    "description": "A fast-growing tree whose leaves, flowers and pods are widely used as food."
  },
  {
    "id": 95,
    "name": "Curry Leaf",
    "scientificName": "Bergera koenigii",
    "category": "Herb",
    "slug": "curry-leaf",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Murraya koenigii",
      "Curry Tree",
      "Sweet Neem"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=95",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Curry_Trees.jpg/960px-Curry_Trees.jpg",
    "description": "A small aromatic tree whose leaves are widely used as a culinary seasoning."
  },
  {
    "id": 96,
    "name": "Holy Basil",
    "scientificName": "Ocimum tenuiflorum",
    "category": "Medicinal Herb",
    "slug": "holy-basil",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Tulsi",
      "Sacred Basil"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=96",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Tulsi_or_Tulasi_Holy_basil.jpg/960px-Tulsi_or_Tulasi_Holy_basil.jpg",
    "description": "An aromatic herb with a long history of traditional medicinal and cultural use."
  },
  {
    "id": 97,
    "name": "Mint",
    "scientificName": "Mentha spicata",
    "category": "Herb",
    "slug": "mint",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Spearmint",
      "Pudina"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=97",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Minze.jpg/960px-Minze.jpg",
    "description": "An aromatic herb cultivated for its fragrant leaves and culinary uses."
  },
  {
    "id": 98,
    "name": "Coriander",
    "scientificName": "Coriandrum sativum",
    "category": "Herb",
    "slug": "coriander",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Cilantro",
      "Dhania",
      "Dhonia"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=98",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Coriander_Seeds.jpg/960px-Coriander_Seeds.jpg",
    "description": "An annual herb grown for its aromatic leaves and seeds, both widely used in cooking."
  },
  {
    "id": 99,
    "name": "Rosemary",
    "scientificName": "Salvia rosmarinus",
    "category": "Herb",
    "slug": "rosemary",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "Rosmarinus officinalis",
      "Garden Rosemary"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=99",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Rosemary_in_bloom.JPG/960px-Rosemary_in_bloom.JPG",
    "description": "An evergreen aromatic shrub used as a culinary herb and ornamental plant."
  },
  {
    "id": 100,
    "name": "Lemongrass",
    "scientificName": "Cymbopogon citratus",
    "category": "Herb",
    "slug": "lemongrass",
    "articleMode": "dynamic",
    "featured": false,
    "synonyms": [
      "West Indian Lemongrass",
      "Citronella Grass"
    ],
    "imageHost": "Wikimedia",
    "file": "plant.html?id=100",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Gardenology.org-IMG_2892_rbgs11jan.jpg/960px-Gardenology.org-IMG_2892_rbgs11jan.jpg",
    "description": "A tropical aromatic grass cultivated for its lemon-scented leaves and culinary uses."
  },
  {
    "id": 101,
    "name": "Orange",
    "scientificName": "Citrus × sinensis",
    "category": "Fruit Tree",
    "slug": "orange",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Sweet Orange",
      "Kamala",
      "Orange Tree"
    ],
    "imageHost": "Pexels",
    "file": "plants/orange.html",
    "image": "https://images.pexels.com/photos/6342323/pexels-photo-6342323.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "An evergreen citrus tree cultivated for its juicy, sweet and vitamin-rich fruits."
  },
  {
    "id": 102,
    "name": "Pineapple",
    "scientificName": "Ananas comosus",
    "category": "Fruit Plant",
    "slug": "pineapple",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Ananas",
      "Pineapple Plant"
    ],
    "imageHost": "Pexels",
    "file": "plants/pineapple.html",
    "image": "https://images.pexels.com/photos/17384546/pexels-photo-17384546.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A tropical herbaceous plant producing a distinctive sweet and tangy compound fruit."
  },
  {
    "id": 103,
    "name": "Watermelon",
    "scientificName": "Citrullus lanatus",
    "category": "Fruit Plant",
    "slug": "watermelon",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Tarbooz",
      "Tormuj",
      "Watermelon Vine"
    ],
    "imageHost": "Pexels",
    "file": "plants/watermelon.html",
    "image": "https://images.pexels.com/photos/5729895/pexels-photo-5729895.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A creeping annual vine cultivated for its large, juicy and refreshing fruits."
  },
  {
    "id": 104,
    "name": "Grape",
    "scientificName": "Vitis vinifera",
    "category": "Fruit Climber",
    "slug": "grape",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Grapevine",
      "Common Grape",
      "Angur"
    ],
    "imageHost": "Pexels",
    "file": "plants/grape.html",
    "image": "https://images.pexels.com/photos/28250975/pexels-photo-28250975.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A woody climbing vine cultivated for its clusters of sweet and juicy fruits."
  },
  {
    "id": 105,
    "name": "Dragon Fruit",
    "scientificName": "Selenicereus undatus",
    "category": "Fruit Cactus",
    "slug": "dragon-fruit",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Pitaya",
      "Pitahaya",
      "Strawberry Pear"
    ],
    "imageHost": "Pexels",
    "file": "plants/dragon-fruit.html",
    "image": "https://images.pexels.com/photos/11760089/pexels-photo-11760089.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A climbing cactus producing colourful fruits with sweet flesh and small edible seeds."
  },
  {
    "id": 106,
    "name": "Avocado",
    "scientificName": "Persea americana",
    "category": "Fruit Tree",
    "slug": "avocado",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Alligator Pear",
      "Avocado Tree"
    ],
    "imageHost": "Pexels",
    "file": "plants/avocado.html",
    "image": "https://images.pexels.com/photos/31747250/pexels-photo-31747250.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "An evergreen tropical tree producing creamy fruits rich in healthy fats."
  },
  {
    "id": 107,
    "name": "Date Palm",
    "scientificName": "Phoenix dactylifera",
    "category": "Fruit Palm",
    "slug": "date-palm",
    "articleMode": "static",
    "featured": false,
    "synonyms": [
      "Date Tree",
      "Khejur",
      "Khejur Gach"
    ],
    "imageHost": "Pexels",
    "file": "plants/date-palm.html",
    "image": "https://images.pexels.com/photos/10067548/pexels-photo-10067548.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "A palm cultivated for its sweet edible dates, especially in arid and subtropical regions."
  }
];
