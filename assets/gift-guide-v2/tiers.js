/* Phylum holiday gift guide — one block per tier.
   Real set names and products are still coming from the client.
   Swap a tier by editing its object below. Prices are unit prices in cents.
   `cap` is the tier ceiling (null means $500+). At the default `qty` on every
   item, each set total stays under its cap. The $500+ tier sits above $500.
   Variant fields: id, t (label), p (unit cents), a (1 = in stock), i (image url).
*/
window.PHYLUM_GIFT_TIERS = [
  {
    "id": "thoughtful",
    "note": "Every set under $100.",
    "sets": [
      {
        "title": "The Gracious Guest",
        "items": [
          {
            "id": 63118117568881,
            "qty": 1,
            "name": "Field Kit Candle",
            "brand": "Field Kit",
            "url": "https://shopphylum.com/products/field-kit-candle?variant=63118117568881",
            "price": 4800,
            "img": "assets/gift-guide/pairing-field-kit-field-kit-candle-480.webp",
            "opt": "Scent",
            "variants": [
              {
                "id": 63118117568881,
                "t": "The Solarium",
                "p": 4800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/05a062c9736b0ca5c3dc7081707b1805b9501113357e4952811c271f9d552670.jpg?v=1793294187&width=600"
              },
              {
                "id": 63118117601649,
                "t": "The Greenhouse",
                "p": 4800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/60044e7c1db5b7625e2d2a652ac5f599d4d25bb9bf689afbf451f351380e08d8.jpg?v=1793294187&width=600"
              },
              {
                "id": 63118117634417,
                "t": "The Explorer",
                "p": 4800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/2754df6c998fbd17565099224e59389991ca009bbc865408aa42f68543bf9f10.jpg?v=1793294187&width=600"
              },
              {
                "id": 63118117667185,
                "t": "The Sauna",
                "p": 4800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/8c06ac8939f3c984cef0fefe5de061c4b795c4a5b1507b50968082dadf5544c1.jpg?v=1793294187&width=600"
              },
              {
                "id": 63118117699953,
                "t": "The Professor",
                "p": 4800,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/90e20513ae834da95626912b4e839e0a30a2b0f5ae083d2e211b54f7ad2b477d.jpg?v=1793294187&width=600"
              },
              {
                "id": 63118117732721,
                "t": "The Lumberjack",
                "p": 4800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/8340fefa86ea05b08938665020799d40a8592d43ec4ed119c29474f34af18475.jpg?v=1793294187&width=600"
              },
              {
                "id": 64116974059889,
                "t": "The Florist",
                "p": 4800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/24964bc447fcbdc30bf2859d9dcecd918f18da6a6c95c1610fa48167aafd2f82.jpg?v=1793294187&width=600"
              }
            ]
          },
          {
            "id": 64278873637233,
            "qty": 1,
            "name": "Stripes Organic Basil Olive Oil",
            "brand": "McEvoy Ranch",
            "url": "https://shopphylum.com/products/stripes-organic-basil-olive-oil",
            "price": 3000,
            "img": "assets/gift-guide/pairing-mcevoy-ranch-stripes-organic-basil-olive-oil-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 64278873637233,
                "t": "Default Title",
                "p": 3000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 63550635508081,
            "qty": 1,
            "name": "Pitted Table Olives",
            "brand": "McEvoy Ranch",
            "url": "https://shopphylum.com/products/pitted-table-olives",
            "price": 1600,
            "img": "assets/gift-guide/pairing-mcevoy-ranch-pitted-table-olives-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 63550635508081,
                "t": "Default Title",
                "p": 1600,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Slow Morning",
        "items": [
          {
            "id": 67616503431537,
            "qty": 1,
            "name": "Wolf Mug",
            "brand": "Wolf Ceramics",
            "url": "https://shopphylum.com/products/wolf-ceramics-wolf-mug?variant=67616503431537",
            "price": 6600,
            "img": "assets/gift-guide/pairing-wolf-ceramics-wolf-mug-480.webp",
            "opt": "Style",
            "variants": [
              {
                "id": 67616503300465,
                "t": "Sunrise",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf29636.jpg?v=1791406859&width=600"
              },
              {
                "id": 67616503333233,
                "t": "Blue Stripe",
                "p": 6400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/AAAF4BB4-3080-4B76-BFD8-D652EAA11D91-94551-000078351CDBA7DF.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503366001,
                "t": "Turquoise Moonrise",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/B2815A7C-29BF-4F64-9F3A-3F8824AF4F96_1.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503398769,
                "t": "Poppy",
                "p": 6400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf29505.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503431537,
                "t": "Harvest Moon",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf29530.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503464305,
                "t": "Juno",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf_1013.jpg?v=1791406860&width=600"
              }
            ]
          },
          {
            "id": 55793418076529,
            "qty": 1,
            "name": "Granola",
            "brand": "Eleven Madison Home",
            "url": "https://shopphylum.com/products/h5pkeoa2f2nxyellfocsru3b?variant=55793418076529",
            "price": 2400,
            "img": "assets/gift-guide/pairing-eleven-madison-home-granola-480.webp",
            "opt": "Flavor",
            "variants": [
              {
                "id": 55793418076529,
                "t": "Banana Berry",
                "p": 2400,
                "a": 1,
                "i": ""
              },
              {
                "id": 55793418109297,
                "t": "Cherry Pistachio",
                "p": 2400,
                "a": 1,
                "i": ""
              },
              {
                "id": 55793418142065,
                "t": "Apple Cranberry",
                "p": 2400,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Clean Slate",
        "items": [
          {
            "id": 63295717769585,
            "qty": 1,
            "name": "Bar Soap",
            "brand": "Caswell-Massey",
            "url": "https://shopphylum.com/products/bar-soap?variant=63295717769585",
            "price": 1800,
            "img": "assets/gift-guide/pairing-caswell-massey-bar-soap-480.webp",
            "opt": "Scent",
            "variants": [
              {
                "id": 63295717736817,
                "t": "Oaire",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/f6af8b0845dab7d892fd53174e88a609a2a5d7ff990fef87ce4fc4d09723d7a4.jpg?v=1787519821&width=600"
              },
              {
                "id": 63295717769585,
                "t": "Newport",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Caswell_Massey_Newport_Bar_Soap_1.jpg?v=1781975686&width=600"
              },
              {
                "id": 63295717802353,
                "t": "Jockey Club",
                "p": 1800,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Caswell_Massey_Jockey_Club_Bar_Soap_1.jpg?v=1781975720&width=600"
              },
              {
                "id": 63295717835121,
                "t": "Greenbriar",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Caswell_Massey_Greenbriar_Bar_Soap_1.jpg?v=1781975824&width=600"
              },
              {
                "id": 63295717867889,
                "t": "Woodgrain",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Caswell_Massey_Woodgrain_Sandalwood_Bar_Soap_1.jpg?v=1781975732&width=600"
              },
              {
                "id": 63295717900657,
                "t": "Sandalwood",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Caswell_Massey_Sandalwood_Bar_Soap_1.jpg?v=1781975749&width=600"
              },
              {
                "id": 63539465355633,
                "t": "Verbena",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Caswell_Massey_Verbena_Bar_Soap_1.jpg?v=1781975763&width=600"
              },
              {
                "id": 64418456502641,
                "t": "2571",
                "p": 1800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/426ac19a31505cdeae3435041472f8f232982e55b9ff934f0b1c6c8afe41f057.jpg?v=1787519727&width=600"
              }
            ]
          },
          {
            "id": 55793396154737,
            "qty": 1,
            "name": "Terrazzo Soap Dish",
            "brand": "pretti.cool",
            "url": "https://shopphylum.com/products/ka4hxvsg52k7eni5cgkwip6r?variant=55793396154737",
            "price": 3200,
            "img": "assets/gift-guide/pairing-pretti-cool-terrazzo-soap-dish-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 55793396121969,
                "t": "White",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Terrazzo_Soap_Dish_White_1.webp?v=1760140201&width=600"
              },
              {
                "id": 55793396154737,
                "t": "Light Blue",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Terrazzo_Soap_Dish_Light_Blue_1.webp?v=1760140212&width=600"
              },
              {
                "id": 55793396220273,
                "t": "Marigold",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Terrazzo_Soap_Dish_Marigold_1.webp?v=1760140245&width=600"
              },
              {
                "id": 62434541568369,
                "t": "Black",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/6a53c7527af103eab378f6d489a3e8b427a04759291b2ada55d740f31c41836c.webp?v=1760378537&width=600"
              }
            ]
          },
          {
            "id": 55802334249329,
            "qty": 1,
            "name": "Terrazzo Toothbrush Holder",
            "brand": "pretti.cool",
            "url": "https://shopphylum.com/products/terrazzo-toothbrush-holder?variant=55802334249329",
            "price": 3600,
            "img": "assets/gift-guide/pairing-pretti-cool-terrazzo-toothbrush-holder-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 55802334216561,
                "t": "White",
                "p": 3600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Terrazzo_Toothbrush_Holder_White_1.webp?v=1760139820&width=600"
              },
              {
                "id": 55802334183793,
                "t": "Light Blue",
                "p": 3600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Terrazzo_Toothbrush_Holder_Light_Blue_1.webp?v=1760139809&width=600"
              },
              {
                "id": 55802334249329,
                "t": "Marigold",
                "p": 3600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Terrazzo_Toothbrush_Holder_Marigold_1.webp?v=1760139831&width=600"
              },
              {
                "id": 62700455559537,
                "t": "Black",
                "p": 3600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/1ee42208eb6332e9712c05bdddffc09bf6bf4cef0a6b279600f692afd7621f45.webp?v=1763768323&width=600"
              }
            ]
          }
        ]
      },
      {
        "title": "Slow Burn",
        "items": [
          {
            "id": 67591824048497,
            "qty": 1,
            "name": "Made in Japan Incense Sticks",
            "brand": "Earl of East",
            "url": "https://shopphylum.com/products/earl-of-east-made-in-japan-incense-sticks?variant=67591824048497",
            "price": 4000,
            "img": "assets/gift-guide/pairing-earl-of-east-made-in-japan-incense-sticks-480.webp",
            "opt": "Scent",
            "variants": [
              {
                "id": 67591824048497,
                "t": "Onsen",
                "p": 4000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East-Onsen-incense.png?v=1793059896&width=600"
              },
              {
                "id": 67591824081265,
                "t": "Shinrin-Yoku",
                "p": 4000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East-Shinrin-Yoku-incense-2.png?v=1793059899&width=600"
              }
            ]
          },
          {
            "id": 55793336975729,
            "qty": 1,
            "name": "Terrazzo Incense Holder",
            "brand": "pretti.cool",
            "url": "https://shopphylum.com/products/shnrp6km6dzj4dfhbfgnp5qg?variant=55793336975729",
            "price": 3200,
            "img": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/prett.cool_Square_Incense_Holder_Marigold_1.webp?v=1763234261&width=600",
            "opt": "Color",
            "variants": [
              {
                "id": 55793336975729,
                "t": "Marigold",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/prett.cool_Square_Incense_Holder_Marigold_1.webp?v=1763234261&width=600"
              },
              {
                "id": 55793337008497,
                "t": "White",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/prett.cool_Square_Incense_Holder_White_1.webp?v=1763234261&width=600"
              },
              {
                "id": 55793337041265,
                "t": "Coral",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/prett.cool_Square_Incense_Holder_Coral_1.webp?v=1763234261&width=600"
              },
              {
                "id": 55793337074033,
                "t": "Cobalt",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Square_Incense_Holder_Cobalt_1.webp?v=1763234261&width=600"
              },
              {
                "id": 55802333987185,
                "t": "Lilac",
                "p": 3200,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/prett.cool_Square_Incense_Holder_Lilac_1.webp?v=1763234261&width=600"
              },
              {
                "id": 62700419154289,
                "t": "Natural",
                "p": 3200,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/e631613d6d3ea9309bb1c98b0a921823d21798fdc90a664909bd2917a8e24caf.webp?v=1763768136&width=600"
              },
              {
                "id": 63118238024049,
                "t": "Black",
                "p": 3200,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/014ee83b85a9b7c1d510b2db86d46ea2f7ed2576740dea03a797f03fe68067ae.webp?v=1769384578&width=600"
              },
              {
                "id": 64050420023665,
                "t": "Dark Green",
                "p": 3200,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/238c4b4985d3c71f6317b68d1081434dd346ec40fd192821079034403ea36c2b.webp?v=1781478055&width=600"
              }
            ]
          }
        ]
      }
    ],
    "name": "Thoughtful",
    "priceLabel": "Under $100",
    "cap": 10000,
    "heading": "Small in price, large in personality.",
    "lede": "Stocking stuffers, host gifts, and the coworker you secretly like best."
  },
  {
    "id": "delightful",
    "note": "Every set under $250.",
    "sets": [
      {
        "title": "Nightcap for Two",
        "items": [
          {
            "id": 55793272127857,
            "qty": 1,
            "name": "Ultima Thule On The Rocks, Set of 2",
            "brand": "Iittala",
            "url": "https://shopphylum.com/products/ultima-thule-rocks-glass-set-of-2",
            "price": 8000,
            "img": "assets/gift-guide/pairing-iittala-ultima-thule-on-the-rocks-set-of-2-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793272127857,
                "t": "On the Rocks",
                "p": 8000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 62588273000817,
            "qty": 1,
            "name": "Gold Cocktail Picks",
            "brand": "A Bar Above",
            "url": "https://shopphylum.com/products/brass-stainless-steel-cocktail-picks",
            "price": 2600,
            "img": "assets/gift-guide/pairing-a-bar-above-gold-cocktail-picks-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 62588273000817,
                "t": "Default Title",
                "p": 2600,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Say Cheese",
        "items": [
          {
            "id": 63522008170865,
            "qty": 1,
            "name": "Monster Board, Ebonized Ash",
            "brand": "KHEM Studios",
            "url": "https://shopphylum.com/products/khem-monster-board-ebonized-ash",
            "price": 16400,
            "img": "assets/gift-guide/pairing-khem-studios-monster-board-ebonized-ash-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 63522008170865,
                "t": "Default Title",
                "p": 16400,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 63225989792113,
            "qty": 1,
            "name": "Stone Cheese Knife",
            "brand": "Dinosaur Designs",
            "url": "https://shopphylum.com/products/stone-cheese-knife?variant=63225989792113",
            "price": 7000,
            "img": "assets/gift-guide/pairing-dinosaur-designs-stone-cheese-knife-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 63225989792113,
                "t": "Cappuccino",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_KNFSTOCHE_stone_cheese_knife_cappuccino_001_50ce3daf-97c7-41be-8b54-69ef17312394.jpg?v=1783746512&width=600"
              },
              {
                "id": 63225989890417,
                "t": "Dark Horn",
                "p": 7000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2017_11e4d7c2-d0da-4b70-af57-4708357147c9.png?v=1783746513&width=600"
              },
              {
                "id": 63225989923185,
                "t": "Lagoon",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2004_3d219ce9-96a1-4f02-a5e8-a152b06c8708.png?v=1783746512&width=600"
              },
              {
                "id": 63225989955953,
                "t": "Light Horn",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2010_325a0a8e-c676-41b4-88bc-d2b035ac9b8b.png?v=1783746513&width=600"
              },
              {
                "id": 63225989988721,
                "t": "Mint",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2016_e3c9a294-fab8-4427-ae3b-a8f4481dad9d.png?v=1783746513&width=600"
              },
              {
                "id": 63225990021489,
                "t": "Sandy Pearl",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/26.02.24-ChalkServers0747copy_f7f83616-df4e-4202-92ac-006121f5bc8a.jpg?v=1783746512&width=600"
              },
              {
                "id": 63225990054257,
                "t": "Sky",
                "p": 7000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2022_2e75814f-4923-45d2-b5d8-307818581897.png?v=1783746513&width=600"
              },
              {
                "id": 63225990087025,
                "t": "Chalk Swirl",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/26.02.24-ChalkServers0750copy_668f835d-94f1-4815-bc61-21edb62e2f94.jpg?v=1783746512&width=600"
              },
              {
                "id": 63225990119793,
                "t": "Rose Swirl",
                "p": 7000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2018_5cd5853c-3406-4aa3-a24e-46388cc3261f.png?v=1783746513&width=600"
              },
              {
                "id": 63459734094193,
                "t": "Tortoise",
                "p": 7000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2007_d33b82be-f984-42ad-81c1-ad24f3ee6baf.png?v=1783746512&width=600"
              },
              {
                "id": 64143200092529,
                "t": "Blossom",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur-designs-KNFSTOCHE-stone-cheese-knife-blossom-002.jpg?v=1783746511&width=600"
              },
              {
                "id": 64143200125297,
                "t": "Daisy",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_KNFSTOCHE_stone_cheese_knife_daisy_001_8307e59f-da39-4472-b723-c2bbb16a4f4d.jpg?v=1783746512&width=600"
              },
              {
                "id": 64143200158065,
                "t": "Shell Pink",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2006_c6439451-51eb-434b-bd5a-be77cf70c1bd.png?v=1783746513&width=600"
              },
              {
                "id": 64143200190833,
                "t": "Strawberry",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_KNFSTOCHE_stone_cheese_knife_strawberry_002_0315e999-a903-42bf-8d06-ac8acf63767b.jpg?v=1783746512&width=600"
              },
              {
                "id": 64143200223601,
                "t": "Mineral Swirl",
                "p": 7000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/StoneCheese2013_e51167df-5fc5-4d51-babd-05054478497f.png?v=1783746513&width=600"
              },
              {
                "id": 67651157295473,
                "t": "Pollen",
                "p": 7000,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Pour Decisions",
        "items": [
          {
            "id": 55793307648369,
            "qty": 1,
            "name": "Birdie Wine Decanter",
            "brand": "Holcomb Studio",
            "url": "https://shopphylum.com/products/x3yesywvhrwyzpfq5dkjtcue",
            "price": 15000,
            "img": "assets/gift-guide/pairing-holcomb-studio-birdie-wine-decanter-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793307648369,
                "t": "Default Title",
                "p": 15000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 62572815843697,
            "qty": 1,
            "name": "Terrazzo Wine Bottle Coaster",
            "brand": "pretti.cool",
            "url": "https://shopphylum.com/products/wine-bottle-coaster?variant=62572815843697",
            "price": 6800,
            "img": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Wine_Bottle_Coaster_Marigold_Terrazzo_1.webp?v=1762907098&width=600",
            "opt": "Color",
            "variants": [
              {
                "id": 62572815843697,
                "t": "Marigold",
                "p": 6800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Wine_Bottle_Coaster_Marigold_Terrazzo_1.webp?v=1762907098&width=600"
              },
              {
                "id": 62572815876465,
                "t": "Cobalt",
                "p": 6800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Wine_Bottle_Coaster_Cobalt_1.webp?v=1762907098&width=600"
              },
              {
                "id": 62572815909233,
                "t": "Dark Green",
                "p": 6800,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Wine_Bottle_Coaster_Dark_Green_Terrazzo_1.webp?v=1762907098&width=600"
              },
              {
                "id": 62572815942001,
                "t": "White",
                "p": 6800,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/pretti.cool_Wine_Bottle_Coaster_White_Terrazzo_1.webp?v=1762907098&width=600"
              },
              {
                "id": 64137531425137,
                "t": "Black",
                "p": 6800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/d470870baf415034d4aec40acb50ddc0f1521bf69d6c1c8b87f104c392357c1e.webp?v=1783014660&width=600"
              }
            ]
          }
        ]
      },
      {
        "title": "Coffee, Properly",
        "items": [
          {
            "id": 55793276911985,
            "qty": 1,
            "name": "Bernadotte French Coffee Press",
            "brand": "Georg Jensen",
            "url": "https://shopphylum.com/products/bernadotte-french-coffee-press",
            "price": 18000,
            "img": "assets/gift-guide/pairing-georg-jensen-bernadotte-french-coffee-press-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793276911985,
                "t": "Default Title",
                "p": 18000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 67616503431537,
            "qty": 1,
            "name": "Wolf Mug",
            "brand": "Wolf Ceramics",
            "url": "https://shopphylum.com/products/wolf-ceramics-wolf-mug?variant=67616503431537",
            "price": 6600,
            "img": "assets/gift-guide/pairing-wolf-ceramics-wolf-mug-480.webp",
            "opt": "Style",
            "variants": [
              {
                "id": 67616503300465,
                "t": "Sunrise",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf29636.jpg?v=1791406859&width=600"
              },
              {
                "id": 67616503333233,
                "t": "Blue Stripe",
                "p": 6400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/AAAF4BB4-3080-4B76-BFD8-D652EAA11D91-94551-000078351CDBA7DF.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503366001,
                "t": "Turquoise Moonrise",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/B2815A7C-29BF-4F64-9F3A-3F8824AF4F96_1.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503398769,
                "t": "Poppy",
                "p": 6400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf29505.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503431537,
                "t": "Harvest Moon",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf29530.jpg?v=1791406858&width=600"
              },
              {
                "id": 67616503464305,
                "t": "Juno",
                "p": 6600,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/wolf_1013.jpg?v=1791406860&width=600"
              }
            ]
          }
        ]
      }
    ],
    "name": "Delightful",
    "priceLabel": "Under $250",
    "cap": 25000,
    "heading": "The ones they open first.",
    "lede": "Then they insist on passing them around the room."
  },
  {
    "id": "memorable",
    "note": "Every set under $500.",
    "sets": [
      {
        "title": "The Ice Breaker",
        "items": [
          {
            "id": 55793312268657,
            "qty": 1,
            "name": "Manhattan Ice Bucket with Tongs",
            "brand": "Georg Jensen",
            "url": "https://shopphylum.com/products/manhattan-ice-bucket-with-tongs",
            "price": 26000,
            "img": "assets/gift-guide/pairing-georg-jensen-manhattan-ice-bucket-with-tongs-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793312268657,
                "t": "Default Title",
                "p": 26000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 55793272062321,
            "qty": 1,
            "name": "Ultima Thule Goblet, Set of 2",
            "brand": "Iittala",
            "url": "https://shopphylum.com/products/ultima-thule-goblet-glass-set-of-2",
            "price": 8500,
            "img": "assets/gift-guide/pairing-iittala-ultima-thule-goblet-set-of-2-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793272062321,
                "t": "Default Title",
                "p": 8500,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 64319228608881,
            "qty": 1,
            "name": "Paper Cocktail Napkins",
            "brand": "Marimekko",
            "url": "https://shopphylum.com/products/paper-cocktail-napkins?variant=64319228608881",
            "price": 800,
            "img": "assets/gift-guide/pairing-marimekko-paper-cocktail-napkins-480.webp",
            "opt": "Pattern",
            "variants": [
              {
                "id": 64319228608881,
                "t": "Unikko Cream Gold",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/f5de48c2c3e925a6e040dd6b068f79beaeea5fcd62cbb822b0a339ecdad4cd1b.jpg?v=1785697299&width=600"
              },
              {
                "id": 64319228641649,
                "t": "Unikko Black",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/61d6faeaf5fcd6a17ecfe2b4d132a52f892ae11f370cdcfd595cb85c5445e502.jpg?v=1785697299&width=600"
              },
              {
                "id": 64319228674417,
                "t": "Unikko Red",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/0ccc38ccfee5de27530d3efbbf8ee81e5d37737b6eb3b93f54053af93dda40bc.jpg?v=1785697299&width=600"
              },
              {
                "id": 64319228707185,
                "t": "Unikko Dark Yellow",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/60053a8d95b66a74a7521a1806391dd37b9a86630dd8a691434be9dbd6c8bd1c.jpg?v=1785697299&width=600"
              },
              {
                "id": 64319228739953,
                "t": "Unikko Terracotta",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/e7f3a6e0efd1cbe5581d1e3a38855fde2abde2c36421ad515b9b169d021f2668.jpg?v=1785697299&width=600"
              },
              {
                "id": 64319228772721,
                "t": "Unikko Turquoise",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/671d1b439e8abdd71a2bdab32839c203a5ac8240a2e59cf390ada12afe9d5fc9.jpg?v=1785697299&width=600"
              },
              {
                "id": 64319228805489,
                "t": "Rosarium Rose",
                "p": 800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/59a558251d65f9231d8cd8087ea9375b3a4953e23cfefaeec453f2b0dc88f3f6.jpg?v=1785697449&width=600"
              }
            ]
          }
        ]
      },
      {
        "title": "Do Not Disturb",
        "items": [
          {
            "id": 63545495355761,
            "qty": 1,
            "name": "Linen Bathrobe, Flax",
            "brand": "Johanna Gullichsen",
            "url": "https://shopphylum.com/products/linen-bathrobe-flax",
            "price": 34800,
            "img": "assets/gift-guide/pairing-johanna-gullichsen-linen-bathrobe-flax-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 63545495355761,
                "t": "Default Title",
                "p": 34800,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 62399891276145,
            "qty": 1,
            "name": "11:40 Baies Défendues Candle",
            "brand": "D’ORSAY",
            "url": "https://shopphylum.com/products/candle-11-40-baies-defendues-250g",
            "price": 13400,
            "img": "assets/gift-guide/pairing-dorsay-11-40-baies-d-fendues-candle-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 62399891276145,
                "t": "Default Title",
                "p": 13400,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Desert After Dark",
        "items": [
          {
            "id": 55793333076337,
            "qty": 1,
            "name": "Desert Blanket Collection",
            "brand": "Garza Marfa",
            "url": "https://shopphylum.com/products/t46p22p3kt5orcenfdwm5zo4?variant=55793333076337",
            "price": 24000,
            "img": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Mint_White_Background_71e2a568-55f6-41a3-af76-f36232702ec7.webp?v=1758919421&width=600",
            "opt": "Color",
            "variants": [
              {
                "id": 55793333076337,
                "t": "Mint",
                "p": 24000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Mint_White_Background_71e2a568-55f6-41a3-af76-f36232702ec7.webp?v=1758919421&width=600"
              },
              {
                "id": 55793332945265,
                "t": "Yellow",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Yellow_White_Background.webp?v=1758919562&width=600"
              },
              {
                "id": 55793332978033,
                "t": "Teal",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Teal_White_Background_6fb9dfa1-d989-4c18-baaf-55637e8480e2.webp?v=1758919562&width=600"
              },
              {
                "id": 55793333010801,
                "t": "Pink",
                "p": 24000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Pink_White_Background_ab5bd244-fdd7-4469-ad0d-e82917e3b45e.webp?v=1758919562&width=600"
              },
              {
                "id": 55793333043569,
                "t": "Camel",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Camel_White_Background_66db869d-144e-4e4a-862c-16e010f02cf9.webp?v=1758919562&width=600"
              },
              {
                "id": 55793333109105,
                "t": "Red",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Red_White_Background_8085558a-b29b-4936-b57b-80d56c72e866.webp?v=1758661999&width=600"
              },
              {
                "id": 55793333141873,
                "t": "Charcoal",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Charcoal_White_Background_99467215-152f-4b80-8cdf-e927150b9ee2.webp?v=1758662169&width=600"
              },
              {
                "id": 55793333174641,
                "t": "Indigo",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Indigo_White_Background_c3a9e022-ac79-4551-a098-f5d0517e72ad.webp?v=1758662309&width=600"
              },
              {
                "id": 55793333207409,
                "t": "Lilac",
                "p": 24000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Lilac_White_Background_d4fead73-ee92-4043-85e5-718b2c94539f.webp?v=1758662803&width=600"
              },
              {
                "id": 55793333240177,
                "t": "Green",
                "p": 24000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Green_White_Background_9d072ce8-7ccb-4e8a-bd90-f5eb7094f4e1.webp?v=1758662953&width=600"
              },
              {
                "id": 55793333272945,
                "t": "Orange",
                "p": 24000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Garza_Marfa_Desert_Blanket_-_Orange_White_Background_a8d75665-0522-43de-bea5-c1c3316d9e90.webp?v=1758663125&width=600"
              }
            ]
          },
          {
            "id": 67591722893681,
            "qty": 1,
            "name": "Soy Wax Candle 260ml",
            "brand": "Earl of East",
            "url": "https://shopphylum.com/products/earl-of-east-soy-wax-candle-260ml?variant=67591722893681",
            "price": 6000,
            "img": "assets/gift-guide/pairing-earl-of-east-soy-wax-candle-260ml-480.webp",
            "opt": "Scent",
            "variants": [
              {
                "id": 67591722893681,
                "t": "Shinrin-Yoku",
                "p": 6000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East_260ml_candle_Shinrin-Yoku.png?v=1793058824&width=600"
              },
              {
                "id": 67591722926449,
                "t": "Jardin de la Lune",
                "p": 6000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East_260ml_candle_Jardin-de-la-Lune.png?v=1793058824&width=600"
              },
              {
                "id": 67591722959217,
                "t": "Strand",
                "p": 6000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East_260ml_candle_Strand_1.png?v=1793058824&width=600"
              },
              {
                "id": 67591723024753,
                "t": "Greenhouse",
                "p": 6000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East_260ml_candle_Greenhouse.png?v=1793058824&width=600"
              },
              {
                "id": 67591723057521,
                "t": "Atlas Cedar",
                "p": 6000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East_260ml_candle_Atlas-Cedar.png?v=1793058824&width=600"
              },
              {
                "id": 67591723090289,
                "t": "Onsen",
                "p": 6000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Earl-of-East_260ml_candle_Onsen.png?v=1793058824&width=600"
              }
            ]
          },
          {
            "id": 62826380657009,
            "qty": 1,
            "name": "DuoTone Flameless Rechargeable Lighter",
            "brand": "Botanica",
            "url": "https://shopphylum.com/products/botanica-flameless-rechargeable-lighter?variant=62826380657009",
            "price": 3400,
            "img": "assets/gift-guide/pairing-botanica-duotone-flameless-rechargeable-lighter-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 62826380624241,
                "t": "Blue Moon",
                "p": 3400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Blue_Moon_1.webp?v=1778283560&width=600"
              },
              {
                "id": 62826380657009,
                "t": "Earth",
                "p": 3400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Earth_1.webp?v=1778283865&width=600"
              },
              {
                "id": 62826380689777,
                "t": "Oceana",
                "p": 3400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Oceana_1.webp?v=1778283881&width=600"
              },
              {
                "id": 62826380722545,
                "t": "Sherbet",
                "p": 3400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Sherbet_1.webp?v=1778283898&width=600"
              },
              {
                "id": 63118301725041,
                "t": "Poppy",
                "p": 3400,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Poppy_1.webp?v=1778283944&width=600"
              },
              {
                "id": 63118301757809,
                "t": "Martini Olive",
                "p": 3400,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Martini_Olive_1.webp?v=1778283959&width=600"
              },
              {
                "id": 63218385715569,
                "t": "Neutral",
                "p": 3400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BOTANICA_Flameless_Lighter_Neutral_1.webp?v=1778283973&width=600"
              },
              {
                "id": 64287001018737,
                "t": "Beverly Hills",
                "p": 3400,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/3ad6430c08a61cc21327312a5765222d6044f53805fb2d5f0488cdbb574737bd.jpg?v=1790709897&width=600"
              }
            ]
          }
        ]
      },
      {
        "title": "Pour & Pass",
        "items": [
          {
            "id": 63459728228721,
            "qty": 1,
            "name": "Large Rock Jug",
            "brand": "Dinosaur Designs",
            "url": "https://shopphylum.com/products/large-rock-jug?variant=63459728228721",
            "price": 28000,
            "img": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_JUGROCKLG_large_rock_jug_cappuccino_001_13c41d40-bc06-4279-9468-a8de91790158.jpg?v=1783745843&width=600",
            "opt": "Color",
            "variants": [
              {
                "id": 63459728228721,
                "t": "Cappuccino",
                "p": 28000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_JUGROCKLG_large_rock_jug_cappuccino_001_13c41d40-bc06-4279-9468-a8de91790158.jpg?v=1783745843&width=600"
              },
              {
                "id": 64143199895921,
                "t": "Mint",
                "p": 28000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_JUGROCKLG_large_rock_jug_mint_001.jpg?v=1783745843&width=600"
              },
              {
                "id": 64143199928689,
                "t": "Chalk Swirl",
                "p": 28000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_JUGROCKLG_large_rock_jug_chalk_swirl_001.jpg?v=1783745843&width=600"
              },
              {
                "id": 64143199961457,
                "t": "Tortoise",
                "p": 28000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Dinosaur-Designs-JUGROCKLG-Large-Rock-Jug-TORTOISE_da8c89f0-2a4d-43aa-8aaa-1be8ab0c80d0.jpg?v=1783745843&width=600"
              },
              {
                "id": 67651078750577,
                "t": "Lagoon",
                "p": 28000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651078783345,
                "t": "Light Horn",
                "p": 28000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651078816113,
                "t": "Pollen",
                "p": 28000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651078848881,
                "t": "Sandy Pearl",
                "p": 28000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651078881649,
                "t": "Shell Pink",
                "p": 28000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 64143198650737,
            "qty": 1,
            "name": "Small Leaf Bowl",
            "brand": "Dinosaur Designs",
            "url": "https://shopphylum.com/products/small-leaf-bowl?variant=64143198650737",
            "price": 15000,
            "img": "assets/gift-guide/pairing-dinosaur-designs-small-leaf-bowl-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 64143198585201,
                "t": "Blossom",
                "p": 15000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Dinosaur-Designs-BWLLEAFSML-Small-Leaf-Bowl-BLOSSOM.jpg?v=1783745844&width=600"
              },
              {
                "id": 64143198650737,
                "t": "Mint",
                "p": 15000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Dinosaur-Designs-BWLLEAFSML-Small-Leaf-Bowl-MINT.jpg?v=1783745844&width=600"
              },
              {
                "id": 64143198683505,
                "t": "Chalk Swirl",
                "p": 15000,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Dinosaur-Designs-BWLLEAFSML-Small-Leaf-Bowl-CHALK-SWIRL.jpg?v=1783745844&width=600"
              },
              {
                "id": 67651074261361,
                "t": "Lagoon",
                "p": 15000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651074294129,
                "t": "Light Horn",
                "p": 15000,
                "a": 0,
                "i": ""
              },
              {
                "id": 67651074326897,
                "t": "Pollen",
                "p": 15000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651074359665,
                "t": "Sandy Pearl",
                "p": 15000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651074392433,
                "t": "Shell Pink",
                "p": 15000,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      }
    ],
    "name": "Memorable",
    "priceLabel": "Under $500",
    "cap": 50000,
    "heading": "Heirlooms in training.",
    "lede": "Built to last for decades and be talked about for at least as long."
  },
  {
    "id": "exceptional",
    "note": "Every set over $500.",
    "sets": [
      {
        "title": "The Long Table",
        "items": [
          {
            "id": 64143198421361,
            "qty": 1,
            "name": "Flow Salad Bowl",
            "brand": "Dinosaur Designs",
            "url": "https://shopphylum.com/products/flow-salad-bowl?variant=64143198421361",
            "price": 31000,
            "img": "assets/gift-guide/pairing-dinosaur-designs-flow-salad-bowl-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 64143198421361,
                "t": "Cappuccino",
                "p": 31000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_BWLFLOSAL_flow_salad_bowl_cappuccino_001.jpg?v=1783745629&width=600"
              },
              {
                "id": 67651069247857,
                "t": "Lagoon",
                "p": 31000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651069280625,
                "t": "Light Horn",
                "p": 31000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651069313393,
                "t": "Mint",
                "p": 31000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651069346161,
                "t": "Pollen",
                "p": 31000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651069378929,
                "t": "Sandy Pearl",
                "p": 31000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651069411697,
                "t": "Shell Pink",
                "p": 31000,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651069444465,
                "t": "Swirl Chalk",
                "p": 31000,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 64143202386289,
            "qty": 1,
            "name": "Long Stone Servers",
            "brand": "Dinosaur Designs",
            "url": "https://shopphylum.com/products/long-stone-servers?variant=64143202386289",
            "price": 12500,
            "img": "assets/gift-guide/pairing-dinosaur-designs-long-stone-servers-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 63225999720817,
                "t": "Cappuccino",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_cappuccino_002_c3946094-0adb-47c7-8bd7-6bd148f2ee51.jpg?v=1783746442&width=600"
              },
              {
                "id": 63225999753585,
                "t": "Lagoon",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_lagoon_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 63225999786353,
                "t": "Lemon",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Dinosaur-Designs-SVSSTOLNG-Long-Stone-Servers-LEMON2_cd30fabc-d768-4d3a-9844-c0726f723024.jpg?v=1783746442&width=600"
              },
              {
                "id": 63225999884657,
                "t": "Light Horn",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_light_horn_002_0c5ac730-2426-40c7-9192-0f50701064f4.jpg?v=1783746442&width=600"
              },
              {
                "id": 63225999917425,
                "t": "Mint",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_mint_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 63225999950193,
                "t": "Sky",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/LongStoneServers001_d908afac-7ac7-4e72-9a71-f960b492a7d2.png?v=1783746443&width=600"
              },
              {
                "id": 63225999982961,
                "t": "Chalk Swirl",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/26.02.24-ChalkServers0722copy_05202400-ffd2-4fd2-9882-b7ab5210efa4.jpg?v=1783746442&width=600"
              },
              {
                "id": 63226000015729,
                "t": "Rose Swirl",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_rose_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 63321543115121,
                "t": "Sandy Pearl",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/26.02.24-ChalkServers0714copy_6e56c9a5-a948-4dde-921c-d6d158486140.jpg?v=1783746442&width=600"
              },
              {
                "id": 63459738026353,
                "t": "Cocoa",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_cocoa_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 63459738091889,
                "t": "Mineral Swirl",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Dinosaur-Designs-SVSSTOLNG-Long-Stone-Servers-MINERAL-SWIRL2_15ef0cb1-faae-4acf-99a4-e54499e395ab.jpg?v=1783746442&width=600"
              },
              {
                "id": 63459738124657,
                "t": "Tortoise",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/30.10.23-resizefinal_6f17aa4e-389f-4413-8180-d0e47ae583fb.jpg?v=1783746443&width=600"
              },
              {
                "id": 63459738157425,
                "t": "White Marble",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/26.02.24-ChalkServers0717copy_dd669d26-13f1-4461-80ba-aa32908e9efa.jpg?v=1783746442&width=600"
              },
              {
                "id": 64143202386289,
                "t": "Blossom",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_blossom_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 64143202419057,
                "t": "Cranberry",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_cranberry_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 64143202451825,
                "t": "Dark Horn",
                "p": 12500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_dark_horn_002_f9756d75-9fac-428c-b8f8-446fbad175fc.jpg?v=1783746442&width=600"
              },
              {
                "id": 64143202517361,
                "t": "Slate",
                "p": 12500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/dinosaur_designs_SVSSTOLNG_long_stone_servers_slate_002.jpg?v=1783746442&width=600"
              },
              {
                "id": 67651168010609,
                "t": "Shell Pink",
                "p": 12500,
                "a": 1,
                "i": ""
              },
              {
                "id": 67651168043377,
                "t": "Pollen",
                "p": 12500,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 64130002321777,
            "qty": 1,
            "name": "Extra Large Salt/Pepper Mill",
            "brand": "David Mellor",
            "url": "https://shopphylum.com/products/extra-large-salt-pepper-mill?variant=64130002321777",
            "price": 12800,
            "img": "assets/gift-guide/pairing-david-mellor-extra-large-salt-pepper-mill-480.webp",
            "opt": "Finish",
            "variants": [
              {
                "id": 64130002321777,
                "t": "Black",
                "p": 12800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/davidmellor_pepperxl_1.jpg?v=1782851411&width=600"
              },
              {
                "id": 64130021392753,
                "t": "Natural",
                "p": 12800,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/davidmellor_saltxl_1.jpg?v=1782851486&width=600"
              }
            ]
          }
        ]
      },
      {
        "title": "Instant Classics",
        "items": [
          {
            "id": 55793281630577,
            "qty": 1,
            "name": "Aalto Vase 251MM",
            "brand": "Iittala",
            "url": "https://shopphylum.com/products/efetxsc6clt22amykivqumps?variant=55793281630577",
            "price": 30000,
            "img": "assets/gift-guide/pairing-iittala-aalto-vase-251mm-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 55793281630577,
                "t": "Linen",
                "p": 30000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Aalto_vase_251mm_linen_2500.webp?v=1761247002&width=600"
              },
              {
                "id": 55793281663345,
                "t": "Copper",
                "p": 30000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Aalto_vase_251mm_copper_2500.webp?v=1761247002&width=600"
              },
              {
                "id": 55793281696113,
                "t": "Dark Grey",
                "p": 30000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Aalto_vase_251mm_dark_grey_2500.webp?v=1761247002&width=600"
              },
              {
                "id": 68219104330097,
                "t": "Moss Green",
                "p": 30000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/ITTP87229_alt01.webp?v=1794686014&width=600"
              }
            ]
          },
          {
            "id": 55793444782449,
            "qty": 1,
            "name": "Large Wall Clock BC17",
            "brand": "Braun",
            "url": "https://shopphylum.com/products/braun-large-wall-clock-bc17?variant=55793444782449",
            "price": 11000,
            "img": "assets/gift-guide/pairing-braun-large-wall-clock-bc17-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 55793444782449,
                "t": "Black",
                "p": 11000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BC17B_Front_1.jpg?v=1793055011&width=600"
              },
              {
                "id": 55793444815217,
                "t": "White",
                "p": 11000,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/BNC017WHWH_21024.png?v=1793055010&width=600"
              }
            ]
          },
          {
            "id": 55793453367665,
            "qty": 1,
            "name": "Bernadotte Kettle",
            "brand": "Georg Jensen",
            "url": "https://shopphylum.com/products/bernadotte-kettle",
            "price": 29500,
            "img": "assets/gift-guide/pairing-georg-jensen-bernadotte-kettle-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793453367665,
                "t": "Default Title",
                "p": 29500,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Poolside Bubbly",
        "items": [
          {
            "id": 55793424859505,
            "qty": 1,
            "name": "Indulgence Grand Champagne Cooler",
            "brand": "Georg Jensen",
            "url": "https://shopphylum.com/products/indulgence-grand-champagne-cooler",
            "price": 54500,
            "img": "assets/gift-guide/pairing-georg-jensen-indulgence-grand-champagne-cooler-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 55793424859505,
                "t": "Default Title",
                "p": 54500,
                "a": 1,
                "i": ""
              }
            ]
          },
          {
            "id": 64122195607921,
            "qty": 2,
            "name": "Superglas Champagne Glasses, 2 ($14 each)",
            "brand": "Koziol",
            "url": "https://shopphylum.com/products/superglas-club-no-14-champagne-glass",
            "price": 1400,
            "img": "assets/gift-guide/pairing-koziol-superglas-champagne-glasses-2-14-each-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 64122195607921,
                "t": "Default Title",
                "p": 1400,
                "a": 1,
                "i": ""
              }
            ]
          }
        ]
      },
      {
        "title": "Clock Out",
        "items": [
          {
            "id": 67792067101041,
            "qty": 1,
            "name": "Hamburg Automatic Edition Marine",
            "brand": "Sternglas",
            "url": "https://shopphylum.com/products/sternglas-hamburg-automatic-edition-marine",
            "price": 61900,
            "img": "assets/gift-guide/pairing-sternglas-hamburg-automatic-edition-marine-480.webp",
            "opt": "",
            "variants": [
              {
                "id": 67792067101041,
                "t": "Default Title",
                "p": 61900,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/S02-HHM07-HE01_Hamburg_A_E_Marine_Heritage_dunkelbraun_frontal_grau.jpg?v=1792799126&width=600"
              }
            ]
          },
          {
            "id": 55793342087537,
            "qty": 1,
            "name": "Large Catchall Valet Tray",
            "brand": "ROYCE",
            "url": "https://shopphylum.com/products/rjaoolt7xb77bhzniuw4do27?variant=55793342087537",
            "price": 17500,
            "img": "assets/gift-guide/pairing-royce-large-catchall-valet-tray-480.webp",
            "opt": "Color",
            "variants": [
              {
                "id": 55793342087537,
                "t": "Dark Green",
                "p": 17500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Royce982_DkGr_2091wcf-750x750.jpg?v=1783272446&width=600"
              },
              {
                "id": 55793342153073,
                "t": "Tan",
                "p": 17500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/982-TAN-5_1-750x750.jpg?v=1782990516&width=600"
              },
              {
                "id": 55793342054769,
                "t": "Taupe",
                "p": 17500,
                "a": 1,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Royce982_TAUPE_4_0129wcf-750x750.jpg?v=1782990516&width=600"
              },
              {
                "id": 55793341989233,
                "t": "Orange",
                "p": 17500,
                "a": 0,
                "i": "https://cdn.shopify.com/s/files/1/0930/1491/7489/files/Royce982_BTON_5_3349wcf-750x750.jpg?v=1782990516&width=600"
              }
            ]
          }
        ]
      }
    ],
    "name": "Exceptional",
    "priceLabel": "$500+",
    "cap": null,
    "heading": "For the person who has everything.",
    "lede": "Except for this."
  }
];
