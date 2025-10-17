const nftGifts = [
  {
    id: "low_rider",
    name: "Low Rider",
    image: "images/gifts/LowRider.png",
    rarity: "epic",
    attributes: {
      model: "Blizzard",
      background: "Silver Blue",
      pattern: "Desert Eagle",
      value: "7 895,00 RUB"
    }
  },
  {
    id: "ion_gem",
    name: "Ion Gem",
    image: "images/gifts/IonGem.png",
    rarity: "legendary",
    attributes: {
      model: "Ice Crystal",
      background: "Silver Blue",
      pattern: "Planet",
      value: "31 267,00 RUB"
    }
  },
  {
    id: "joyful_bundle",
    name: "Joyful Bundle",
    image: "images/gifts/JoyfulBundle.png",
    rarity: "rare",
    attributes: {
      model: "Antarctica",
      background: "Silver Blue",
      pattern: "Sumerian Bird",
      value: "1 142,00 RUB"
    }
  },
  {
    id: "ginger_cookie",
    name: "Ginger Cookie",
    image: "images/gifts/GingerCookie.png",
    rarity: "common",
    attributes: {
      model: "Frostbite",
      background: "Silver Blue",
      pattern: "Champagne",
      value: "818,00 RUB"
    }
  },
  {
    id: "input_key",
    name: "Input Key",
    image: "images/gifts/InputKey.png",
    rarity: "rare",
    attributes: {
      model: "Chill Key",
      background: "Silver Blue",
      pattern: "Two Katanas",
      value: "1 416,00 RUB"
    }
  },
  {
    id: "snoop_cigar",
    name: "Snoop Cigar",
    image: "images/gifts/SnoopCigar.png",
    rarity: "epic",
    attributes: {
      model: "Ice Prince",
      background: "Silver Blue",
      pattern: "Bunny Ears",
      value: "3 579,00 RUB"
    }
  },
  {
    id: "trapped_heart",
    name: "Trapped Heart",
    image: "images/gifts/TrappedHeart.png",
    rarity: "rare",
    attributes: {
      model: "Cold-Hearted",
      background: "Silver Blue",
      pattern: "Lovely Rain",
      value: "1 947,00 RUB"
    }
  },
  {
    id: "berry_box",
    name: "Berry Box",
    image: "images/gifts/BerryBox.png",
    rarity: "common",
    attributes: {
      model: "Frosty Icing",
      background: "Silver Blue",
      pattern: "Melon",
      value: "1 141,00 RUB"
    }
  },
  {
    id: "spiced_wine",
    name: "Spiced Wine",
    image: "images/gifts/SpicedWine.png",
    rarity: "common",
    attributes: {
      model: "Lightly Chilled",
      background: "Silver Blue",
      pattern: "Ink Pen",
      value: "837,00 RUB"
    }
  }
];

function calculateTotalValue() {
  let total = 0;
  nftGifts.forEach(gift => {
    const value = parseFloat(gift.attributes.value.replace(/[^\d,]/g, '').replace(',', '.'));
    total += value;
  });
  return total.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' RUB';
}

const totalCollectionValue = calculateTotalValue();