/* Sip and Chill Cafe — menu data, ordering cart, WhatsApp checkout, gallery. */

(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var PHONE = '918793941190';
  var MAP_URL = 'https://maps.app.goo.gl/omu11q3dMLSo987fA';
  var STORE_MODE = 'sc_mode';
  var STORE_CART = 'sc_cart';
  var STORE_NAME = 'sc_name';

  var IMG = {
    momos: ['images/momos-1.jpg', 'images/momos-2.jpg', 'images/momos-3.jpg'],
    wraps: ['images/wraps-1.jpg', 'images/wraps-2.jpg'],
    fries: ['images/fries-1.jpg', 'images/fries-2.jpg'],
    burger: ['images/burger-1.jpg', 'images/burger-2.jpg', 'images/burger-3.jpg'],
    nuggets: ['images/nuggets-1.jpg', 'images/nuggets-2.jpg'],
    pizza: ['images/pizza-1.jpg', 'images/pizza-2.jpg', 'images/pizza-3.jpg'],
    coffee: ['images/coffee-1.jpg', 'images/coffee-2.jpg'],
    coldcoffee: ['images/coldcoffee-1.jpg', 'images/coldcoffee-2.jpg'],
    sandwiches: ['images/sandwich-1.jpg', 'images/sandwich-2.jpg', 'images/sandwich-3.jpg'],
    maggi: ['images/maggi-1.jpg', 'images/maggi-2.jpg'],
    milkshake: ['images/milkshake-1.jpg', 'images/milkshake-2.jpg'],
    mocktails: ['images/mocktail-1.jpg', 'images/mocktail-2.jpg']
  };
  var _imgIdx = {};
  function pickImg(cat, id) {
    if (cat === 'combo' || cat === 'meal') {
      var key = (id + '').toLowerCase();
      for (var i = 0; i < COMBO_PHOTO.length; i++) {
        if (key.indexOf(COMBO_PHOTO[i][0]) !== -1) return 'images/' + COMBO_PHOTO[i][1] + '.jpg';
      }
      return 'images/pizza-1.jpg';
    }
    if (cat === 'extras') {
      return (id + '').indexOf('cheese') !== -1 ? 'images/pizza-1.jpg' : 'images/fries-1.jpg';
    }
    var list = IMG[cat];
    if (!list) return 'images/pizza-1.jpg';
    var n = (_imgIdx[cat] || 0);
    _imgIdx[cat] = n + 1;
    return list[n % list.length];
  }
  var COMBO_PHOTO = [
    ['pizza', 'pizza-1'], ['burger', 'burger-1'], ['fries', 'fries-1'],
    ['sandwich', 'sandwich-1'], ['roll', 'wraps-1'], ['wrap', 'wraps-1'],
    ['momos', 'momos-1']
  ];

  /* ---------- exact menu, transcribed from the cafe's printed menu ---------- */
  var ITEMS = [
    /* MOMOS (6 PCS) — Fried | Steam */
    { id: 'm veg momos', name: 'Veg Momos', cat: 'momos', img: 'images/momos-1.jpg', desc: 'Six classic veg dumplings, fried or steamed.', variants: [['Fried', 89], ['Steam', 89]] },
    { id: 'm corn momos', name: 'Corn Momos', cat: 'momos', img: 'images/momos-2.jpg', desc: 'Sweet corn filling in six soft dumplings.', variants: [['Fried', 99], ['Steam', 109]] },
    { id: 'm paneer momos', name: 'Paneer Momos', cat: 'momos', img: 'images/momos-3.jpg', desc: 'Soft paneer-filled dumplings, six per plate.', variants: [['Fried', 99], ['Steam', 109]] },
    { id: 'm pp veg momos', name: 'Peri-peri Veg Momos', cat: 'momos', img: 'images/momos-4.jpg', desc: 'Six fiery veg dumplings with peri-peri spice.', variants: [['Fried', 99]] },
    { id: 'm pp corn momos', name: 'Peri-peri Corn Momos', cat: 'momos', img: 'images/momos-5.jpg', desc: 'Sweet corn dumplings tossed in peri-peri spice.', variants: [['Fried', 109]] },
    { id: 'm pp paneer momos', name: 'Peri-peri Paneer Momos', cat: 'momos', img: 'images/momos-6.jpg', desc: 'Paneer dumplings with a peri-peri kick.', variants: [['Fried', 109]] },
    { id: 'm kurkure momos', name: 'Kurkure Momos', cat: 'momos', img: 'images/momos-7.jpg', desc: 'Crispy momos with a crunchy Kurkure coating.', variants: [['Fried', 99]] },

    /* WRAP (ROLLS) */
    { id: 'w veg roll', name: 'Veg Roll', cat: 'wraps', img: 'images/wraps-1.jpg', desc: 'Fresh veg filling rolled in a soft wrap.', variants: [['Regular', 79]] },
    { id: 'w paneer roll', name: 'Paneer Roll', cat: 'wraps', img: 'images/wraps-2.jpg', desc: 'Paneer and sauces wrapped to go.', variants: [['Regular', 89]] },
    { id: 'w corn roll', name: 'Corn Roll', cat: 'wraps', img: 'images/wraps-3.jpg', desc: 'Sweet corn and veggies in a soft roll.', variants: [['Regular', 89]] },
    { id: 'w makhani paneer roll', name: 'Makhani Paneer Roll', cat: 'wraps', img: 'images/wraps-4.jpg', desc: 'Paneer in a rich makhani sauce, rolled up.', variants: [['Regular', 99]] },
    { id: 'w loaded roll', name: 'Sip Chill Loaded Roll', cat: 'wraps', img: 'images/wraps-5.jpg', desc: 'Our loaded roll with extra filling and sauce.', variants: [['Regular', 119]] },

    /* FRENCH FRIES */
    { id: 'f salted', name: 'Salted Fries', cat: 'fries', img: 'images/fries-1.jpg', desc: 'Golden fries with a classic salt sprinkle.', variants: [['Regular', 79]] },
    { id: 'f peri', name: 'Peri-peri Fries', cat: 'fries', img: 'images/fries-2.jpg', desc: 'Crispy fries dusted with peri-peri spice.', variants: [['Regular', 89]] },
    { id: 'f mayo', name: 'Mayo Fries', cat: 'fries', img: 'images/fries-3.jpg', desc: 'Golden fries layered with creamy mayo.', variants: [['Regular', 89]] },
    { id: 'f schezwan mayo', name: 'Schezwan Mayo Fries', cat: 'fries', img: 'images/fries-4.jpg', desc: 'Fries with Schezwan mayo and a spicy kick.', variants: [['Regular', 99]] },
    { id: 'f cheese', name: 'Cheese Fries', cat: 'fries', img: 'images/fries-5.jpg', desc: 'Hot fries smothered in melted cheese.', variants: [['Regular', 109]] },
    { id: 'f cheese peri', name: 'Cheese Peri-peri Fries', cat: 'fries', img: 'images/fries-6.jpg', desc: 'Cheesy fries with a peri-peri seasoning.', variants: [['Regular', 109]] },

    /* BURGER — Aloo Tikki | Veg Tikki */
    { id: 'b classic plain', name: 'Classic Plain Burger', cat: 'burger', img: 'images/burger-1.jpg', desc: 'A simple, satisfying burger on a soft sesame bun.', variants: [['Aloo Tikki', 59], ['Veg Tikki', 69]] },
    { id: 'b plain cheese', name: 'Plain Cheese Burger', cat: 'burger', img: 'images/burger-2.jpg', desc: 'Classic patty with a slice of melted cheese.', variants: [['Aloo Tikki', 79], ['Veg Tikki', 89]] },
    { id: 'b veg', name: 'Veg Burger', cat: 'burger', img: 'images/burger-3.jpg', desc: 'Veg patty with fresh toppings and sauce.', variants: [['Aloo Tikki', 69], ['Veg Tikki', 79]] },
    { id: 'b veg cheese', name: 'Veg Cheese Burger', cat: 'burger', img: 'images/burger-4.jpg', desc: 'Veg patty, cheese and crunchy veggies.', variants: [['Aloo Tikki', 79], ['Veg Tikki', 89]] },
    { id: 'b corn', name: 'Corn Burger', cat: 'burger', img: 'images/burger-5.jpg', desc: 'Sweet corn patty with layered sauces.', variants: [['Aloo Tikki', 79], ['Veg Tikki', 89]] },
    { id: 'b corn cheese', name: 'Corn Cheese Burger', cat: 'burger', img: 'images/burger-6.jpg', desc: 'Corn patty with melted cheese and sauce.', variants: [['Aloo Tikki', 89], ['Veg Tikki', 99]] },
    { id: 'b paneer', name: 'Paneer Burger', cat: 'burger', img: 'images/burger-7.jpg', desc: 'Soft paneer patty with fresh toppings.', variants: [['Aloo Tikki', 79], ['Veg Tikki', 89]] },
    { id: 'b paneer cheese', name: 'Paneer Cheese Burger', cat: 'burger', img: 'images/burger-8.jpg', desc: 'Paneer patty topped with melted cheese.', variants: [['Aloo Tikki', 89], ['Veg Tikki', 99]] },
    { id: 'b double tikki', name: 'Double Tikki Burger', cat: 'burger', img: 'images/burger-9.jpg', desc: 'Two tikki patties for a bigger appetite.', variants: [['Aloo Tikki', 99], ['Veg Tikki', 119]] },
    { id: 'b veg double tikki', name: 'Veg Double Tikki Burger (All Veggies)', cat: 'burger', img: 'images/burger-10.jpg', desc: 'Two tikki patties loaded with all the veggies.', variants: [['Aloo Tikki', 109], ['Veg Tikki', 129]] },

    /* NUGGETS (6 PCS) — Regular | With Cheese */
    { id: 'n corn', name: 'Corn Nuggets', cat: 'nuggets', img: 'images/nuggets-1.jpg', desc: 'Six crispy corn nuggets, your way.', variants: [['Regular', 79], ['With Cheese', 99]] },
    { id: 'n chilli potato', name: 'Chilli Potato Nuggets', cat: 'nuggets', img: 'images/nuggets-2.jpg', desc: 'Six spicy potato nuggets with a chilli coating.', variants: [['Regular', 89], ['With Cheese', 109]] },
    { id: 'n pp corn', name: 'Peri-peri Corn Nuggets', cat: 'nuggets', img: 'images/nuggets-3.jpg', desc: 'Corn nuggets with a peri-peri dusting.', variants: [['Regular', 89], ['With Cheese', 109]] },
    { id: 'n pp chilli potato', name: 'Peri-peri Chilli Potato Nuggets', cat: 'nuggets', img: 'images/nuggets-4.jpg', desc: 'Potato nuggets with chilli and peri-peri spice.', variants: [['Regular', 99], ['With Cheese', 119]] },

    /* PIZZA — Small | Regular | Large */
    { id: 'p plain cheese', name: 'Plain Cheese Pizza', cat: 'pizza', img: 'images/pizza-1.jpg', desc: 'Classic cheese pizza on a crisp base.', variants: [['Small', 99], ['Regular', 129], ['Large', 239]] },
    { id: 'p margherita', name: 'Margherita Cheese Pizza', cat: 'pizza', img: 'images/pizza-2.jpg', desc: 'Tomato, mozzarella and a touch of basil.', variants: [['Small', 109], ['Regular', 149], ['Large', 269]] },
    { id: 'p cheese burst', name: 'Cheese Burst Pizza', cat: 'pizza', img: 'images/pizza-3.jpg', desc: 'A molten cheese centre in every bite.', variants: [['Small', 139], ['Regular', 179], ['Large', 279]] },
    { id: 'p onion', name: 'Onion Cheese Pizza', cat: 'pizza', img: 'images/pizza-4.jpg', desc: 'Sweet onion and cheese on a tomato base.', variants: [['Small', 119], ['Regular', 149], ['Large', 259]] },
    { id: 'p tomato', name: 'Tomato Cheese Pizza', cat: 'pizza', img: 'images/pizza-5.jpg', desc: 'Fresh tomato and melted cheese.', variants: [['Small', 119], ['Regular', 149], ['Large', 269]] },
    { id: 'p mix veg', name: 'Mix-veg Cheese Pizza', cat: 'pizza', img: 'images/pizza-6.jpg', desc: 'A colourful mix of vegetables and cheese.', variants: [['Small', 129], ['Regular', 159], ['Large', 279]] },
    { id: 'p paneer', name: 'Paneer Cheese Pizza', cat: 'pizza', img: 'images/pizza-7.jpg', desc: 'Soft paneer cubes over a cheesy base.', variants: [['Small', 149], ['Regular', 169], ['Large', 289]] },
    { id: 'p sweet corn', name: 'Sweet Corn Cheese Pizza', cat: 'pizza', img: 'images/pizza-8.jpg', desc: 'Sweet corn and melted cheese.', variants: [['Small', 139], ['Regular', 169], ['Large', 289]] },
    { id: 'p paneer tikka', name: 'Paneer Tikka Cheese Pizza', cat: 'pizza', img: 'images/pizza-9.jpg', desc: 'Spiced paneer tikka with cheese.', variants: [['Small', 159], ['Regular', 189], ['Large', 299]] },
    { id: 'p makhani paneer', name: 'Makhani Paneer Cheese Pizza', cat: 'pizza', img: 'images/pizza-10.jpg', desc: 'Paneer in a creamy makhani sauce.', variants: [['Small', 169], ['Regular', 199], ['Large', 319]] },
    { id: 'p loaded', name: 'Sip Chill Special Loaded Pizza', cat: 'pizza', img: 'images/pizza-11.jpg', desc: 'Our signature pizza, loaded with toppings.', variants: [['Small', 189], ['Regular', 229], ['Large', 349]] },

    /* HOT COFFEE — Small */
    { id: 'h milk', name: 'Milk Coffee', cat: 'coffee', img: 'images/coffee-1.jpg', desc: 'Smooth, creamy milk coffee.', variants: [['Small', 39]] },
    { id: 'h black', name: 'Black Coffee', cat: 'coffee', img: 'images/coffee-2.jpg', desc: 'Rich and bold black coffee.', variants: [['Small', 39]] },
    { id: 'h hazelnut', name: 'Hazelnut Coffee', cat: 'coffee', img: 'images/coffee-3.jpg', desc: 'Warm coffee with a hazelnut twist.', variants: [['Small', 49]] },
    { id: 'h chocolate', name: 'Chocolate Coffee', cat: 'coffee', img: 'images/coffee-4.jpg', desc: 'Coffee meets chocolate — sweet and smooth.', variants: [['Small', 59]] },

    /* SANDWICHES — Regular */
    { id: 's veg', name: 'Veg Sandwich', cat: 'sandwiches', img: 'images/sandwich-1.jpg', desc: 'Fresh veg filling in toasted bread.', variants: [['Regular', 79]] },
    { id: 's veg cheese', name: 'Veg Cheese Sandwich', cat: 'sandwiches', img: 'images/sandwich-2.jpg', desc: 'Veg filling with melted cheese.', variants: [['Regular', 89]] },
    { id: 's corn', name: 'Corn Sandwich', cat: 'sandwiches', img: 'images/sandwich-3.jpg', desc: 'Sweet corn and veggies in a sandwich.', variants: [['Regular', 89]] },
    { id: 's corn cheese', name: 'Corn Cheese Sandwich', cat: 'sandwiches', img: 'images/sandwich-4.jpg', desc: 'Corn and cheese in toasted bread.', variants: [['Regular', 99]] },
    { id: 's paneer', name: 'Paneer Sandwich', cat: 'sandwiches', img: 'images/sandwich-5.jpg', desc: 'Paneer filling in soft, toasted bread.', variants: [['Regular', 99]] },
    { id: 's paneer cheese', name: 'Paneer Cheese Sandwich', cat: 'sandwiches', img: 'images/sandwich-6.jpg', desc: 'Paneer and cheese, toasted to perfection.', variants: [['Regular', 109]] },
    { id: 's bread butter', name: 'Bread Butter Sandwich', cat: 'sandwiches', img: 'images/sandwich-7.jpg', desc: 'Simple buttered bread, done right.', variants: [['Regular', 69]] },
    { id: 's special', name: 'Sip Chill Special Sandwich', cat: 'sandwiches', img: 'images/sandwich-8.jpg', desc: 'Our house special with a generous filling.', variants: [['Regular', 119]] },

    /* SIP CHILL SPECIAL COLD COFFEE — Regular | With Ice Cream */
    { id: 'c thick', name: 'Thick Cold Coffee', cat: 'coldcoffee', img: 'images/coldcoffee-1.jpg', desc: 'Rich and creamy thick cold coffee.', variants: [['Regular', 59], ['With Ice Cream', 79]] },
    { id: 'c chocolate', name: 'Chocolate Cold Coffee', cat: 'coldcoffee', img: 'images/coldcoffee-2.jpg', desc: 'Cold coffee with a chocolate swirl.', variants: [['Regular', 59], ['With Ice Cream', 79]] },
    { id: 'c oreo', name: 'Oreo Cold Coffee', cat: 'coldcoffee', img: 'images/coldcoffee-3.jpg', desc: 'Cookies-and-cream cold coffee.', variants: [['Regular', 59], ['With Ice Cream', 79]] },
    { id: 'c hazelnut', name: 'Hazelnut Cold Coffee', cat: 'coldcoffee', img: 'images/coldcoffee-4.jpg', desc: 'Cold coffee with hazelnut flavour.', variants: [['Regular', 79], ['With Ice Cream', 89]] },
    { id: 'c kitkat', name: 'Kit Kat Cold Coffee', cat: 'coldcoffee', img: 'images/coldcoffee-5.jpg', desc: 'Chocolatey cold coffee with Kit Kat.', variants: [['Regular', 69], ['With Ice Cream', 89]] },
    { id: 'c ice coke', name: 'Ice Coke', cat: 'coldcoffee', img: 'images/coldcoffee-6.jpg', desc: 'Chilled Coca-Cola, one regular serve.', variants: [['Regular', 45]] },

    /* MAGGI — Regular | With Cheese */
    { id: 'g plain', name: 'Plain Maggi', cat: 'maggi', img: 'images/maggi-1.jpg', desc: 'Classic masala maggi, simple and comforting.', variants: [['Regular', 59], ['With Cheese', 79]] },
    { id: 'g veg masala', name: 'Veg Masala Maggi', cat: 'maggi', img: 'images/maggi-2.jpg', desc: 'Maggi tossed with veg and masala.', variants: [['Regular', 69], ['With Cheese', 89]] },
    { id: 'g corn', name: 'Corn Maggi', cat: 'maggi', img: 'images/maggi-3.jpg', desc: 'Maggi with sweet corn and spices.', variants: [['Regular', 79], ['With Cheese', 99]] },
    { id: 'g peri', name: 'Peri-peri Veg Maggi', cat: 'maggi', img: 'images/maggi-4.jpg', desc: 'Spicy peri-peri veg maggi.', variants: [['Regular', 79], ['With Cheese', 99]] },
    { id: 'g paneer', name: 'Paneer Maggi', cat: 'maggi', img: 'images/maggi-5.jpg', desc: 'Maggi with soft paneer cubes.', variants: [['Regular', 89], ['With Cheese', 99]] },

    /* MILKSHAKE — Regular */
    { id: 'k vanilla', name: 'Vanilla Milk Shake', cat: 'milkshake', img: 'images/milkshake-1.jpg', desc: 'Classic, creamy vanilla milkshake.', variants: [['Regular', 79]] },
    { id: 'k oreo', name: 'Oreo Milk Shake', cat: 'milkshake', img: 'images/milkshake-2.jpg', desc: 'Thick milkshake blended with Oreo.', variants: [['Regular', 89]] },
    { id: 'k kitkat', name: 'Kit Kat Milk Shake', cat: 'milkshake', img: 'images/milkshake-3.jpg', desc: 'Chocolate milkshake with Kit Kat.', variants: [['Regular', 89]] },
    { id: 'k butterscotch', name: 'Butterscotch Milk Shake', cat: 'milkshake', img: 'images/milkshake-4.jpg', desc: 'Sweet, creamy butterscotch milkshake.', variants: [['Regular', 99]] },
    { id: 'k strawberry', name: 'Strawberry Milk Shake', cat: 'milkshake', img: 'images/milkshake-5.jpg', desc: 'Strawberry flavour in a creamy shake.', variants: [['Regular', 89]] },

    /* MOCKTAILS — Regular */
    { id: 't mint', name: 'Mint Mojito', cat: 'mocktails', img: 'images/mocktail-1.jpg', desc: 'Cool mint and lime mojito.', variants: [['Regular', 89]] },
    { id: 't green apple', name: 'Green Apple Mojito', cat: 'mocktails', img: 'images/mocktail-2.jpg', desc: 'Crisp green apple with mint.', variants: [['Regular', 89]] },
    { id: 't watermelon', name: 'Watermelon Mojito', cat: 'mocktails', img: 'images/mocktail-3.jpg', desc: 'Refreshing watermelon and mint.', variants: [['Regular', 89]] },
    { id: 't blue', name: 'Blue Curacao Mojito', cat: 'mocktails', img: 'images/mocktail-4.jpg', desc: 'A cool, blue citrus mojito.', variants: [['Regular', 89]] },

    /* EXTRAS */
    { id: 'x pizza cheese', name: 'Extra Pizza Cheese', cat: 'extras', img: pickImg('extras', 'x pizza cheese'), desc: 'Add extra cheese to your pizza.', variants: [['Regular', 30]] },
    { id: 'x cheese', name: 'Extra Cheese', cat: 'extras', img: pickImg('extras', 'x cheese'), desc: 'An extra helping of cheese.', variants: [['Regular', 20]] },
    { id: 'x peri', name: 'Extra Peri-peri', cat: 'extras', img: pickImg('extras', 'x peri'), desc: 'Extra peri-peri seasoning.', variants: [['Regular', 20]] },
    { id: 'x mayo', name: 'Extra Mayonnaise', cat: 'extras', img: pickImg('extras', 'x mayo'), desc: 'Extra creamy mayonnaise.', variants: [['Regular', 20]] },

    /* COMBO OFFERS (PURE VEG) */
    { id: 'co burger coke', name: 'Burger + Coke', cat: 'combo', img: pickImg('combo', 'co burger coke'), desc: 'A burger paired with a chilled Coke.', variants: [['Regular', 99]] },
    { id: 'co fries coke', name: 'Salted Fries + Coke', cat: 'combo', img: pickImg('combo', 'co fries coke'), desc: 'Classic salted fries with a Coke.', variants: [['Regular', 99]] },
    { id: 'co sandwich coke', name: 'Veg Grilled Sandwich + Coke', cat: 'combo', img: pickImg('combo', 'co sandwich coke'), desc: 'Grilled veg sandwich with a Coke.', variants: [['Regular', 109]] },
    { id: 'co roll coffee', name: 'Veg Paneer Roll + Coffee', cat: 'combo', img: pickImg('combo', 'co roll coffee'), desc: 'Paneer roll with a hot coffee.', variants: [['Regular', 129]] },
    { id: 'co momos cold', name: 'Veg Momos + Cold Coffee', cat: 'combo', img: pickImg('combo', 'co momos cold'), desc: 'Six veg momos with cold coffee.', variants: [['Regular', 139]] },
    { id: 'co pizza cold', name: 'Plain Cheese Pizza + Cold Coffee', cat: 'combo', img: pickImg('combo', 'co pizza cold'), desc: 'Cheese pizza with cold coffee.', variants: [['Regular', 139]] },
    { id: 'co paneer sandwich cold', name: 'Paneer Cheese Sandwich + Cold Coffee', cat: 'combo', img: pickImg('combo', 'co paneer sandwich cold'), desc: 'Paneer cheese sandwich with cold coffee.', variants: [['Regular', 149]] },

    /* SPECIAL MEAL COMBO */
    { id: 'sm veg pizza', name: 'Veg Pizza + Fries + Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm veg pizza'), desc: 'A complete meal: pizza, fries and cold coffee.', variants: [['Small', 239], ['Regular', 269], ['Large', 369]] },
    { id: 'sm paneer pizza', name: 'Paneer Pizza + Fries & Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm paneer pizza'), desc: 'Paneer pizza with fries and cold coffee.', variants: [['Small', 249], ['Regular', 289], ['Large', 389]] },
    { id: 'sm corn pizza', name: 'Corn Pizza + Fries + Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm corn pizza'), desc: 'Corn pizza with fries and cold coffee.', variants: [['Small', 249], ['Regular', 289], ['Large', 389]] },
    { id: 'sm two pizza', name: '2 Pizza (Paneer + Veg) + 2 Fries + 2 Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm two pizza'), desc: 'A full meal made for two.', variants: [['Small', 479], ['Regular', 579], ['Large', 759]] },
    { id: 'sm two burgers', name: '2 Plain Burger + 1 Fries + 2 Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm two burgers'), desc: 'Two burgers, fries and two cold coffees.', variants: [['Regular', 309]] },
    { id: 'sm two sandwiches', name: '2 Sandwich + 1 Fries + 2 Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm two sandwiches'), desc: 'Two sandwiches, fries and two cold coffees.', variants: [['Regular', 359]] },
    { id: 'sm two wraps', name: '2 Wrap + 2 Cold Coffee', cat: 'meal', img: pickImg('meal', 'sm two wraps'), desc: 'Two wraps with two cold coffees.', variants: [['Regular', 259]] }
  ];

  var CATEGORIES = [
    { id: 'all', label: 'All Items' },
    { id: 'momos', label: 'Momos' },
    { id: 'burger', label: 'Burgers' },
    { id: 'pizza', label: 'Pizza' },
    { id: 'wraps', label: 'Wraps & Rolls' },
    { id: 'fries', label: 'French Fries' },
    { id: 'nuggets', label: 'Nuggets' },
    { id: 'coffee', label: 'Hot Coffee' },
    { id: 'coldcoffee', label: 'Cold Coffee' },
    { id: 'sandwiches', label: 'Sandwiches' },
    { id: 'maggi', label: 'Maggi' },
    { id: 'milkshake', label: 'Milkshakes' },
    { id: 'mocktails', label: 'Mocktails' },
    { id: 'extras', label: 'Extras' }
  ];

  var ITEM_BY_ID = {};
  var MENU = ITEMS.slice();
  var menuSource = 'fallback';
  var SB = null;

  function indexMenu() {
    ITEM_BY_ID = {};
    MENU.forEach(function (it) { ITEM_BY_ID[it.id] = it; });
  }
  indexMenu();

  /* ---------- Supabase: live menu, with hardcoded fallback ---------- */
  function initSupabase() {
    // One shared client for menu, orders and auth.
    if (window.SipChillAuth && window.SipChillAuth.getClient) return window.SipChillAuth.getClient();
    return null;
  }

  function normalizeRow(row) {
    var fallback = ITEM_BY_ID[row.id] || {};
    var variants = Array.isArray(row.variants) ? row.variants.map(function (v) {
      if (Array.isArray(v)) return [String(v[0]), Number(v[1])];
      if (v && typeof v === 'object') return [String(v.label), Number(v.price)];
      return null;
    }).filter(function (v) { return v && isFinite(v[1]); }) : [];
    if (!variants.length) return null;
    return {
      id: String(row.id),
      name: String(row.name || fallback.name || row.id),
      cat: String(row.category || fallback.cat || 'extras'),
      img: String(row.img || fallback.img || 'images/pizza-1.jpg'),
      desc: String(row.description == null ? (fallback.desc || '') : row.description),
      variants: variants,
      is_veg: row.is_veg !== false,
      is_available: row.is_available !== false,
      sort_order: Number(row.sort_order || 0)
    };
  }

  function loadMenuFromSupabase(done) {
    SB = initSupabase();
    if (!SB) { done(false); return; }
    var finished = false;
    var guard = setTimeout(function () {
      if (!finished) { finished = true; done(false); }
    }, 6000);
    try {
      SB.from('menu_items')
        .select('*')
        .eq('is_available', true)
        .order('sort_order', { ascending: true })
        .then(function (res) {
          if (finished) return;
          finished = true;
          clearTimeout(guard);
          var rows = (res && res.data) || [];
          if ((res && res.error) || !rows.length) { done(false); return; }
          var parsed = rows.map(normalizeRow).filter(Boolean);
          if (!parsed.length) { done(false); return; }
          MENU = parsed;
          menuSource = 'supabase';
          indexMenu();
          done(true);
        })
        .catch(function () {
          if (finished) return;
          finished = true;
          clearTimeout(guard);
          done(false);
        });
    } catch (e) {
      finished = true;
      clearTimeout(guard);
      done(false);
    }
  }

  /* ---------- state (persisted) ---------- */
  var mode = safeGet(STORE_MODE) || 'Delivery';
  var cart = readCart();
  var customerName = safeGet(STORE_NAME) || '';
  var currentUser = null;
  var customerProfile = null;
  var customerMobile = '';
  var customerAddress = '';
  var orderColumnsState = 'unknown'; // unknown | yes | no (migration not applied yet)
  var activeCategory = 'all';

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }
  function readCart() {
    try {
      var parsed = JSON.parse(safeGet(STORE_CART) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (c) {
        return ITEM_BY_ID[c.id] && typeof c.price === 'number' && c.qty > 0;
      });
    } catch (e) { return []; }
  }
  function saveCart() { safeSet(STORE_CART, JSON.stringify(cart)); }

  /* ---------- customer account + checkout details ---------- */
  function A() { return window.SipChillAuth; }

  function showCheckoutError(msg) {
    var el = $('#checkoutError');
    el.textContent = msg || '';
    el.hidden = !msg;
  }

  function validateCheckout() {
    customerName = $('#customerName').value.trim();
    customerMobile = A() ? A().digits($('#customerMobile').value) : $('#customerMobile').value.replace(/\D/g, '');
    customerAddress = $('#customerAddress').value.trim();
    safeSet(STORE_NAME, customerName);
    var err = '';
    if (customerName.length < 2) err = 'Please enter your name for the order.';
    else if (!A() || !A().isValidMobile(customerMobile)) err = 'Please enter a valid 10-digit Indian mobile number.';
    else if (mode === 'Delivery' && !customerAddress) err = 'Please enter your delivery address.';
    showCheckoutError(err);
    return !err;
  }

  function applyAuthState(user) {
    currentUser = user || null;
    var loggedIn = !!currentUser;
    $('#authLink').hidden = loggedIn;
    $('#userMenu').hidden = !loggedIn;
    if (!loggedIn) {
      var wasLoggedIn = !!customerProfile;
      customerProfile = null;
      $('#customerName').readOnly = false;
      $('#customerMobile').readOnly = false;
      if (wasLoggedIn) {
        $('#customerMobile').value = '';
        $('#customerAddress').value = '';
        customerMobile = '';
        customerAddress = '';
      }
      $('#guestNote').textContent = 'Guest checkout is welcome. Please add your name, mobile number and address.';
      return Promise.resolve();
    }
    var md = A() ? A().profileFromMetadata(currentUser) : { name: '' };
    $('#userName').textContent = md.name || 'My Account';
    if (!A()) return Promise.resolve();
    return A().getProfile(currentUser).then(function (p) {
      customerProfile = p;
      customerName = p.name || customerName;
      customerMobile = p.mobile || customerMobile;
      customerAddress = p.address || '';
      $('#customerName').value = customerName;
      $('#customerMobile').value = customerMobile;
      $('#customerAddress').value = customerAddress;
      $('#customerName').readOnly = !!p.name;
      $('#customerMobile').readOnly = !!p.mobile;
      $('#userName').textContent = p.name || 'My Account';
      $('#guestNote').textContent = 'Signed in as ' + (p.name || 'customer') + '. Your details are filled in; you can edit the address for this order.';
      safeSet(STORE_NAME, customerName);
    });
  }

  function initAuth() {
    if (!A()) return;
    SB = SB || initSupabase();
    A().onChange(function (event, session) {
      if (event === 'SIGNED_OUT') applyAuthState(null);
      else if (session && session.user) applyAuthState(session.user);
    });
    A().getSession().then(function (res) {
      applyAuthState(res && res.data && res.data.session && res.data.session.user || null);
    }).catch(function () { applyAuthState(null); });
  }

  function escapeHTML(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function openOrders() {
    $('#ordersModal').hidden = false;
    document.body.style.overflow = 'hidden';
    loadMyOrders();
  }
  function closeOrders() {
    $('#ordersModal').hidden = true;
    document.body.style.overflow = '';
  }

  function loadMyOrders() {
    var list = $('#ordersList');
    SB = SB || initSupabase();
    if (!currentUser || !SB) {
      list.innerHTML = '<p class="orders-empty">Please sign in to see your orders.</p>';
      return;
    }
    list.innerHTML = '<p class="orders-empty">Loading your orders...</p>';
    SB.from('orders')
      .select('id,created_at,mode,total,status,customer_name,items')
      .eq('customer_id', currentUser.id)
      .order('created_at', { ascending: false })
      .limit(50)
      .then(function (res) {
        if (res && res.error) {
          list.innerHTML = '<p class="orders-empty">Your orders could not be loaded yet. Please try again later.</p>';
          return;
        }
        var rows = (res && res.data) || [];
        if (!rows.length) {
          list.innerHTML = '<p class="orders-empty">No orders yet. Your orders will appear here after you place one.</p>';
          return;
        }
        list.innerHTML = rows.map(function (row) {
          var items = Array.isArray(row.items) ? row.items.map(function (it) {
            return (it.qty || 1) + ' x ' + (it.name || 'Item');
          }).join(', ') : '';
          var when = new Date(row.created_at);
          var date = isNaN(when.getTime()) ? '' : when.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
          return '<article class="order-row">' +
            '<div class="order-row-top"><strong>' + escapeHTML(row.mode || 'Order') + ' &middot; ' + inr(row.total || 0) + '</strong>' +
            '<span class="order-status status-' + escapeHTML(String(row.status || 'new').toLowerCase()) + '">' + escapeHTML(row.status || 'new') + '</span></div>' +
            '<div class="order-row-meta">' + escapeHTML(date) + ' &middot; Order #' + escapeHTML(String(row.id).slice(0, 8)) + '</div>' +
            (items ? '<div class="order-row-items">' + escapeHTML(items) + '</div>' : '') +
            '</article>';
        }).join('');
      })
      .catch(function () {
        list.innerHTML = '<p class="orders-empty">Your orders could not be loaded yet. Please try again later.</p>';
      });
  }

  function inr(n) { return '\u20B9' + Number(n).toLocaleString('en-IN'); }
  function rupees(n) { return 'Rs ' + Number(n).toLocaleString('en-IN'); }
  function itemKey(id, vi) { return id + '|' + vi; }

  /* ---------- toast ---------- */
  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2300);
  }

  /* ---------- render menu ---------- */
  function cardHTML(it) {
    var multi = it.variants.length > 1;
    var firstPrice = it.variants[0][1];
    var opts = it.variants.map(function (v, i) {
      return '<option value="' + i + '">' + v[0] + ' \u2014 ' + inr(v[1]) + '</option>';
    }).join('');
    var select = multi
      ? '<div class="variant-label">Choose option</div>' +
        '<select class="variant-select" data-variant-for="' + it.id + '" aria-label="Choose option for ' + it.name + '">' + opts + '</select>'
      : '';
    return '' +
      '<article class="menu-card">' +
        (it.cat === 'extras' ? '' : '<div class="menu-img"><img src="' + it.img + '" alt="' + it.name + '" loading="lazy"></div>') +
        '<div class="menu-body">' +
          '<h3><span class="veg-badge veg-badge-inline" title="Pure Veg"><span></span></span>' + it.name + '</h3>' +
          '<p class="menu-desc">' + it.desc + '</p>' +
          select +
          '<div class="menu-card-bottom">' +
            '<div class="price" data-price-for="' + it.id + '">' + inr(firstPrice) +
              (multi ? '<small>starting at</small>' : '') +
            '</div>' +
            '<button type="button" class="add-btn" data-add="' + it.id + '">+ Add</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderMenu() {
    var list = MENU.filter(function (it) {
      return activeCategory === 'all' ? it.cat !== 'combo' && it.cat !== 'meal' : it.cat === activeCategory;
    });
    $('#menuGrid').innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p class="menu-empty">No items in this category right now.</p>';
  }

  function renderCategories() {
    $('#categoryBar').innerHTML = CATEGORIES.map(function (c) {
      return '<button type="button" class="cat-chip' + (c.id === activeCategory ? ' is-active' : '') +
        '" data-cat="' + c.id + '" role="tab" aria-selected="' + (c.id === activeCategory) + '">' + c.label + '</button>';
    }).join('');
  }

  function renderCombos() {
    var combos = MENU.filter(function (it) { return it.cat === 'combo'; });
    var meals = MENU.filter(function (it) { return it.cat === 'meal'; });
    $('#comboGrid').innerHTML = combos.map(comboHTML).join('');
    $('#mealGrid').innerHTML = meals.map(comboHTML).join('');
  }

  function comboHTML(it) {
    var multi = it.variants.length > 1;
    var opts = it.variants.map(function (v, i) {
      return '<option value="' + i + '">' + v[0] + ' \u2014 ' + inr(v[1]) + '</option>';
    }).join('');
    var select = multi
      ? '<select class="variant-select" data-variant-for="' + it.id + '" aria-label="Choose size for ' + it.name + '">' + opts + '</select>'
      : '';
    return '' +
      '<article class="combo-card">' +
        '<div class="combo-img"><img src="' + it.img + '" alt="' + it.name + '" loading="lazy"></div>' +
        '<div class="combo-tag">' + (it.cat === 'combo' ? 'Combo Offer' : 'Meal Combo') + '</div>' +
        '<h4>' + it.name + '</h4>' +
        '<p class="combo-desc">' + it.desc + '</p>' +
        select +
        '<div class="combo-bottom">' +
          '<div class="combo-price" data-price-for="' + it.id + '">' + inr(it.variants[0][1]) +
            (multi ? '<small>starting at</small>' : '') +
          '</div>' +
          '<button type="button" class="combo-add" data-add="' + it.id + '" aria-label="Add ' + it.name + '">+</button>' +
        '</div>' +
      '</article>';
  }

  /* ---------- cart ---------- */
  function cartCount() {
    return cart.reduce(function (n, c) { return n + c.qty; }, 0);
  }
  function cartTotal() {
    return cart.reduce(function (n, c) { return n + c.price * c.qty; }, 0);
  }

  function addToCart(id, vi) {
    var it = ITEM_BY_ID[id];
    if (!it) return;
    var variant = it.variants[vi];
    if (!variant) return;
    var key = itemKey(id, vi);
    var found = cart.filter(function (c) { return c.key === key; })[0];
    if (found) {
      found.qty += 1;
    } else {
      cart.push({
        key: key, id: id, name: it.name,
        variant: it.variants.length > 1 ? variant[0] : '',
        price: variant[1], qty: 1, img: it.img
      });
    }
    saveCart();
    refreshCart();
    var badge = $('#cartCount');
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
    toast(it.name + (it.variants.length > 1 ? ' (' + variant[0] + ')' : '') + ' added to order');
  }

  function changeQty(key, delta) {
    cart = cart.filter(function (c) {
      if (c.key !== key) return true;
      c.qty += delta;
      return c.qty > 0;
    });
    saveCart();
    refreshCart();
  }

  function removeItem(key) {
    cart = cart.filter(function (c) { return c.key !== key; });
    saveCart();
    refreshCart();
  }

  function refreshCart() {
    var count = cartCount();
    var badge = $('#cartCount');
    badge.textContent = count;
    badge.style.display = count ? 'grid' : 'grid';
    $('#cartTotal').textContent = inr(cartTotal());
    $('#cartModeTitle').textContent = mode + ' Order';
    $$('#cartModeMini .mode-option').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.mode === mode);
    });

    var body = $('#cartBody');
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty">' +
        '<svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.2 14.8h9.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 21.13 6H6.05l-.94-2H2v2h2l3.6 7.59-1.35 2.44C5.6 16.37 6.48 18 8 18h11v-2H8z"/></svg>' +
        '<h3>Your order is empty</h3><p>Browse the menu and add something delicious.</p></div>';
      return;
    }
    body.innerHTML = cart.map(function (c) {
      return '' +
        '<div class="cart-item">' +
          '<img class="cart-item-img" src="' + c.img + '" alt="">' +
          '<div class="cart-item-info">' +
            '<div class="cart-item-name">' + c.name + '</div>' +
            (c.variant ? '<div class="cart-item-variant">' + c.variant + '</div>' : '') +
            '<div class="cart-item-bottom">' +
              '<div class="qty-control">' +
                '<button type="button" data-qty="-1" data-key="' + c.key + '" aria-label="Decrease quantity">\u2212</button>' +
                '<span>' + c.qty + '</span>' +
                '<button type="button" data-qty="1" data-key="' + c.key + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<span class="cart-item-price">' + inr(c.price * c.qty) + '</span>' +
            '</div>' +
            '<button type="button" class="cart-remove" data-remove="' + c.key + '">Remove</button>' +
          '</div>' +
        '</div>';
    }).join('');
  }

  /* ---------- checkout ---------- */
  function buildOrderMessage() {
    var name = (customerName || '').trim() || 'Guest';
    var lines = [];
    lines.push('Sip and Chill Cafe \u2014 New Order');
    lines.push('Mode: ' + mode);
    lines.push('Name: ' + name);
    lines.push('Mobile: +91 ' + (customerMobile || 'Not provided'));
    if (mode === 'Delivery') lines.push('Address: ' + (customerAddress || 'Not provided'));
    lines.push('');
    cart.forEach(function (c) {
      lines.push(c.qty + ' x ' + c.name + (c.variant ? ' (' + c.variant + ')' : '') + ' \u2014 ' + rupees(c.price * c.qty));
    });
    lines.push('');
    lines.push('Total: ' + rupees(cartTotal()));
    lines.push('');
    lines.push('Please confirm my order and let me know the preparation time. Thank you!');
    return lines.join('\n');
  }

  function buildWhatsAppUrl() {
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(buildOrderMessage());
  }

  /* ---------- order: save to Supabase, then always open WhatsApp ---------- */
  function orderPayload() {
    var payload = {
      customer_name: (customerName || '').trim() || 'Guest',
      customer_mobile: customerMobile || '',
      customer_address: mode === 'Delivery' ? customerAddress : '',
      customer_id: currentUser ? currentUser.id : null,
      mode: mode,
      items: cart.map(function (c) {
        return { id: c.id, name: c.name, variant: c.variant || '', qty: c.qty, price: c.price };
      }),
      total: cartTotal(),
      status: 'new'
    };
    return payload;
  }

  function legacyPayload(payload) {
    return {
      customer_name: payload.customer_name,
      mode: payload.mode,
      items: payload.items,
      total: payload.total,
      status: payload.status
    };
  }

  function schemaError(res) {
    if (!res || !res.error) return false;
    var text = String(res.error.message || res.error.hint || '');
    return /column|customer_id|customer_mobile|customer_address|42703|PGRST204/i.test(text);
  }

  function saveOrder(payload) {
    SB = SB || initSupabase();
    if (!SB) return Promise.resolve({ error: null, skipped: true });
    var body = orderColumnsState === 'no' ? legacyPayload(payload) : payload;
    return SB.from('orders').insert([body]).then(function (res) {
      if (orderColumnsState === 'unknown' && schemaError(res)) {
        // Until the migration is applied, save with the original columns only.
        orderColumnsState = 'no';
        return SB.from('orders').insert([legacyPayload(payload)]);
      }
      if (res && !res.error) orderColumnsState = 'yes';
      return res;
    });
  }

  function openWhatsApp(url) {
    // __SC_TEST_OPEN__ lets automated tests observe the link without leaving the page.
    if (typeof window.__SC_TEST_OPEN__ === 'function') {
      window.__SC_TEST_OPEN__(url);
      return;
    }
    window.location.href = url;
  }

  function placeOrder() {
    if (!cart.length) { toast('Your order is empty \u2014 add items first'); return; }
    if (!validateCheckout()) { toast('Please complete your order details'); return; }
    var payload = orderPayload();
    var url = buildWhatsAppUrl();
    if (window.SipAndChill) {
      window.SipAndChill.lastOrderPayload = payload;
      window.SipAndChill.lastOrderMessage = buildOrderMessage();
    }
    var opened = false;
    function finish() { if (!opened) { opened = true; openWhatsApp(url); } }

    SB = SB || initSupabase();
    try {
      Promise.race([
        saveOrder(payload),
        new Promise(function (resolve) {
          setTimeout(function () { resolve({ error: new Error('database timeout') }); }, 5000);
        })
      ]).then(function (res) {
        if (res && res.error && window.console) console.warn('Order not saved to database:', res.error.message);
        finish();
      }).catch(function () { finish(); });
    } catch (e) { finish(); }
  }

  /* ---------- drawer ---------- */
  var drawer = $('#cartDrawer');
  var overlay = $('#drawerOverlay');
  function openCart() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------- order mode ---------- */
  function setMode(newMode) {
    mode = newMode;
    safeSet(STORE_MODE, mode);
    $$('.mode-option').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.mode === mode);
    });
    $('#cartModeTitle').textContent = mode + ' Order';
    $('#addressWrap').hidden = mode !== 'Delivery';
    showCheckoutError('');
  }

  /* Events */

  // category chips
  $('#categoryBar').addEventListener('click', function (e) {
    var chip = e.target.closest('.cat-chip');
    if (!chip) return;
    activeCategory = chip.dataset.cat;
    $$('.cat-chip').forEach(function (c) {
      var on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-selected', String(on));
    });
    renderMenu();
  });

  // menu + combo add buttons and variant selects
  function handleGridClick(e) {
    var btn = e.target.closest('[data-add]');
    if (!btn) return;
    var id = btn.dataset.add;
    var select = $('[data-variant-for="' + id + '"]');
    var vi = select ? parseInt(select.value, 10) : 0;
    addToCart(id, vi);
    if (btn.classList.contains('add-btn')) {
      btn.textContent = '\u2713 Added';
      btn.classList.add('added');
      setTimeout(function () {
        btn.textContent = '+ Add';
        btn.classList.remove('added');
      }, 1100);
    } else {
      btn.classList.add('added');
      setTimeout(function () { btn.classList.remove('added'); }, 700);
    }
  }
  $('#menuGrid').addEventListener('click', handleGridClick);
  $('#comboGrid').addEventListener('click', handleGridClick);
  $('#mealGrid').addEventListener('click', handleGridClick);

  function handleVariantChange(e) {
    var select = e.target.closest('[data-variant-for]');
    if (!select) return;
    var id = select.dataset.variantFor;
    var it = ITEM_BY_ID[id];
    if (!it) return;
    var v = it.variants[parseInt(select.value, 10)];
    var priceEl = $('[data-price-for="' + id + '"]');
    if (priceEl && v) {
      priceEl.innerHTML = inr(v[1]) + (it.variants.length > 1 ? '<small>selected option</small>' : '');
    }
  }
  ['#menuGrid', '#comboGrid', '#mealGrid'].forEach(function (sel) {
    $(sel).addEventListener('change', handleVariantChange);
  });

  // order mode buttons
  $$('.mode-option').forEach(function (b) {
    b.addEventListener('click', function () { setMode(b.dataset.mode); });
  });
  $('#startOrder').addEventListener('click', function () {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(mode + ' selected \u2014 choose your favourites!');
  });

  // cart drawer controls
  $('#cartButton').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $('#cartBody').addEventListener('click', function (e) {
    var q = e.target.closest('[data-qty]');
    if (q) { changeQty(q.dataset.key, parseInt(q.dataset.qty, 10)); return; }
    var r = e.target.closest('[data-remove]');
    if (r) removeItem(r.dataset.remove);
  });
  $('#customerName').addEventListener('input', function () {
    customerName = this.value;
    safeSet(STORE_NAME, customerName);
    showCheckoutError('');
  });
  $('#customerMobile').addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
    customerMobile = this.value;
    showCheckoutError('');
  });
  $('#customerAddress').addEventListener('input', function () {
    customerAddress = this.value;
    showCheckoutError('');
  });
  $('#placeOrder').addEventListener('click', placeOrder);

  // customer account
  $('#logoutButton').addEventListener('click', function () {
    if (!A()) return;
    A().signOut().then(function () {
      applyAuthState(null);
      toast('You have been signed out');
    }).catch(function () { toast('Could not sign out. Please try again.'); });
  });
  $('#ordersButton').addEventListener('click', openOrders);
  $('#closeOrders').addEventListener('click', closeOrders);
  $('#ordersModal').addEventListener('click', function (e) {
    if (e.target === this) closeOrders();
  });

  // mobile nav
  $('#menuToggle').addEventListener('click', function () {
    var open = $('#mainNav').classList.toggle('is-open');
    this.setAttribute('aria-expanded', String(open));
  });
  $$('#mainNav a').forEach(function (a) {
    a.addEventListener('click', function () {
      $('#mainNav').classList.remove('is-open');
      $('#menuToggle').setAttribute('aria-expanded', 'false');
    });
  });

  // header shadow
  window.addEventListener('scroll', function () {
    $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  // gallery lightbox
  var lightbox = $('#lightbox');
  $$('.gallery-item').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $('#lightboxImg').src = btn.dataset.src;
      $('#lightboxImg').alt = btn.dataset.caption;
      $('#lightboxCaption').textContent = btn.dataset.caption;
      lightbox.hidden = false;
    });
  });
  function closeLightbox() {
    lightbox.hidden = true;
    $('#lightboxImg').src = '';
  }
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) closeLightbox();
    else if (drawer.classList.contains('is-open')) closeCart();
    else if (!$('#ordersModal').hidden) closeOrders();
  });

  // year
  $('#year').textContent = new Date().getFullYear();

  /* ---------- boot ---------- */
  $('#customerName').value = customerName;
  renderCategories();
  renderMenu();
  renderCombos();
  setMode(mode);
  refreshCart();
  initAuth();
  loadMenuFromSupabase(function (ok) {
    if (!ok) return; // hardcoded ITEMS stay on screen — the site never breaks
    renderMenu();
    renderCombos();
  });

  // expose a tiny test hook (harmless in production)
  window.SipAndChill = {
    items: function () { return MENU.slice(); },
    source: function () { return menuSource; },
    reload: function (cb) { loadMenuFromSupabase(function (ok) { renderMenu(); renderCombos(); cb(ok); }); },
    cart: function () { return cart.slice(); },
    total: cartTotal,
    message: buildOrderMessage,
    whatsappUrl: buildWhatsAppUrl,
    place: placeOrder,
    lastOrderPayload: null,
    add: addToCart,
    clear: function () { cart = []; saveCart(); refreshCart(); },
    user: function () { return currentUser; },
    profile: function () { return customerProfile; },
    validate: validateCheckout,
    payload: orderPayload,
    saveOrder: saveOrder
  };
})();
