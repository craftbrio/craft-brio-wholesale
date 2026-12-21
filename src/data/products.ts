import type { Product } from "./types";

import product01 from "@/assets/products/craft-brio-wall-mounted-liquid-soap-dispenser-steel-bathroom.jpg.asset.json";
import product02 from "@/assets/products/craft-brio-brass-towel-rack-bathroom-fittings-moradabad.jpg.asset.json";
import product03 from "@/assets/products/craft-brio-traditional-brass-peacock-diya-pooja-lamp-moradabad.jpg.asset.json";
import product04 from "@/assets/products/craft-brio-embossed-brass-serving-platter-bowl-moradabad.jpg.asset.json";
import product05 from "@/assets/products/craft-brio-antique-finish-brass-vase-flower-urn-moradabad.jpg.asset.json";
import product06 from "@/assets/products/craft-brio-metal-wire-holder-pen-pencil-moradabad.jpg.asset.json";
import product07 from "@/assets/products/craft-brio-artisan-brass-home-decor-collection-moradabad.jpg.asset.json";
import product08 from "@/assets/products/craft-brio-moradabad-handicrafts-metal-craft-centerpiece.jpg.asset.json";
import product09 from "@/assets/products/craft-brio-handcrafted-brass-platter-tray-moradabad.jpg.asset.json";
import product10 from "@/assets/products/craft-brio-decorative-metal-artware-moradabad-handicrafts.jpg.asset.json";
import product11 from "@/assets/products/craft-brio-handcrafted-moradabad-brass-decorative-ware.jpg.asset.json";
import product12 from "@/assets/products/craft-brio-moradabad-handicrafts-brass-artisan-item.jpg.asset.json";
import product13 from "@/assets/products/craft-brio-handcrafted-brass-home-styling-decor.jpg.asset.json";
import product14 from "@/assets/products/craft-brio-decorative-metal-craft-moradabad-handicrafts.jpg.asset.json";
import product15 from "@/assets/products/craft-brio-handcrafted-brass-decor-piece-moradabad.jpg.asset.json";
import product16 from "@/assets/products/craft-brio-kb-handicrafts-moradabad-artisan-craft.jpg.asset.json";
import product17 from "@/assets/products/craft-brio-2-tier-wire-fruit-basket-wooden-lid.jpg.asset.json";
import product18 from "@/assets/products/craft-brio-metal-kitchen-counter-storage-organizer.jpg.asset.json";
import product19 from "@/assets/products/craft-brio-gold-hammered-brass-container-lid-spoon-moradabad.jpg.asset.json";
import product20 from "@/assets/products/craft-brio-white-2-tier-wire-fruit-vegetable-basket.jpg.asset.json";
import product21 from "@/assets/products/craft-brio-rose-gold-geometric-wire-napkin-holder.jpg.asset.json";
import product22 from "@/assets/products/craft-brio-metal-hanging-pot-planter-brackets-balcony.jpg.asset.json";
import product23 from "@/assets/products/craft-brio-decorative-gold-wire-birdcage-cloche-organizer.jpg.asset.json";
import product24 from "@/assets/products/craft-brio-tall-metal-multi-tier-plant-stand-indoor.jpg.asset.json";
import product25 from "@/assets/products/craft-brio-gold-arched-metal-napkin-dispenser-stand.jpg.asset.json";
import product26 from "@/assets/products/craft-brio-scented-candle-jar-set-brass-tray-moradabad.jpg.asset.json";
import product27 from "@/assets/products/craft-brio-handcrafted-iron-wire-fruit-basket-wooden-plate.jpg.asset.json";
import product28 from "@/assets/products/craft-brio-wire-mesh-produce-storage-container.jpg.asset.json";
import product29 from "@/assets/products/craft-brio-compact-metal-wire-kitchen-counter-basket.jpg.asset.json";
import product30 from "@/assets/products/craft-brio-gold-wire-cage-candle-stand-pair-moradabad.jpg.asset.json";
import product31 from "@/assets/products/craft-brio-antique-brass-hurricane-glass-candle-holder-moradabad.jpg.asset.json";
import product32 from "@/assets/products/craft-brio-gold-2-tier-cake-dessert-pastry-stand.jpg.asset.json";
import product33 from "@/assets/products/craft-brio-handcrafted-brass-pooja-diya-set-moradabad.jpg.asset.json";
import product34 from "@/assets/products/craft-brio-decorative-gold-metal-tea-light-holder-moradabad.jpg.asset.json";
import product35 from "@/assets/products/craft-brio-fluted-handmade-brass-decorative-bowl-moradabad.jpg.asset.json";
import product36 from "@/assets/products/craft-brio-antique-brass-metal-wall-sconce-lantern-moradabad.jpg.asset.json";
import product37 from "@/assets/products/craft-brio-square-metal-2-tier-pastry-dessert-stand.jpg.asset.json";
import product38 from "@/assets/products/craft-brio-round-metal-wire-fruit-bowl-ball-feet.jpg.asset.json";
import product39 from "@/assets/products/craft-brio-multi-arm-brass-tabletop-candelabra-moradabad.jpg.asset.json";
import product40 from "@/assets/products/craft-brio-gold-wire-napkin-cutlery-caddy-table-organizer.jpg.asset.json";
import product41 from "@/assets/products/craft-brio-gold-plated-basket-cutlery-utility-02.jpg.asset.json";
import product42 from "@/assets/products/craft-brio-gold-plated-basket-cutlery-utility.jpg.asset.json";
import product43 from "@/assets/products/craft-brio-mirror-gold-plated-tray-vanity-oval-02.jpg.asset.json";
import product44 from "@/assets/products/craft-brio-mirror-gold-plated-tray-vanity-oval.jpg.asset.json";
import product45 from "@/assets/products/craft-brio-mirror-tray-vanity-round-decorative-glass.jpg.asset.json";
import product46 from "@/assets/products/craft-brio-gold-finish-pillar-candle-stand-decor-moradabad.jpg.asset.json";
import product47 from "@/assets/products/craft-brio-wood-tray-mango-serving.jpg.asset.json";
import product48 from "@/assets/products/craft-brio-wire-basket-copper-storage.jpg.asset.json";
import product49 from "@/assets/products/craft-brio-metal-wire-basket-wooden-black-base-moradabad.jpg.asset.json";
import product50 from "@/assets/products/craft-brio-tiered-tier-fruit-vegetable-basket-02.jpg.asset.json";
import product51 from "@/assets/products/craft-brio-tiered-tier-fruit-vegetable-basket.jpg.asset.json";
import product52 from "@/assets/products/craft-brio-tiered-tier-metal-wire-basket-kitchen-moradabad.jpg.asset.json";

export const products: Product[] = [
  {
    slug: "wall-mounted-liquid-soap-dispenser-steel-bathroom",
    name: "Wall Mounted Liquid Soap Dispenser",
    category: "Bathroom Hardware",
    imageFilename: "craft-brio-wall-mounted-liquid-soap-dispenser-steel-bathroom.jpg",
    alt: "Wall Mounted Liquid Soap Dispenser by Craft Brio Moradabad",
    image: product01.url,
  },
  {
    slug: "brass-towel-rack-bathroom-fittings-moradabad",
    name: "Brass Towel Rack & Fittings",
    category: "Bathroom Hardware",
    imageFilename: "craft-brio-brass-towel-rack-bathroom-fittings-moradabad.jpg",
    alt: "Brass Towel Rack & Fittings by Craft Brio Moradabad",
    image: product02.url,
  },
  {
    slug: "traditional-brass-peacock-diya-pooja-lamp-moradabad",
    name: "Traditional Brass Peacock Diya",
    category: "Brass Decor And Urlis",
    imageFilename: "craft-brio-traditional-brass-peacock-diya-pooja-lamp-moradabad.jpg",
    alt: "Traditional Brass Peacock Diya by Craft Brio Moradabad",
    image: product03.url,
  },
  {
    slug: "embossed-brass-serving-platter-bowl-moradabad",
    name: "Embossed Brass Serving Platter",
    category: "Brass Decor And Urlis",
    imageFilename: "craft-brio-embossed-brass-serving-platter-bowl-moradabad.jpg",
    alt: "Embossed Brass Serving Platter by Craft Brio Moradabad",
    image: product04.url,
  },
  {
    slug: "antique-finish-brass-vase-flower-urn-moradabad",
    name: "Antique Finish Brass Vase & Urn",
    category: "Brass Decor And Urlis",
    imageFilename: "craft-brio-antique-finish-brass-vase-flower-urn-moradabad.jpg",
    alt: "Antique Finish Brass Vase & Urn by Craft Brio Moradabad",
    image: product05.url,
  },
  {
    slug: "metal-wire-holder-pen-pencil-moradabad",
    name: "Metal Wire Pen Pencil Holder",
    category: "Desk Organizers",
    imageFilename: "craft-brio-metal-wire-holder-pen-pencil-moradabad.jpg",
    alt: "Metal Wire Pen Pencil Holder by Craft Brio Moradabad",
    image: product06.url,
  },
  {
    slug: "artisan-brass-home-decor-collection-moradabad",
    name: "Artisan Brass Home Decor",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-artisan-brass-home-decor-collection-moradabad.jpg",
    alt: "Artisan Brass Home Decor by Craft Brio Moradabad",
    image: product07.url,
  },
  {
    slug: "moradabad-handicrafts-metal-craft-centerpiece",
    name: "Moradabad Metal Craft Centerpiece",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-moradabad-handicrafts-metal-craft-centerpiece.jpg",
    alt: "Moradabad Metal Craft Centerpiece by Craft Brio Moradabad",
    image: product08.url,
  },
  {
    slug: "handcrafted-brass-platter-tray-moradabad",
    name: "Handcrafted Brass Platter Tray",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-handcrafted-brass-platter-tray-moradabad.jpg",
    alt: "Handcrafted Brass Platter Tray by Craft Brio Moradabad",
    image: product09.url,
  },
  {
    slug: "decorative-metal-artware-moradabad-handicrafts",
    name: "Decorative Metal Artware",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-decorative-metal-artware-moradabad-handicrafts.jpg",
    alt: "Decorative Metal Artware by Craft Brio Moradabad",
    image: product10.url,
  },
  {
    slug: "handcrafted-moradabad-brass-decorative-ware",
    name: "Handcrafted Brass Decorative Ware",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-handcrafted-moradabad-brass-decorative-ware.jpg",
    alt: "Handcrafted Brass Decorative Ware by Craft Brio Moradabad",
    image: product11.url,
  },
  {
    slug: "moradabad-handicrafts-brass-artisan-item",
    name: "Moradabad Handicrafts Brass Item",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-moradabad-handicrafts-brass-artisan-item.jpg",
    alt: "Moradabad Handicrafts Brass Item by Craft Brio Moradabad",
    image: product12.url,
  },
  {
    slug: "handcrafted-brass-home-styling-decor",
    name: "Handcrafted Brass Home Styling Decor",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-handcrafted-brass-home-styling-decor.jpg",
    alt: "Handcrafted Brass Home Styling Decor by Craft Brio Moradabad",
    image: product13.url,
  },
  {
    slug: "decorative-metal-craft-moradabad-handicrafts",
    name: "Decorative Metal Craft",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-decorative-metal-craft-moradabad-handicrafts.jpg",
    alt: "Decorative Metal Craft by Craft Brio Moradabad",
    image: product14.url,
  },
  {
    slug: "handcrafted-brass-decor-piece-moradabad",
    name: "Handcrafted Brass Decor Piece",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-handcrafted-brass-decor-piece-moradabad.jpg",
    alt: "Handcrafted Brass Decor Piece by Craft Brio Moradabad",
    image: product15.url,
  },
  {
    slug: "kb-handicrafts-moradabad-artisan-craft",
    name: "KB Handicrafts Artisan Craft",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-kb-handicrafts-moradabad-artisan-craft.jpg",
    alt: "KB Handicrafts Artisan Craft by Craft Brio Moradabad",
    image: product16.url,
  },
  {
    slug: "2-tier-wire-fruit-basket-wooden-lid",
    name: "2-Tier Wire Fruit Basket with Wooden Lid",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-2-tier-wire-fruit-basket-wooden-lid.jpg",
    alt: "2-Tier Wire Fruit Basket with Wooden Lid by Craft Brio Moradabad",
    image: product17.url,
  },
  {
    slug: "metal-kitchen-counter-storage-organizer",
    name: "Kitchen Counter Storage Organizer",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-metal-kitchen-counter-storage-organizer.jpg",
    alt: "Kitchen Counter Storage Organizer by Craft Brio Moradabad",
    image: product18.url,
  },
  {
    slug: "gold-hammered-brass-container-lid-spoon-moradabad",
    name: "Gold Hammered Brass Container with Lid",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-gold-hammered-brass-container-lid-spoon-moradabad.jpg",
    alt: "Gold Hammered Brass Container with Lid by Craft Brio Moradabad",
    image: product19.url,
  },
  {
    slug: "white-2-tier-wire-fruit-vegetable-basket",
    name: "White 2-Tier Wire Fruit Basket",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-white-2-tier-wire-fruit-vegetable-basket.jpg",
    alt: "White 2-Tier Wire Fruit Basket by Craft Brio Moradabad",
    image: product20.url,
  },
  {
    slug: "rose-gold-geometric-wire-napkin-holder",
    name: "Rose Gold Geometric Wire Napkin Holder",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-rose-gold-geometric-wire-napkin-holder.jpg",
    alt: "Rose Gold Geometric Wire Napkin Holder by Craft Brio Moradabad",
    image: product21.url,
  },
  {
    slug: "metal-hanging-pot-planter-brackets-balcony",
    name: "Metal Hanging Pot Planter Brackets",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-metal-hanging-pot-planter-brackets-balcony.jpg",
    alt: "Metal Hanging Pot Planter Brackets by Craft Brio Moradabad",
    image: product22.url,
  },
  {
    slug: "decorative-gold-wire-birdcage-cloche-organizer",
    name: "Decorative Gold Birdcage Organizer",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-decorative-gold-wire-birdcage-cloche-organizer.jpg",
    alt: "Decorative Gold Birdcage Organizer by Craft Brio Moradabad",
    image: product23.url,
  },
  {
    slug: "tall-metal-multi-tier-plant-stand-indoor",
    name: "Tall Metal Multi-Tier Plant Stand",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-tall-metal-multi-tier-plant-stand-indoor.jpg",
    alt: "Tall Metal Multi-Tier Plant Stand by Craft Brio Moradabad",
    image: product24.url,
  },
  {
    slug: "gold-arched-metal-napkin-dispenser-stand",
    name: "Gold Arched Metal Napkin Dispenser",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-gold-arched-metal-napkin-dispenser-stand.jpg",
    alt: "Gold Arched Metal Napkin Dispenser by Craft Brio Moradabad",
    image: product25.url,
  },
  {
    slug: "scented-candle-jar-set-brass-tray-moradabad",
    name: "Scented Candle Jar Set with Brass Tray",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-scented-candle-jar-set-brass-tray-moradabad.jpg",
    alt: "Scented Candle Jar Set with Brass Tray by Craft Brio Moradabad",
    image: product26.url,
  },
  {
    slug: "handcrafted-iron-wire-fruit-basket-wooden-plate",
    name: "Iron Wire Fruit Basket with Wooden Plate",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-handcrafted-iron-wire-fruit-basket-wooden-plate.jpg",
    alt: "Iron Wire Fruit Basket with Wooden Plate by Craft Brio Moradabad",
    image: product27.url,
  },
  {
    slug: "wire-mesh-produce-storage-container",
    name: "Wire Mesh Produce Storage Container",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-wire-mesh-produce-storage-container.jpg",
    alt: "Wire Mesh Produce Storage Container by Craft Brio Moradabad",
    image: product28.url,
  },
  {
    slug: "compact-metal-wire-kitchen-counter-basket",
    name: "Compact Metal Wire Kitchen Basket",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-compact-metal-wire-kitchen-counter-basket.jpg",
    alt: "Compact Metal Wire Kitchen Basket by Craft Brio Moradabad",
    image: product29.url,
  },
  {
    slug: "gold-wire-cage-candle-stand-pair-moradabad",
    name: "Gold Wire Cage Candle Stand Pair",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-gold-wire-cage-candle-stand-pair-moradabad.jpg",
    alt: "Gold Wire Cage Candle Stand Pair by Craft Brio Moradabad",
    image: product30.url,
  },
  {
    slug: "antique-brass-hurricane-glass-candle-holder-moradabad",
    name: "Antique Brass Hurricane Candle Holder",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-antique-brass-hurricane-glass-candle-holder-moradabad.jpg",
    alt: "Antique Brass Hurricane Candle Holder by Craft Brio Moradabad",
    image: product31.url,
  },
  {
    slug: "gold-2-tier-cake-dessert-pastry-stand",
    name: "Gold 2-Tier Cake & Dessert Stand",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-gold-2-tier-cake-dessert-pastry-stand.jpg",
    alt: "Gold 2-Tier Cake & Dessert Stand by Craft Brio Moradabad",
    image: product32.url,
  },
  {
    slug: "handcrafted-brass-pooja-diya-set-moradabad",
    name: "Handcrafted Brass Pooja Diya Set",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-handcrafted-brass-pooja-diya-set-moradabad.jpg",
    alt: "Handcrafted Brass Pooja Diya Set by Craft Brio Moradabad",
    image: product33.url,
  },
  {
    slug: "decorative-gold-metal-tea-light-holder-moradabad",
    name: "Decorative Gold Metal Tea Light Holder",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-decorative-gold-metal-tea-light-holder-moradabad.jpg",
    alt: "Decorative Gold Metal Tea Light Holder by Craft Brio Moradabad",
    image: product34.url,
  },
  {
    slug: "fluted-handmade-brass-decorative-bowl-moradabad",
    name: "Fluted Handmade Brass Decorative Bowl",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-fluted-handmade-brass-decorative-bowl-moradabad.jpg",
    alt: "Fluted Handmade Brass Decorative Bowl by Craft Brio Moradabad",
    image: product35.url,
  },
  {
    slug: "antique-brass-metal-wall-sconce-lantern-moradabad",
    name: "Antique Brass Metal Wall Sconce Lantern",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-antique-brass-metal-wall-sconce-lantern-moradabad.jpg",
    alt: "Antique Brass Metal Wall Sconce Lantern by Craft Brio Moradabad",
    image: product36.url,
  },
  {
    slug: "square-metal-2-tier-pastry-dessert-stand",
    name: "Square Metal 2-Tier Pastry Stand",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-square-metal-2-tier-pastry-dessert-stand.jpg",
    alt: "Square Metal 2-Tier Pastry Stand by Craft Brio Moradabad",
    image: product37.url,
  },
  {
    slug: "round-metal-wire-fruit-bowl-ball-feet",
    name: "Round Metal Wire Fruit Bowl with Feet",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-round-metal-wire-fruit-bowl-ball-feet.jpg",
    alt: "Round Metal Wire Fruit Bowl with Feet by Craft Brio Moradabad",
    image: product38.url,
  },
  {
    slug: "multi-arm-brass-tabletop-candelabra-moradabad",
    name: "Multi-Arm Brass Tabletop Candelabra",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-multi-arm-brass-tabletop-candelabra-moradabad.jpg",
    alt: "Multi-Arm Brass Tabletop Candelabra by Craft Brio Moradabad",
    image: product39.url,
  },
  {
    slug: "gold-wire-napkin-cutlery-caddy-table-organizer",
    name: "Gold Wire Napkin & Cutlery Caddy",
    category: "Handicrafts And Decor",
    imageFilename: "craft-brio-gold-wire-napkin-cutlery-caddy-table-organizer.jpg",
    alt: "Gold Wire Napkin & Cutlery Caddy by Craft Brio Moradabad",
    image: product40.url,
  },
  {
    slug: "gold-plated-basket-cutlery-utility-02",
    name: "Gold Plated Cutlery Utility Basket",
    category: "Kitchen Organizers",
    imageFilename: "craft-brio-gold-plated-basket-cutlery-utility-02.jpg",
    alt: "Gold Plated Cutlery Utility Basket by Craft Brio Moradabad",
    image: product41.url,
  },
  {
    slug: "gold-plated-basket-cutlery-utility",
    name: "Gold Plated Cutlery Utility Basket",
    category: "Kitchen Organizers",
    imageFilename: "craft-brio-gold-plated-basket-cutlery-utility.jpg",
    alt: "Gold Plated Cutlery Utility Basket by Craft Brio Moradabad",
    image: product42.url,
  },
  {
    slug: "mirror-gold-plated-tray-vanity-oval-02",
    name: "Oval Glass Mirror Gold Plated Decorative Tray",
    category: "Mirror Trays",
    imageFilename: "craft-brio-mirror-gold-plated-tray-vanity-oval-02.jpg",
    alt: "Craft Brio Oval Glass Mirror Gold Plated Decorative Tray by Craft Brio Moradabad",
    image: product43.url,
  },
  {
    slug: "mirror-gold-plated-tray-vanity-oval",
    name: "Oval Glass Mirror Gold Plated Decorative Tray",
    category: "Mirror Trays",
    imageFilename: "craft-brio-mirror-gold-plated-tray-vanity-oval.jpg",
    alt: "Craft Brio Oval Glass Mirror Gold Plated Decorative Tray by Craft Brio Moradabad",
    image: product44.url,
  },
  {
    slug: "mirror-tray-vanity-round-decorative-glass",
    name: "Round Decorative Glass Mirror Tray",
    category: "Mirror Trays",
    imageFilename: "craft-brio-mirror-tray-vanity-round-decorative-glass.jpg",
    alt: "Craft Brio Round Decorative Glass Mirror Tray by Craft Brio Moradabad",
    image: product45.url,
  },
  {
    slug: "gold-finish-pillar-candle-stand-decor-moradabad",
    name: "Gold Finish Pillar Candle Stand",
    category: "Pooja And Lighting",
    imageFilename: "craft-brio-gold-finish-pillar-candle-stand-decor-moradabad.jpg",
    alt: "Gold Finish Pillar Candle Stand by Craft Brio Moradabad",
    image: product46.url,
  },
  {
    slug: "wood-tray-mango-serving",
    name: "Mango Wood Serving Tray",
    category: "Serving Trays",
    imageFilename: "craft-brio-wood-tray-mango-serving.jpg",
    alt: "Mango Wood Serving Tray by Craft Brio Moradabad",
    image: product47.url,
  },
  {
    slug: "wire-basket-copper-storage",
    name: "Copper Wire Storage Basket",
    category: "Storage Baskets",
    imageFilename: "craft-brio-wire-basket-copper-storage.jpg",
    alt: "Craft Brio Copper Wire Storage Basket by Craft Brio Moradabad",
    image: product48.url,
  },
  {
    slug: "metal-wire-basket-wooden-black-base-moradabad",
    name: "Metal Wire Black Basket with Wooden Base",
    category: "Storage Baskets",
    imageFilename: "craft-brio-metal-wire-basket-wooden-black-base-moradabad.jpg",
    alt: "Craft Brio Metal Wire Black Basket with Wooden Base by Craft Brio Moradabad",
    image: product49.url,
  },
  {
    slug: "tiered-tier-fruit-vegetable-basket-02",
    name: "2-Tier Fruit and Vegetable Basket",
    category: "Tiered Baskets",
    imageFilename: "craft-brio-tiered-tier-fruit-vegetable-basket-02.jpg",
    alt: "Craft Brio 2-Tier Fruit and Vegetable Basket by Craft Brio Moradabad",
    image: product50.url,
  },
  {
    slug: "tiered-tier-fruit-vegetable-basket",
    name: "2-Tier Fruit and Vegetable Basket",
    category: "Tiered Baskets",
    imageFilename: "craft-brio-tiered-tier-fruit-vegetable-basket.jpg",
    alt: "Craft Brio 2-Tier Fruit and Vegetable Basket by Craft Brio Moradabad",
    image: product51.url,
  },
  {
    slug: "tiered-tier-metal-wire-basket-kitchen-moradabad",
    name: "3-Tier Metal Wire Kitchen Storage Basket",
    category: "Tiered Baskets",
    imageFilename: "craft-brio-tiered-tier-metal-wire-basket-kitchen-moradabad.jpg",
    alt: "Craft Brio 3-Tier Metal Wire Kitchen Storage Basket by Craft Brio Moradabad",
    image: product52.url,
  },
];

export const categories = Array.from(new Set(products.map((product) => product.category)));

export const categoryLabels: Record<string, string> = {
  "Bathroom Hardware": "Bathroom Hardware",
  "Brass Decor And Urlis": "Brass Décor & Urlis",
  "Desk Organizers": "Desk Organisers",
  "Handicrafts And Decor": "Handicrafts & Décor",
  "Kitchen Organizers": "Kitchen Organisers",
  "Mirror Trays": "Mirror Trays",
  "Pooja And Lighting": "Pooja & Lighting",
  "Serving Trays": "Serving Trays",
  "Storage Baskets": "Storage Baskets",
  "Tiered Baskets": "Tiered Baskets",
};

export function categoryLabel(category: string) {
  return categoryLabels[category] ?? category;
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

const featuredSlugs = [
  "traditional-brass-peacock-diya-pooja-lamp-moradabad",
  "mirror-gold-plated-tray-vanity-oval",
  "wood-tray-mango-serving",
  "rose-gold-geometric-wire-napkin-holder",
];

export const featuredProducts = featuredSlugs
  .map((slug) => getProductBySlug(slug))
  .filter((product): product is Product => Boolean(product));
