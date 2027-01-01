let tracker = {
  timerState: {
    running: false,
    time: 0,
    timeBeforeLastStart: 0,
    timeOfLastStart: Date.now()
  },
  useSprites: false,
  useAllSprites: false,
  showTotals: false,
  showTimer: false,
  useKeyslots: false,
  isScramble: false,
  scrambleSync: false,
  selectedLayout: null,
};

let renderingKeyslotTypes = {}
let keyslots = {};

(() => {
  
  const z1m1List = ["m", "z1"];
  const smz3List = ["s", "z3"];
  const fangamesList = ["rd", "mc", "a", "t", "p2d", "mpo", "n",];
  const allMetroidList = ["m", "z", "p", "pb", "h", "e", "c", "ff", "b", "ros", "r", "s", "o", "f", "d"];
  const allZeldaList = ["z1", "z2", "z3"];
  const allCastlevaniaList = ["sotn"];
  
  const nonstandardizedList = ["thf", "aol", "alttp", "sotn"];
  
  const nodeTypesBossTier = ["boss", "battle"];
  const nodeTypesItemTier = ["artifact", "upgrade", "slot", "expansion"];
  const nodeTypesExtraTier = ["event", "trigger", "toggle", "lore", "easter"];
  
  function filterOut([...filter]) {
    let copy = {...this};
    
    filter.forEach(prop => {
      delete copy[prop];
    });
    
    return {...copy};
  }
  
  function match([...list]) {
    let copy = {...this};
    
    Object.keys(copy).forEach(prop => {
      if (!list.includes(prop)) {
        delete copy[prop];
      }
    });
    
    return {...copy};
  }
  
  function am2r_extremeLabs(setOrReturn) {
    let position = tracker.selectedLayout === "5x4" ? 19 : 21;
    let targetId = `expansion-monsterDna-${position}-10${setOrReturn ? '' : 'x'}`;
    const source = document.getElementById(targetId);
    let hintImage = source.querySelector(".hint-image");
    hintImage.alt = `Click middle mouse button to toggle ${setOrReturn ? 'Normal' : 'Extreme'} Labs`;
    hintImage.title = hintImage.alt;
    
    source.id = `expansion-monsterDna-${position}-10${setOrReturn ? 'x' : ''}`;
    source.title = setOrReturn ? source.title + " - Extreme Labs" : source.title.replace(" - Extreme Labs", '');
    
    if (tracker.useSprites) {
      if (source.firstChild.classList) { // browser compatibility logic
        if (!setOrReturn || source.firstChild.classList.contains("monsterEL")) {
          source.firstChild.classList.remove("monsterEL");
          source.firstChild.classList.add("monster");
        } else {
          source.firstChild.classList.remove("monster");
          source.firstChild.classList.add("monsterEL");
        }
      } else {
        if (!setOrReturn || source.firstChild.className.has("monsterEL")) {
          source.firstChild.className += source.firstChild.className.replace(/\bmonsterEL\b/g);
          source.firstChild.className += " monster";
        } else {
          source.firstChild.className += source.firstChild.className.replace(/\bmonster\b/g);
          source.firstChild.className += " monsterEL";
        }
      }
    }
    
    let newP = document.createElement("p");
    newP.innerText = "0 / " + (setOrReturn ? "47" : "9");
    source.replaceChild(newP, source.children[1]);
  }
  
  function aol_dashSpell(setOrReturn) {
    if (tracker.selectedLayout === "8x6") { // for ZIIAOL, no need to do anything here
      return;
    }
    let targetId = setOrReturn ? "item-fireSpell-4" : "item-dashSpell-4x";
    const source = document.getElementById(targetId);
    let hintImage = source.querySelector(".hint-image");
    if (setOrReturn) {
      hintImage.alt = "Click middle mouse button to toggle Fire Spell";
    } else {
      hintImage.alt = "Click middle mouse button to toggle Dash Spell";
    }
    hintImage.title = hintImage.alt;
    
    source.id = setOrReturn ? "item-dashSpell-4x" : "item-fireSpell-4";
    source.title = setOrReturn ? "Dash Spell" : "Fire Spell";
    
    if (source.firstChild.classList) { // browser compatibility logic
      if (!setOrReturn || source.firstChild.classList.contains("dashSpell")) {
        source.firstChild.classList.remove("dashSpell");
        source.firstChild.classList.add("fireSpell");
      } else {
        source.firstChild.classList.remove("fireSpell");
        source.firstChild.classList.add("dashSpell");
      }
    } else {
      if (!setOrReturn || source.firstChild.className.has("dashSpell")) {
        source.firstChild.className += source.firstChild.className.replace(/\bdashSpell\b/g);
        source.firstChild.className += " fireSpell";
      } else {
        source.firstChild.className += source.firstChild.className.replace(/\bfireSpell\b/g);
        source.firstChild.className += " dashSpell";
      }
    }
  }

  function mpo_longBeam(setOrReturn) {
    let targetId = `item-${setOrReturn ? 'chargeBeamP' : 'longBeam'}-20${setOrReturn ? '' : 'x'}`;
    console.log(setOrReturn, targetId);
    const source = document.getElementById(targetId);
    let hintImage = source.querySelector(".hint-image");
    if (setOrReturn) {
      hintImage.alt = "Click middle mouse button to toggle Retro Mode off";
    } else {
      hintImage.alt = "Click middle mouse button to toggle Retro Mode on";
    }
    hintImage.title = hintImage.alt;

    source.id = setOrReturn ? "item-longBeam-20x" : "item-chargeBeamP-20";
    source.title = setOrReturn ? "Long Beam" : "Charge Beam";

    const chargeBeamId = tracker.useSprites ? "charge" : "chargeBeamP";
    const longBeamId = tracker.useSprites ? "long" : "longBeam";

    if (source.firstChild.classList) { // browser compatibility logic
      if (!setOrReturn || source.firstChild.classList.contains(longBeamId)) {
        source.firstChild.classList.remove(longBeamId);
        source.firstChild.classList.add(chargeBeamId);
      } else {
        source.firstChild.classList.remove(chargeBeamId);
        source.firstChild.classList.add(longBeamId);
      }
    } else {
      if (!setOrReturn || source.firstChild.className.has(longBeamId)) {
        if (tracker.useSprites) {
          source.firstChild.className += source.firstChild.className.replace(/\blong\b/g);
        } else {
          source.firstChild.className += source.firstChild.className.replace(/\blongBeam\b/g);
        }
        source.firstChild.className += ` ${chargeBeamId}`;
      } else {
        if (tracker.useSprites) {
          source.firstChild.className += source.firstChild.className.replace(/\bcharge\b/g);
        } else {
          source.firstChild.className += source.firstChild.className.replace(/\bchargeBeamP\b/g);
        }
        source.firstChild.className += ` ${longBeamId}`;
      }
    }
  }

  function fetchValueById(dom_id, undo) {
    const splitValues = dom_id.split('-');
    let fetched = 0;
    let iteratedAcc = 0;
    let foundItem;
    let elementId;
    
    for (const item of tracker.readyPanels) {
      if (item.hasOwnProperty("segments") && item.segments.length) {
        let earlyBreakout = false;
        let segmentAcc = 0;
        for (const segment of item.segments) {
          foundItem = segment;
          elementId = segment.id;
          if (tracker.useLocale && segment.hasOwnProperty("locale") && segment.locale.hasOwnProperty(tracker.useLocale)) {
            elementId = segment.locale[tracker.useLocale].id;
          }
          if (elementId === splitValues[1] && iteratedAcc === parseInt(splitValues[2]) && segmentAcc === parseInt(splitValues[3])) {
            earlyBreakout = true;
            if (segment.hasOwnProperty("value")) {
              fetched = segment.value;
            } else {
              fetched = 0;
            }
            break;
          }
          segmentAcc++;
        }
        iteratedAcc++;
        if (earlyBreakout) break;
        continue;
      }
      foundItem = item;
      elementId = item.id;
      if (tracker.useLocale && item.hasOwnProperty("locale") && item.locale.hasOwnProperty(tracker.useLocale)) {
        elementId = item.locale[tracker.useLocale].id;
      }
      
      if (elementId === splitValues[1] && iteratedAcc === parseInt(splitValues[2])) {
        if (item.hasOwnProperty("value")) {
          fetched = item.value;
        } else {
          fetched = 0;
        }
        break;
      }
      iteratedAcc++;
    }
    
    if (!tracker.isScramble && tracker.useKeyslots && foundItem.hasOwnProperty("nodeType") && foundItem.nodeType === "slot") {
      if (renderingKeyslotTypes.hasOwnProperty(foundItem.slotType)) {
        fetched = renderingKeyslotTypes[foundItem.slotType] && !undo ? 0 : fetched;
      }
      renderingKeyslotTypes[foundItem.slotType] = undo ? "" : elementId;
    }
    
    return fetched;
  }
  
  function setKeyslot(id) {
    let filteringArray = [];
    let filterAhead = false;
    if (tracker.isScramble || !tracker.useKeyslots) {
      return;
    }
    
    let strippedId = id.split("-")[1];
    let found = tracker.readyPanels.find((element) => {
      if (element.hasOwnProperty("segments") && element.segments.length > 0) {
        for (const currentSegment of element.segments) {
          if (tracker.useLocale && currentSegment.hasOwnProperty("locale") && currentSegment.locale.hasOwnProperty(tracker.useLocale)) {
            if (currentSegment.locale[tracker.useLocale].id === strippedId) {
              return true;
            }
          }
          if (currentSegment.id === strippedId) {
            return true;
          }
        }
      }
      if (tracker.useLocale && element.hasOwnProperty("locale") && element.locale.hasOwnProperty(tracker.useLocale)) {
        if (element.locale[tracker.useLocale].id === strippedId) {
          return true;
        }
      }
      return element.id === strippedId;
    });
    
    if (keyslots && found.slotType && keyslots[found.slotType].includes(id)) {
      filterAhead = true;
      filteringArray = keyslots[found.slotType].filter(target => target != id);
    }
    if (filterAhead) {
      for (const foundKeyslot of filteringArray) {
        let target = document.getElementById(foundKeyslot);
        if (!target) {
          continue;
        }
        if (target.firstChild.classList) { // browser compatibility logic
          if (target.firstChild.classList.contains("deselected")) {
            continue;
          }
          target.firstChild.classList.add("deselected");
        } else {
          let arr = target.firstChild.className.split(" ");
          if (arr.indexOf("deselected") === -1) {
            target.firstChild.className += " deselected";
          }
        }
      }
    }
  }
  
  function clickItem(e) {
    e.preventDefault();
    
    if (tracker.scrambleSync && !e.dontDoAgain) {
      let itemName = e.target.parentElement.id.split('-')[1];
      const allMatchingItems = document.querySelectorAll("[id*=-" + itemName + "]");
      const spriteElement = e.target.parentElement.classList.contains("usesSprite");
      const isItemElement = e.target.parentElement.classList.contains("item");
      const isExpansionElement = e.target.parentElement.classList.contains("expansion");
      if (allMatchingItems) {
        for (const matchingItem of allMatchingItems) {
          itemName = isItemElement ? "item" : "expansion";
          let findChild = [...matchingItem.childNodes].filter(el => el.className.split(" ").some(n => n.includes(itemName)))[0];
          let eventProp = {
            preventDefault: () => {},
            which: e.which,
            dontDoAgain: true,
            target: findChild,
          }
          clickItem(eventProp);
        }
      }
    }
    
    if (e.which === 1) { // left click
      if (e.target.classList) { // browser compatibility logic
        if (!e.target.classList.contains("deselected")) {
          if ((!tracker.isScramble || (e.target.parentElement.nextSibling && e.target.parentElement.nextSibling.classList.contains("hide-segment"))) && e.target.parentElement.nextSibling) {
            if (e.target.parentElement.nextSibling.id && e.target.parentElement.nextSibling.id.split('-').length === 4) {
              if (
                parseInt(e.target.parentElement.nextSibling.id.split('-')[2]) === parseInt(e.target.parentElement.id.split('-')[2]) && 
                parseInt(e.target.parentElement.nextSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) + 1
              ) {
                e.target.parentElement.classList.add("hide-segment");
                let nextItem = e.target.parentElement.nextSibling;
                let nextImage = nextItem.querySelectorAll(".item-image")[0];
                nextItem.classList.remove("hide-segment");
                nextImage.classList.remove("deselected");
                recycleTotals(fetchValueById(nextItem.id, false));
              }
            }
          }
          return;
        }
        recycleTotals(fetchValueById(e.target.parentElement.id, false));
        setKeyslot(e.target.parentElement.id);
        e.target.classList.remove("deselected");
      } else {
        if (e.target.className.has("deselected")) {
          if ((!tracker.isScramble || (e.target.parentElement.nextSibling && e.target.parentElement.nextSibling.className.has("hide-segment"))) && e.target.parentElement.nextSibling) {
            if (e.target.parentElement.nextSibling.id.split('-').length === 4) {
              if (
                parseInt(e.target.parentElement.nextSibling.id.split('-')[2]) === parseInt(e.target.parentElement.id.split('-')[2]) && 
                parseInt(e.target.parentElement.nextSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) + 1
              ) {
                e.target.parentElement.className += " hide-segment";
                let nextItem = e.target.parentElement.nextSibling;
                let nextImage = nextItem.querySelectorAll(".item-image")[0];
                nextItem.className += nextItem.className.replace(/\bhide\-segment\b/g);
                nextImage.className += nextImage.className.replace(/\bdeselected\b/g);
                recycleTotals(fetchValueById(nextItem.id, false));
              }
            }
          }
          return;
        }
        recycleTotals(fetchValueById(e.target.parentElement.id, false));
        setKeyslot(e.target.parentElement.id);
        e.target.className += e.target.className.replace(/\bdeselected\b/g);
      }
    } else if (e.which == 3) { // right click
      if (e.target.classList) { // browser compatibility logic
        if (e.target.classList.contains("deselected")) {
          return;
        }
        if ((!tracker.isScramble || (e.target.parentElement.previousSibling && e.target.parentElement.previousSibling.classList.contains("hide-segment"))) && e.target.parentElement.previousSibling) {
          if (e.target.parentElement.previousSibling.id && e.target.parentElement.previousSibling.id.split('-').length === 4) {
            if (
              parseInt(e.target.parentElement.previousSibling.id.split('-')[2]) === parseInt(e.target.parentElement.id.split('-')[2]) && 
              parseInt(e.target.parentElement.previousSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) - 1
            ) {
              e.target.parentElement.classList.add("hide-segment");
              let previousItem = e.target.parentElement.previousSibling;
              let previousImage = previousItem.querySelectorAll(".item-image")[0];
              previousItem.classList.remove("hide-segment");
              previousImage.classList.remove("deselected");
            }
          }
        }
        if (
          (e.target.parentElement.getAttribute("typing") === "toggle") ||
          (e.target.parentElement.getAttribute("typing") === "dungeon")
        ) {
          recycleTotals(0 - parseInt(fetchValueById(e.target.parentElement.id, true)));
          return;
        } else {
          recycleTotals(0 - parseInt(fetchValueById(e.target.parentElement.id, true)));
          e.target.classList.add("deselected");
        }
      } else {
        if (e.target.className.has("deselected")) {
          if ((!tracker.isScramble || (e.target.parentElement.previousSibling && e.target.parentElement.previousSibling.className.has("hide-segment"))) && e.target.parentElement.previousSibling) {
            if (e.target.parentElement.previousSibling.id.split('-').length === 4) {
              if (
                parseInt(e.target.parentElement.previousSibling.id.split('-')[2]) === parseInt(e.target.parentElement.id.split('-')[2]) && 
                parseInt(e.target.parentElement.previousSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) - 1
              ) {
                e.target.parentElement.className += " hide-segment";
                let previousItem = e.target.parentElement.previousSibling;
                let previousImage = previousItem.querySelectorAll(".item-image")[0];
                previousItem.className += previousItem.className.replace(/\bhide\-segment\b/g);
                previousImage.className += previousImage.className.replace(/\bdeselected\b/g);
              }
            }
          }
          return;
        }
        if (
          (e.target.parentElement.getAttribute("typing") === "toggle") ||
          (e.target.parentElement.getAttribute("typing") === "dungeon")
        ) {
          recycleTotals(0 - parseInt(fetchValueById(e.target.parentElement.id, true)));
          return;
        } else {
          recycleTotals(0 - parseInt(fetchValueById(e.target.parentElement.id, true)));
          let arr = e.target.className.split(" ");
          if (arr.indexOf("deselected") === -1) {
            e.target.className += " deselected";
          }
        }
      }
    } else if (e.which == 2) { // middle click
      if (["am2r", "scramble"].includes(tracker.currentGame) && (e.target.parentElement.id.indexOf("expansion-monsterDna") > -1)) {
        let position = tracker.selectedLayout === "5x4" ? 19 : 21;
        am2r_extremeLabs(!document.getElementById(`expansion-monsterDna-${position}-10x`));
      } else if (["aol", "scramble"].includes(tracker.currentGame) && (e.target.parentElement.id.indexOf("item-dashSpell") > -1 || e.target.parentElement.id.indexOf("item-fireSpell") > -1)) {
        if (tracker.selectedLayout !== "8x6") { // make exception for ZIIAOL
          aol_dashSpell(!document.getElementById("item-dashSpell-4x"));
        }
      } else if (["mpo", "scramble"].includes(tracker.currentGame) && (e.target.parentElement.id.indexOf("item-longBeam") > -1 || e.target.parentElement.id.indexOf("item-chargeBeamP") > -1)) {
        mpo_longBeam(!document.getElementById("item-longBeam-20x"));
      } else {
        clickOverlay(e);
      }
    }
  }
  
  function clickExpansion(e) {
    e.preventDefault();
    const isBeyondGECCounter = ["mp4b", "scramble"].includes(tracker.currentGame) && e.target.parentElement.id.includes("geCrystal");
    let values = e.target.parentElement.querySelectorAll("p")[0].innerText.split(" ");
    let previous = parseInt(values[0]);
    let max = isBeyondGECCounter ? 200 : parseInt(values[2]);

    if (e.which === 1) { // left click
      if (previous >= max) {
        if (e.target.parentElement.nextSibling) {
          if (e.target.parentElement.nextSibling.id.split('-').length === 4) {
            if (
              e.target.parentElement.nextSibling.id.split('-')[2] == e.target.parentElement.id.split('-')[2] && 
              parseInt(e.target.parentElement.nextSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) + 1
            ) {
              let nextItem = e.target.parentElement.nextSibling;
              let nextImage = nextItem.querySelectorAll(".item-image")[0];
              if (e.target.classList) { // browser compatibility logic
                e.target.parentElement.classList.add("hide-segment");
                nextItem.classList.add("unlocked-down");
                nextItem.classList.remove("hide-segment");
                nextImage.classList.remove("deselected");
              } else {
                e.target.parentElement.className += " hide-segment";
                nextItem.className += " unlocked-down";
                nextItem.className += nextImage.className.replace(/\bhide\-segment\b/g);
                nextImage.className += nextImage.className.replace(/\bdeselected\b/g);
              }
              recycleTotals(fetchValueById(nextItem.id, false));
            }
          }
        }
        return;
      }
      recycleTotals(fetchValueById(e.target.parentElement.id, false));
      setKeyslot(e.target.parentElement.id);
      if (isBeyondGECCounter) {
        if (previous >= 100) {
          previous += 100;
        } else {
          previous += 25;
        }
      } else {
        previous++;
      }
    } else if (e.which === 3) { // right click
      if (previous <= 0) {
        if (e.target.parentElement.previousSibling) {
          if (e.target.parentElement.previousSibling.id && e.target.parentElement.previousSibling.id.split('-').length === 4) {
            if (
              e.target.parentElement.previousSibling.id.split('-')[2] == e.target.parentElement.id.split('-')[2] && 
              parseInt(e.target.parentElement.previousSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) - 1
            ) {
              let previousItem = e.target.parentElement.previousSibling;
              let previousImage = previousItem.querySelectorAll(".item-image")[0];
              if (e.target.classList) { // browser compatibility logic
                e.target.parentElement.classList.add("hide-segment");
                previousItem.classList.add("unlocked-up");
                previousItem.classList.remove("hide-segment");
                previousImage.classList.remove("deselected");
              } else {
                e.target.parentElement.className += " hide-segment";
                previousItem.className += " unlocked-up";
                previousItem.className += previousItem.className.replace(/\bhide\-segment\b/g);
                previousImage.className += previousImage.className.replace(/\bdeselected\b/g);
              }
            }
          }
        }
        return;
      }
      recycleTotals(0 - parseInt(fetchValueById(e.target.parentElement.id, true)));
      setKeyslot(e.target.parentElement.id);
      if (isBeyondGECCounter) {
        if (previous >= 200) {
          previous -= 100;
        } else {
          previous -= 25;
        }
      } else {
        previous--;
      }
    } else if (e.which == 2) { // middle click
      if (["am2r", "scramble"].includes(tracker.currentGame) && (e.target.parentElement.id.indexOf("expansion-monsterDna") > -1)) {
        let position = tracker.selectedLayout === "5x4" ? 19 : 21;
        am2r_extremeLabs(!document.getElementById(`expansion-monsterDna-${position}-10x`));
      } else if (["aol", "scramble"].includes(tracker.currentGame) && (e.target.parentElement.id.indexOf("item-dashSpell") > -1 || e.target.parentElement.id.indexOf("item-fireSpell") > -1)) {
        if (tracker.selectedLayout !== "8x6") { // make exception for ZIIAOL
          aol_dashSpell(!document.getElementById("item-dashSpell-4x"));
        }
      } else if (["mpo", "scramble"].includes(tracker.currentGame) && (e.target.parentElement.id.indexOf("item-longBeam") > -1 || e.target.parentElement.id.indexOf("item-chargeBeamP") > -1)) {
        mpo_longBeam(!document.getElementById("item-longBeam-20x"));
      } else {
        clickOverlay(e);
      }
      return;
    } else {
      return;
    }
    if (isBeyondGECCounter) {
      e.target.parentElement.querySelectorAll("p")[0].innerText = previous + "%";
    } else {
      values[0] = previous;
      e.target.parentElement.querySelectorAll("p")[0].innerText = values.join(" ");
    }
    if (
      e.target.parentElement.nextSibling &&
      e.target.parentElement.nextSibling.id &&
      e.target.parentElement.nextSibling.id.split('-').length === 4 &&
      e.target.parentElement.nextSibling.id.split('-')[2] == e.target.parentElement.id.split('-')[2] && 
      parseInt(e.target.parentElement.nextSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) + 1 &&
      previous === max
    ) {
      if (e.target.classList) { // browser compatibility logic
          e.target.parentElement.classList.add("unlocked-up");
      } else {
          e.target.parentElement.className += " unlocked-up";
      }
    } else {
      if (e.target.classList) { // browser compatibility logic
          e.target.parentElement.classList.remove("unlocked-up");
      } else {
          e.target.parentElement.className += e.target.parentElement.className.replace(/\bunlocked-up\b/g);
      }
    }
    if (
      e.target.parentElement.previousSibling &&
      e.target.parentElement.previousSibling.id &&
      e.target.parentElement.previousSibling.id.split('-').length === 4 &&
      e.target.parentElement.previousSibling.id.split('-')[2] == e.target.parentElement.id.split('-')[2] && 
      parseInt(e.target.parentElement.previousSibling.id.split('-')[3]) === parseInt(e.target.parentElement.id.split('-')[3]) - 1 &&
      previous == 0
    ) {
      if (e.target.classList) { // browser compatibility logic
        e.target.parentElement.classList.add("unlocked-down");
      } else {
        e.target.parentElement.className += " unlocked-down";
      }
    } else {
      if (e.target.classList) { // browser compatibility logic
        e.target.parentElement.classList.remove("unlocked-down");
      } else {
        e.target.parentElement.className += e.target.parentElement.className.replace(/\bunlocked-down\b/g);
      }
    }
  }
  
  function clickOverlay(e) {
    e.preventDefault();
    
    if (e.which == 2) { // middle click
      if (e.target.parentElement.querySelectorAll(".overlay-image:not(.level-up-image):not(.level-down-image):not(.hint-image)")[0] == undefined) {
        return;
      }
      const itemTitle = e.target.parentElement.querySelectorAll(".item-image")[0].alt;
      const overlayTitle = e.target.parentElement.querySelectorAll(".overlay-image:not(.level-up-image):not(.level-down-image):not(.hint-image)")[0].alt;
      const newTitle = itemTitle + " - " + overlayTitle;
      if (e.target.parentElement.classList) { // browser compatibility logic
        if (!e.target.parentElement.classList.contains("show-over")) {
          e.target.parentElement.classList.add("show-over");
          e.target.parentElement.title = newTitle;
        } else {
          e.target.parentElement.classList.remove("show-over");
          e.target.parentElement.title = itemTitle;
        }
      } else {
        if (e.target.parentElement.className.has("show-over")) {
          e.target.parentElement.className += " show-over";
          e.target.parentElement.title = newTitle;
        } else {
          e.target.parentElement.className += e.className.replace(/\bshowOver\b/g);
          e.target.parentElement.title = itemTitle;
        }
      }
    }
  }
  
  function renderEntry(destination, element, index, elementName, isSegment, isSegmentHidden, maxSegments) {
    if (!tracker.isScramble && element.hasOwnProperty("displayIfScramble") && element.displayIfScramble) {
      return;
    }
    
    if (element.hasOwnProperty("clearIfScramble") && element.clearIfScramble && tracker.isScramble) {
      return;
    }
    
    if (!isSegment) {
      if (element.hasOwnProperty("segments") && element.segments.length > 0) {
        let segmentProgress = element.start;
        for (let i = 0; i < element.segments.length; i++) {
          const segment = element.segments[i];
          --segmentProgress;
          let segmentName = "";
          if (elementName && elementName.length) {
            segmentName = elementName;
            if (segment.name && segment.name.length) {
              segmentName += " - " + segment.name;
            }
          } else {
            segmentName = segment.name;
          }
          renderEntry(destination, segment, index + "-" + i, segmentName, element.segments.length > 1, segmentProgress <= 0 && i !== 0, element.segments.length);
        }
        return;
      }
    }
    
    let wrapper = document.createElement("div");
    let image = document.createElement("img");
    
    const counterAnyway = (element.hasOwnProperty("type") && element.type === "counter");
    
    const isToggleAnyway = element.hasOwnProperty("type") && (element.type === "toggle" || element.type === "dungeon");
    if (isToggleAnyway) {
      wrapper.setAttribute("typing", element.type);
    }
    
    const isKeyOrGoal = element.hasOwnProperty("nodeType") && (element.nodeType === "key" || element.nodeType === "goal");
    
    let elementId = element.id || "-";
    
    if (tracker.useLocale && element.hasOwnProperty("locale") && element.locale.hasOwnProperty(tracker.useLocale)) {
      elementId = element.locale[tracker.useLocale].id;
    }
    
    const classLabel = counterAnyway || element.max >= 2 ? "expansion" : "item";
    const scrambleCondition = (!tracker.isScramble || (tracker.isScramble && (classLabel === "expansion" || isToggleAnyway || isKeyOrGoal)));
    let isBlankImage = false;
    if (wrapper.classList) {
      if ((elementId === "-" || element.lookupId === -1) && (!isSegment || tracker.isScramble)) {
        isBlankImage = true;
        wrapper.classList.add("blank");
        if (tracker.useSprites) {
          wrapper.classList.add("trimmed");
          wrapper.classList.add("usesSprite");
        }
      } else {
        wrapper.classList.add(classLabel);
      }
      if (isSegmentHidden && scrambleCondition) {
        wrapper.classList.add("hide-segment");
      }
      if (element.hasOwnProperty("sprite") && tracker.useSprites) {
        wrapper.classList.add("usesSprite");
      }
      if (tracker.useSprites && tracker.useAllSprites) {
        wrapper.classList.add("usesAllSprites");
      }
    } else {
      if ((elementId === "-" || element.lookupId === -1) && (!isSegment || tracker.isScramble)) {
        isBlankImage = true;
        wrapper.className += " blank";
        if (element.hasOwnProperty("sprite") && tracker.useSprites) {
          wrapper.className += " trimmed usesSprite";
        }
      } else {
        wrapper.className = classLabel;
      }
      if (isSegmentHidden && scrambleCondition) {
        wrapper.className += " hide-segment";
      }
      if (element.hasOwnProperty("sprite") && tracker.useSprites) {
        wrapper.className += " usesSprite";
      }
      if (tracker.useSprites && tracker.useAllSprites) {
        wrapper.className += " usesAllSprites";
      }
    }
    
    /* if (!tracker.useSprites && element.hasOwnProperty("bg")) {
      wrapper.style.backgroundColor = ("#" + element.bg + "80") || "white";
      wrapper.style.backgroundBlendMode = "multiply";
    } */

    if (image.classList) {
      image.classList.add("item-image");
      if (!counterAnyway && element.max < 2 && element.start < 1 && elementId !== "-" && element.lookupId !== -1) {
        image.classList.add("deselected");
      }
    } else {
      image.className = "item-image ";
      if (!counterAnyway && element.max < 2 && element.start < 1 && elementId !== "-" && element.lookupId !== -1) {
        image.className += " deselected";
      }
    }
    
    if (!((elementId === "-" || element.lookupId === -1) && (!isSegment || tracker.isScramble))) {
      if (!counterAnyway && element.max < 2) {
        image.addEventListener("mousedown", clickItem);
      } else {
        image.addEventListener("mousedown", clickExpansion);
      }
    }
    
    if (elementId === "-" || element.lookupId === -1) {
      if (isSegment) {
        if (!elementName) {
          console.error("item definition is missing! Received:", element);
        } else {
          let interimText = JSON.stringify(elementName).split(' ');
          interimText[0] = interimText[0].toLowerCase();
          wrapper.id = classLabel + "-" + interimText.join('').replace(/\W/g, '') + "-" + index;
        }
      }
    } else {
      let trimmedItemName = elementId;
      wrapper.id = classLabel + "-" + trimmedItemName + "-" + index;
      if (element.hasOwnProperty("sprite") && tracker.useSprites) {
        trimmedItemName = element.sprite;
      } else if (tracker.useSprites) {
        if (wrapper.classList) {
          wrapper.classList.add("trimmed");
        } else {
          wrapper.className += " trimmed";
        }
      }
      
      if (image.classList) {
        image.classList.add(trimmedItemName);
      } else {
        image.className += " " + trimmedItemName;
      }
    }
    
    if (!tracker.isScramble && tracker.useKeyslots && element.hasOwnProperty("nodeType") && element.nodeType === "slot" && element.hasOwnProperty("slotType")) {
      if (!keyslots[element.slotType]) {
        keyslots[element.slotType] = [];
      }
      keyslots[element.slotType].push(wrapper.id);
    }
    
    image.src = "images/blank.png";
    image.alt = element.name || elementName || "";
    wrapper.title = elementName || element.name || "";
    
    if (element.hasOwnProperty("back")) {
      let backImage = document.createElement("img");
      backImage.src = "images/blank.png";
      if (backImage.classList) {
        backImage.classList.add("back-image");
        backImage.classList.add(element.back);
      } else {
        backImage.className = "back-image";
        backImage.className += " " + element.back;
      }
      backImage.alt = element.back.split("/")[1];
      wrapper.appendChild(backImage);
    }
    
    if (!isBlankImage) {
      wrapper.appendChild(image);
    }
    if (elementId !== "-" && element.lookupId !== -1 && (counterAnyway || element.max > 1)) {
      let label = document.createElement("p");
      const isBeyondGECCounter = ["mp4b"].includes(tracker.currentGame) && elementId === "geCrystal";
      if (isBeyondGECCounter) {
        label.innerText = element.start + "%";
      } else {
        label.innerText = element.start + " / " + element.max;
      }
      wrapper.appendChild(label);
    }
    
    if (element.over && element.overText) {
      let overlayImage = document.createElement("img");
      if (overlayImage.classList) {
        overlayImage.classList.add("overlay-image");
        overlayImage.classList.add(element.over);
      } else {
        overlayImage.className = "overlay-image";
        overlayImage.className += " " + element.over;
      }
      overlayImage.src = "images/blank.png";
      overlayImage.alt = element.overText;
      overlayImage.addEventListener("mousedown", clickOverlay);
      overlayImage.height = 16;
      overlayImage.width = 16;
      wrapper.appendChild(overlayImage);
    }
    
    if (isSegment && scrambleCondition) {
      const currentStep = parseInt(index.split('-')[1]);
      if (currentStep + 1 < maxSegments) {
        let levelUp = document.createElement("img");
        levelUp.src = "images/blank.png";
        if (levelUp.classList) {
          levelUp.classList.add("level-up-image");
          levelUp.classList.add("overlay-image");
          wrapper.classList.add("can-level-up");
        } else {
          levelUp.className = "level-up-image";
          levelUp.className += " overlay-image";
          wrapper.className += " can-level-up";
        }
        if (isToggleAnyway) {
          if (levelUp.classList) {
            levelUp.classList.add("Level_Up_Alt");
          } else {
            levelUp.className += " Level_Up_Alt";
          }
        } else {
          if (levelUp.classList) {
            levelUp.classList.add("Level_Up");
          } else {
            levelUp.className += " Level_Up";
          }
        }
        levelUp.alt = "Level Up";
        wrapper.appendChild(levelUp);
      }
      if (currentStep > 0) {
        let levelDown = document.createElement("img");
        levelDown.src = "images/blank.png";
        if (levelDown.classList) {
          levelDown.classList.add("level-down-image");
          levelDown.classList.add("overlay-image");
          wrapper.classList.add("can-level-down");
        } else {
          levelDown.className = "level-down-image";
          levelDown.className += " overlay-image";
          wrapper.className += "can-level-down";
        }
        if (isToggleAnyway) {
          if (levelDown.classList) {
            levelDown.classList.add("Level_Down_Alt");
          } else {
            levelDown.className += " Level_Down_Alt";
          }
        } else {
          if (levelDown.classList) {
            levelDown.classList.add("Level_Down");
          } else {
            levelDown.className += " Level_Down";
          }
        }
        levelDown.alt = "Level Down";
        wrapper.appendChild(levelDown);
      }
    }
    
    if (["am2r", "scramble"].includes(tracker.currentGame) && ["expansion-monsterDna-21-10", "expansion-monsterDna-19-10"].includes(wrapper.id)) {
      let hint = document.createElement("img");
      hint.src = "images/blank.png";
      if (hint.classList) {
        hint.classList.add("overlay-image");
        hint.classList.add("hint-image");
      } else {
        hint.className = "overlay-image";
        hint.className += " hint-image";
      }
      hint.alt = "Click middle mouse button to toggle Extreme Labs";
      hint.title = hint.alt;
      wrapper.appendChild(hint);
    }
    
    if (["aol", "scramble"].includes(tracker.currentGame) && wrapper.id === "item-fireSpell-4") {
      let hint = document.createElement("img");
      hint.src = "images/blank.png";
      if (hint.classList) {
        hint.classList.add("overlay-image");
        hint.classList.add("hint-image");
      } else {
        hint.className = "overlay-image";
        hint.className += " hint-image";
      }
      hint.alt = "Click middle mouse button to toggle Dash Spell";
      hint.title = hint.alt;
      wrapper.appendChild(hint);
    }

    if (["mpo", "scramble"].includes(tracker.currentGame) && wrapper.id === "item-chargeBeamP-20") {
      let hint = document.createElement("img");
      hint.src = "images/blank.png";
      if (hint.classList) {
        hint.classList.add("overlay-image");
        hint.classList.add("hint-image");
      } else {
        hint.className = "overlay-image";
        hint.className += " hint-image";
      }
      hint.alt = "Click middle mouse button to toggle Retro Mode on";
      hint.title = hint.alt;
      wrapper.appendChild(hint);
    }

    destination.appendChild(wrapper);
  }
  
  function recalculatePercentage(textValues) {
    let splitValues = textValues.split('/');
    
    if (textValues.length === 0 || parseInt(splitValues[1]) === 0 || splitValues.length === 0) {
      return;
    }
    let percentageWrapper;
    
    if (tracker.isScramble) {
      // UNDER CONSTRUCTION!
      let gameKey = main.findKey(main.games, tracker.currentGame); // TODO: it can't be currentGame! Figure out null case
      percentageWrapper = document.getElementById("" + gameKey + "-percentage-wrapper");
    } else {
      percentageWrapper = document.getElementById("percentage-wrapper");
    }
    
    let percentageText = percentageWrapper.querySelector("p");
    let calculatedAmount = parseInt(splitValues[1]) != 0 ? 100 * parseInt(splitValues[0]) / parseInt(splitValues[1]) : 0;
    percentageText.innerText = "" + calculatedAmount.toFixed(0) + '%';
  }
  
  function recalculateTotals(already, delta) {
    let splitValues = already.split('/');
    if (already.length === 0 || parseInt(splitValues[1]) === 0 || splitValues.length === 0) {
      return "";
    }
    
    let changedValue = parseInt(splitValues[0]) + parseInt(delta);
    if (changedValue < 0) {
      changedValue = 0;
    }
    if (changedValue > parseInt(splitValues[1])) {
      changedValue = parseInt(splitValues[1]);
    }
    return changedValue + '/' + parseInt(splitValues[1]);
  }
  
  function recycleTotals(change) {
    if (tracker.showTotals) {
      let totalWrapper;
      if (tracker.isScramble) {
        // UNDER CONSTRUCTION!
        let gameKey = main.findKey(main.games, tracker.currentGame); // TODO: it can't be currentGame! Figure out null case
        totalWrapper = document.getElementById("" + gameKey + "-total-wrapper");
      } else {
        totalWrapper = document.getElementById("total-wrapper");
      }
      let totalText = totalWrapper.querySelector("p");
      totalText.innerText = recalculateTotals(totalText.innerText, change);
      recalculatePercentage(totalText.innerText);
    }
  }
  
  function renderPercentage(destination) {
    let twrapper = document.createElement("div");
    let pwrapper = document.createElement("div");
    if (tracker.isScramble) {
      for (const [key, value] of Object.entries(main.games)) {
        if (value == tracker.currentGame) {
          twrapper.id = "" + key + "-total-wrapper";
          pwrapper.id = "" + key + "-percentage-wrapper";
          break;
        }
      }
    } else {
      twrapper.id = "total-wrapper";
      pwrapper.id = "percentage-wrapper";
    }
    
    if (twrapper.classList) {
      twrapper.classList.add("addon-wrapper");
      pwrapper.classList.add("addon-wrapper");
    } else {
      twrapper.className = "addon-wrapper";
      pwrapper.className = "addon-wrapper";
    }
    
    let startingItems = 0;
    let totalItems = tracker.readyPanels.reduce((acc=0, next) => {
      if (next.hasOwnProperty("displayIfScramble")) {
        if (!tracker.isScramble || next.displayIfScramble !== true) {
          return acc;
        }
      }
      if (next.hasOwnProperty("clearIfScramble")) {
        if (tracker.isScramble && next.clearIfScramble === true) {
          return acc;
        }
      }
      if (next.hasOwnProperty("start") && next.hasOwnProperty("value") && next.value) {
        startingItems += next.start;
      }
      if (next.hasOwnProperty("value") && next.hasOwnProperty("max")) {
        if (!tracker.isScramble && tracker.useKeyslots && next.hasOwnProperty("nodeType") && next.nodeType === "slot") {
          if (renderingKeyslotTypes.hasOwnProperty(next.slotType)) {
            return acc;
          }
          renderingKeyslotTypes[next.slotType] = "";
        }
        return acc + (parseInt(next.value) * parseInt(next.max));
      }
      return acc;
    }, 0);
    let totaltext = document.createElement("p");
    totaltext.innerText = "" + startingItems + "/" + totalItems;
    twrapper.appendChild(totaltext);
    destination.appendChild(twrapper);
    
    let percentagetext = document.createElement("p");
    let calculatedAmount = totalItems != 0 ? 100 * startingItems / totalItems : "";
    percentagetext.innerText = totalItems !== 0 ? "" + calculatedAmount.toFixed(0) + "%" : "";
    pwrapper.appendChild(percentagetext);
    destination.appendChild(pwrapper);
    
    recycleTotals(0);
  }
  
  function divmod(a, b) {
    let q = Math.floor(a / b);
    return [q, a - (b * q)];
  }
  
  function updateTimer() {
    tracker.timerState.time = tracker.timerState.timeBeforeLastStart + (tracker.timerState.running ? (Date.now() - tracker.timerState.timeOfLastStart) : 0);
    
    let time = tracker.timerState.time;
    let h, m, s, ms;
    [h, time] = divmod(time, 60 * 60 * 1000);
    [m, time] = divmod(time, 60 * 1000);
    [s, ms] = divmod(time, 1000);
    
    const timerWrapper = document.getElementById("timer-wrapper");
    let timerElement = timerWrapper.querySelector("p");
    let hText = h > 0 ? String(h) + ":" : "";
    let mText = String(m).padStart(2, "0") + ":";
    let sText = String(s).padStart(2, "0");
    let msText = "." + String(ms).padStart(3, "0");
    timerElement.innerText = "" + hText + mText + sText + msText;
  }
  
  function onTimerToggle(e) {
    tracker.timerState.running = !tracker.timerState.running;
    if (tracker.timerState.running) {
      tracker.timerState.timeOfLastStart = Date.now();
    } else {
      tracker.timerState.timeBeforeLastStart = tracker.timerState.time;
    }
  }
  
  function onTimerReset(e) {
    tracker.timerState.running = false;
    tracker.timerState.timeBeforeLastStart = 0;
    tracker.timerState.timeOfLastStart = Date.now();
    updateTimer();
  }
  
  function renderTimer(destination, width) {
    let wrapper = document.createElement("div");
    wrapper.id = "timer-wrapper";
    
    let timerText = document.createElement("p");
    timerText.innerText = "";
    timerText.addEventListener("mousedown", onTimerToggle);
    wrapper.appendChild(timerText);
    
    destination.appendChild(wrapper);
    
    window.setInterval(updateTimer, 10);
    
    let resetWrapper = document.createElement("div");
    resetWrapper.id = "reset-wrapper";
    
    let resetButton = document.createElement("button");
    resetButton.innerText = "Reset";
    resetButton.addEventListener("click", onTimerReset);
    resetWrapper.appendChild(resetButton);
    
    destination.appendChild(resetWrapper);
  }
  
  // scrambleStart
  async function scrambleStart(gamesList) {
    tracker.showTotals = false; // CURRENTLY UNDER CONSTRUCTION
    tracker.showTimer = false; // CURRENTLY UNDER CONSTRUCTION
    tracker.useKeyslots = false;
    
    if (document.body.classList) {
      document.body.classList.add("game-scramble");
    } else {
      document.body.className += " game-scramble";
    }
    tracker.isScramble = true;
    
    const targetingData = document.forms["startupMenu"]["selectedGame"].options;
    
    let targetSection = document.getElementById("itemField");
    if (targetSection.classList) {
      targetSection.classList.add("parent-flex");
    } else {
      targetSection.className = "parent-flex";
    }
    
    let target = document.getElementById("itemField");
    if (target.classList) { // browser compatibility logic
      target.classList.remove("hide-section");
    } else {
      target.className += target.className.replace(/\bhide-section\b/g);
    }
    let menuPointer = document.getElementById("selection");
    menuPointer.remove();
    
    for (const key of gamesList) {
      const gameId = main.games[key];
      
      tracker.currentGame = gameId;
      const itemFieldName = "itemField" + key;
      
      let foundItem = null;
      let gameName = "";
      // exception, targetingData is HTMLOptionsCollection not array
      for (let i = 0; i < targetingData.length; i++) {
        if (targetingData[i].value == key) {
          foundItem = targetingData[i];
        }
      }
      if (foundItem) {
        gameName += foundItem.innerHTML;
      }
      
      let newSection = document.createElement("section");
      if (newSection.classList) {
        newSection.classList.add("flex-field");
        newSection.classList.add("child-field");
        newSection.classList.add("game-" + gameId);
      } else {
        newSection.className = "flex-field child-field game-" + gameId
      }
      newSection.id = itemFieldName;
      
      let gameTitle = document.createElement("h4");
      gameTitle.innerText = gameName;
      newSection.appendChild(gameTitle);
      
      targetSection.appendChild(newSection);
    
      // add fetch here; must be async because each panel needs to be generated in order
      try {
        const response = await fetch(`${main.jsonDir}/${gameId}.json`);
        const data = await response.json();
        const dataStruct = data[gameId];
        tracker.workingData = dataStruct;
        tracker.selectedLayout = null; // need to reset this every game, otherwise a game with scrambleLayout will override the next games in Scramble
        tracker.generate(itemFieldName);
        
        // CURRENTLY UNDER CONSTRUCTION
        /* if (tracker.showTotals) {
          let targetHeader = targetSection.getElementsByTagName("h4");
          targetHeader = targetHeader[targetHeader.length - 1];
          tracker.renderPercentage(targetHeader);
        } */
      } catch (e) {
        console.error(`failed to fetch JSON for game ${gameId}`);
        console.error(e);
      }
    }
    tracker.currentGame = "scramble"; // to make Extreme Labs and Dash Spell work
  }
  
  function handleTimerSelection(e) {
    let target = document.getElementById("ifShowingTimer");
    if (e.target.checked) {
      if (target.classList) { // browser compatibility logic
        target.classList.remove("hidden");
      } else {
        target.className += target.className.replace(/\bhidden\b/g);
      }
    } else {
      if (target.classList) { // browser compatibility logic
        target.classList.add("hidden");
      } else {
        target.className += " hidden";
      }
    }
  }
  
  function handleSpriteSelection(e) {
    let targetA = document.getElementById("ifShowingSprites");
    let targetB = document.getElementById("ifNotShowingSprites");
    let targetC = document.getElementById("showAllSpritesPrompt");
    if (e.target.checked) {
      if (targetA.classList) { // browser compatibility logic
        targetA.classList.remove("hidden");
        targetB.classList.add("hidden");
        targetC.classList.remove("hidden");
      } else {
        targetA.className += target.className.replace(/\bhidden\b/g);
        targetB.className += " hidden";
        targetC.className += target.className.replace(/\bhidden\b/g);
      }
    } else {
      if (targetA.classList) { // browser compatibility logic
        targetA.classList.add("hidden");
        targetB.classList.remove("hidden");
        targetC.classList.add("hidden");
      } else {
        targetA.className += " hidden";
        targetB.className += target.className.replace(/\bhidden\b/g);
        targetC.className += " hidden";
      }
    }
  }
  
  function handleSpriteTypeSelection(e) {
    let targetA = document.getElementById("ifUsingMZMSprites");
    let targetB = document.getElementById("ifNotUsingMZMSprites");
    if (e.target.checked) {
      if (targetA.classList) { // browser compatibility logic
        targetA.classList.remove("hidden");
        targetB.classList.add("hidden");
      } else {
        targetA.className += target.className.replace(/\bhidden\b/g);
        targetB.className += " hidden";
      }
    } else {
      if (targetA.classList) { // browser compatibility logic
        targetA.classList.add("hidden");
        targetB.classList.remove("hidden");
      } else {
        targetA.className += " hidden";
        targetB.className += target.className.replace(/\bhidden\b/g);
      }
    }
  }
  
  function handleSyncSelection(e) {
    let targetA = document.getElementById("isSyncingItems");
    if (e.target.checked) {
      if (targetA.classList) { // browser compatibility logic
        targetA.classList.remove("hidden");
      } else {
        targetA.className += target.className.replace(/\bhidden\b/g);
      }
    } else {
      if (targetA.classList) { // browser compatibility logic
        targetA.classList.add("hidden");
      } else {
        targetA.className += " hidden";
      }
    }
  }
  
  async function handleDropdownSelection(e) {
    let keyslotTarget = document.getElementById("ifKeyslotsExist");
    let scrambleSyncTarget = document.getElementById("ifScrambleSelected");
    let showTotalsPrompt = document.getElementById("showTotalsPrompt");
    let showTimerTarget = document.getElementById("showTimerPrompt");
    let scrambleSelectionTarget = document.getElementById("scrambleSelectionGroup");
    let layoutSelectElement = document.getElementById("layoutSelector");
    
    if (e.target.value === "scramble") {
      if (scrambleSelectionTarget.classList) {
        scrambleSelectionTarget.classList.remove("hidden");
        scrambleSyncTarget.classList.remove("hidden");
        showTotalsPrompt.classList.add("hidden");
        showTimerTarget.classList.add("hidden");
      } else {
        scrambleSelectionTarget.className += target.className.replace(/\bhidden\b/g);
        scrambleSyncTarget.className += target.className.replace(/\bhidden\b/g);
        showTotalsPrompt.className += " hidden";
        showTimerTarget.className += " hidden";
      }
      layoutSelectElement.replaceChildren();
      layoutSelectElement.disabled = true;
    } else {
      if (scrambleSelectionTarget.classList) {
        scrambleSelectionTarget.classList.add("hidden");
        scrambleSyncTarget.classList.add("hidden");
        showTotalsPrompt.classList.remove("hidden");
        showTimerTarget.classList.remove("hidden");
      } else {
        scrambleSelectionTarget.className += " hidden";
        scrambleSyncTarget.className += " hidden";
        showTotalsPrompt.className += target.className.replace(/\bhidden\b/g);
        showTimerTarget.className += target.className.replace(/\bhidden\b/g);
      }
      
      if (e.target.value) {
        // add fetch here; must be async because dropdown must be repopulated with options
        try {
          const gameId = main.games[e.target.value];
          const response = await fetch(`${main.jsonDir}/${gameId}.json`);
          const data = await response.json();
          const dataStruct = data[gameId];
          let newOptions = [];
          
          if (dataStruct.checklistLayouts && !Array.isArray(dataStruct.checklistLayouts)) {
            const layoutSpecifications = Object.keys(dataStruct.checklistLayouts);
            
            for (const layoutSpec of layoutSpecifications) {
              let newOption = document.createElement("option");
              newOption.value = layoutSpec;
              newOption.innerText = layoutSpec;
              if (dataStruct.hasOwnProperty("customLayoutLabels") && dataStruct.customLayoutLabels.hasOwnProperty(layoutSpec)) {
                newOption.innerText = dataStruct.customLayoutLabels[layoutSpec];
              } else if (dataStruct.hasOwnProperty("defaultLayout") && dataStruct.defaultLayout === layoutSpec) {
                newOption.innerText = `Default (${layoutSpec})`;
              }
              newOptions.push(newOption);
            }
          } else {
            let defaultOption = document.createElement("option");
            defaultOption.value = "";
            defaultOption.selected = true;
            defaultOption.innerText = "Default setting";
            newOptions.push(defaultOption);
          }
          
          layoutSelectElement.replaceChildren(...newOptions);
          layoutSelectElement.disabled = newOptions.length === 1;
          
          if (dataStruct.hasKeyslots) {
            if (keyslotTarget.classList) {
              keyslotTarget.classList.remove("hidden");
            } else {
              keyslotTarget.className += target.className.replace(/\bhidden\b/g);
            }
          } else {
            if (keyslotTarget.classList) {
              keyslotTarget.classList.add("hidden");
            } else {
              keyslotTarget.className += " hidden";
            }
          }
        } catch (err) {
          console.error(`failed to fetch JSON for game ${e.target.value}`);
          console.error(err);
            
          let defaultOption = document.createElement("option");
          defaultOption.value = "";
          defaultOption.selected = true;
          defaultOption.innerText = "Default setting";
          
          layoutSelectElement.replaceChildren(defaultOption);
          layoutSelectElement.disabled = newOptions.length === 1;
        }
      }
    }
  }
  
  function handlePresetSelection(e) {
    if (e.type === "change") {
      let newValue = e.target.value;
      let selectedGames = {...main.games};
      selectedGames.fIn = match;
      selectedGames.fOut = filterOut;
      const masterFilter = [...Object.keys(main.games)];
      
      switch (newValue) {
        case 'all_metroid':
          selectedGames = selectedGames.fIn(allMetroidList);
          break;
        case 'all_zelda':
          selectedGames = selectedGames.fIn(allZeldaList);
          break;
        case 'z1m1':
          selectedGames = selectedGames.fIn(z1m1List);
          break;
        case 'smz3':
          selectedGames = selectedGames.fIn(smz3List);
          break;
        case 'no_fangames':
          selectedGames = selectedGames.fOut(fangamesList);
          break;
        case 'none':
          selectedGames = selectedGames.fIn([]);
          break;
        case 'all':
          selectedGames = selectedGames.fIn(masterFilter);
          break;
        default:
          break;
      }
      
      let cleanedSelection = [];
    
      for (const [key, value] of Object.entries(selectedGames)) {
        if (typeof value === "function") {
          continue;
        }
        cleanedSelection.push(key);
      }
      
      let formToFind = document.forms["startupMenu"];
      
      for (const filteredGame of masterFilter) {
        let formItem = formToFind[filteredGame];
        if (formItem) {
          formItem.checked = cleanedSelection.includes(filteredGame);
        }
      }
    }
  }
  
  function makePanel(coreData, overrideData = {}, isPostConversion = false) {
    if (coreData.id === "-" || coreData.lookupId === -1) {
      return;
    }
    
    let returnCore = {
      ...coreData,
      ...overrideData,
    };
    
    return returnCore;
  }
  
  function makePanelsOutOfList(incomingArray, overrideData = {}) {
    let returnArray = [];
    for (const entry of incomingArray) {
      if (entry.id === "-" || entry.lookupId === -1) {
        continue;
      }
      
      let panel = makePanel(entry, overrideData);
      if (panel) {
        returnArray.push(panel);
      }
    }
    return returnArray;
  }
  
  function makePanels() {
    if (tracker.currentGame && tracker.workingData) {
      let allPanels = [];
      let totalCount = 0;
      
      for (const item of tracker.workingData.items) {
        if (item.hasOwnProperty("segments") && item.segments.length) {
          allPanels = [...allPanels, ...makePanelsOutOfList(item.segments)];
        } else if (item.id === "-" || item.lookupId === -1) {
          continue;
        } else {
          allPanels = [...allPanels, makePanel(item)];
        }
      }
      
      allPanels = [...allPanels, ...makePanelsOutOfList(tracker.workingData.bosses, { nodeType:"boss", })];
      allPanels = [...allPanels, ...makePanelsOutOfList(tracker.workingData.extras)];
      
      totalCount += allPanels.length;
      
      let [bossArray, remainderArray5] = main.partition(allPanels, panel => nodeTypesBossTier.includes(panel.nodeType));
      let [itemArray, remainderArray7] = main.partition(remainderArray5, panel => nodeTypesItemTier.includes(panel.nodeType));
      let [eventArray, remainderArray8] = main.partition(remainderArray7, panel => nodeTypesExtraTier.includes(panel.nodeType));
      
      //let tempTotal = bossArray.length + itemArray.length + eventArray.length;
      //if (totalCount !== tempTotal) {
      //  console.warn("count mismatch:", totalCount, "vs", tempTotal, '((', bossArray.length, itemArray.length, eventArray.length, '))');
      //}
      
      //console.debug(bossArray, itemArray, eventArray);
      
      let hierarchy = [...bossArray, ...itemArray, ...eventArray];
      
      let panels = [];
      
      for (const entry of tracker.workingData.checklistLayout) {
        if (entry.hasOwnProperty("disabled") && entry.disabled) {
          // console.log("skipping new", entry)
          continue;
        }
        let panel = {};
        let hierarchyLookup = hierarchy.find(({ bossId, itemId, extraId }) => {
          let lookupCode = bossId || itemId || extraId || -1;
          return lookupCode === entry.lookupId;
        }) || {};
        panel = {...hierarchyLookup, ...entry};
        
        if (panel.hasOwnProperty("segments") && panel.segments.length) {
          let segmentList = panel.segments.filter(seg => !seg.hasOwnProperty("disabled") || !seg.disabled);
          for (let i = 0; i < segmentList.length; i++) {
            let segmentBase = segmentList[i];
            if (segmentBase.hasOwnProperty("disabled") && segmentBase.disabled) {
              console.log("skipping new segment", segmentBase);
              continue;
            }
            let segmentLookup = hierarchy.find(({ bossId, itemId, extraId }) => {
              let lookupCode = bossId || itemId || extraId || -1;
              return lookupCode === segmentBase.lookupId;
            }) || {};
            segmentList[i] = {...segmentLookup, ...segmentBase};
          }
          panel.segments = [...segmentList];
        }
        
        panels.push(panel);
      }
      
      return panels;
    }
    console.warn("game and rawData not specified");
    return [];
  }
  
  function checkIfEveryItemHasProperGraphics(element, isSegment, currentGame, parentData = {}) {
    let isThisAProblem = false;
    
    if (!isSegment) {
      if (element.hasOwnProperty("segments") && element.segments.length > 0) {
        return element.segments.map(segment => checkIfEveryItemHasProperGraphics(segment, true, currentGame, element)).reduce((acc, curr) => acc && curr, true);
      }
    }
    
    if (element.id === "-" || element.lookupId === -1) {
      return true;
    }
    
    let resultsFound = ['', '', ''];
    const foundStyleSheets = document.styleSheets;
    
    let scrambleMessage = "problem for both modes";
    let flagDisplayIfScramble = false;
    let flagClearIfScramble = false;
    let hasSpriteAttribute = element.hasOwnProperty("sprite");
    if ((element.hasOwnProperty("displayIfScramble") && element.displayIfScramble) || (isSegment && parentData.hasOwnProperty("displayIfScramble") && parentData.displayIfScramble)) {
      scrambleMessage = "problem for Randomizer Mode only";
      flagDisplayIfScramble = true;
    }
    
    if ((element.hasOwnProperty("clearIfScramble") && element.clearIfScramble) || (isSegment && parentData.hasOwnProperty("clearIfScramble") && parentData.clearIfScramble)) {
      scrambleMessage = "problem only outside Randomizer Mode";
      flagClearIfScramble = true;
    }
    // console.log(foundStyleSheets);
    
    const skipGamesListForAll = [...nonstandardizedList];
    const skipGamesListForMZMItems = [...skipGamesListForAll, "mrd", "p2d", "mpo", "mcon", "am2r", "mng", "mttne", "mpff"];
    const skipGamesListForSprites = [...skipGamesListForAll];
    const skipGamesListForPlaceholders = [...skipGamesListForAll];
    
    for (const sheet of foundStyleSheets) {
      let ruleFound = false;
      try {
        let ruleset = sheet.rules || sheet.cssRules;
        if (ruleset && sheet && sheet.ownerNode && sheet.ownerNode.attributes && sheet.ownerNode.attributes.href) {
          let validSheet = false;
          let sheetType = -1;
          let findStyleString;
          let trackingSprites = false;
          let cssFile = sheet.ownerNode.attributes.href.nodeValue;
          let elementName = element.id;
          
          if (cssFile === 'allspritesMapping.css' && !skipGamesListForMZMItems.includes(currentGame)) {
            validSheet = true;
            sheetType = 2;
            // ruleset = ruleset[0].rules || ruleset[0].cssRules; // Restore IF a media query is wrapped around the file
            if (hasSpriteAttribute) {
              elementName = element.sprite;
              trackingSprites = true;
            } else {
              elementName = element.id;
              trackingSprites = false;
            }
            findStyleString = `.game-${currentGame} .usesAllSprites .item-image.${elementName}`;
          } else if (cssFile === 'spriteMapping.css' && !skipGamesListForSprites.includes(currentGame)) {
            validSheet = true;
            sheetType = 1;
            // ruleset = ruleset[0].rules || ruleset[0].cssRules; // Restore IF a media query is wrapped around the file
            if (hasSpriteAttribute) {
              elementName = element.sprite;
              findStyleString = `.game-${currentGame} .usesSprite .item-image.${elementName}`;
              trackingSprites = true;
            } else {
              elementName = element.id;
              resultsFound[sheetType] = `unable to find sprite for ${elementName} in file ${cssFile}, ${scrambleMessage}`;
              continue;
            }
          } else if (cssFile === 'iconMapping.css' && !skipGamesListForPlaceholders.includes(currentGame)) {
            validSheet = true;
            sheetType = 0;
            elementName = element.id;
            findStyleString = `.item-image.${elementName}`;
            trackingSprites = false;
          }
          
          if (validSheet) {
            // console.log(sheetType, findStyleString, trackingSprites);
            resultsFound[sheetType] = `unable to find style rule for ${trackingSprites ? 'sprite' : 'placeholder'} "${elementName}" in file ${cssFile}, ${scrambleMessage}`;
            
            for (const currentRule of ruleset) {
              let splitSelector = currentRule.selectorText.split(',');
              if (splitSelector.length > 1) {
                let splitBreak = false;
                for (const isolatedSelector of splitSelector) {
                  if (isolatedSelector.trim() === findStyleString) {
                    // console.info("located", findStyleString);
                    splitBreak = true;
                    ruleFound = true;
                    break;
                  }
                }
                
                if (splitBreak) {
                  break;
                }
              } else {
                if (currentRule.selectorText === findStyleString) {
                  // console.info("located", findStyleString);
                  ruleFound = true;
                  break;
                }
              }
            }
            if (ruleFound) {
              resultsFound[sheetType] = '';
            }
          }
        }
      } catch (e) {
        console.warn("cannot access", sheet.href, e);
      }
    }
    
    for (let i = 0; i < resultsFound.length; i++) {
      const passesScrambleFlags = (!flagClearIfScramble && tracker.isScramble) || (!flagDisplayIfScramble && !tracker.isScramble);
      if (resultsFound[i].length > 0) {
        if (i === 0 && !tracker.useSprites && !tracker.useAllSprites && passesScrambleFlags) {
          isThisAProblem = true;
          console.error(resultsFound[i]);
        } else if (i === 1 && tracker.useSprites && !tracker.useAllSprites && passesScrambleFlags) {
          isThisAProblem = true;
          console.warn(resultsFound[i]);
        } else if (i === 2 && tracker.useSprites && tracker.useAllSprites && passesScrambleFlags) {
          console.info(resultsFound[i]);
          if ((!hasSpriteAttribute || resultsFound[1].length > 0 || !skipGamesListForMZMItems.includes())) {
            isThisAProblem = true;
          }
        } else {
          // console.log(resultsFound[i]);
        }
      }
    }
    
    return !isThisAProblem;
  }
  
  function generate(destinationId) {
    const destination = document.getElementById(destinationId);
    
    //console.groupCollapsed(`>>> game ${tracker.currentGame} <<<`);
    
    if (tracker.workingData.checklistLayouts) {
      if (tracker.isScramble && tracker.workingData.scrambleLayout) {
        tracker.selectedLayout = tracker.workingData.scrambleLayout;
      }
      if (tracker.selectedLayout && tracker.workingData.checklistLayouts[tracker.selectedLayout]) {
        tracker.workingData.checklistLayout = tracker.workingData.checklistLayouts[tracker.selectedLayout];
      } else {
        if (tracker.selectedLayout) {
          console.warn("nonstandard layout specs requested:", tracker.selectedLayout, "; falling back to default layout");
        } else {
          if (!tracker.isScramble) {
            console.warn("no layout spec requested; falling back to default layout");
          }
        }
        let defaultLayoutKey = null;
        const layoutKeys = Object.keys(tracker.workingData.checklistLayouts);
        defaultLayoutKey = layoutKeys.includes(tracker.workingData.defaultLayout) ? tracker.workingData.defaultLayout : null;
        if (defaultLayoutKey) {
          tracker.selectedLayout = defaultLayoutKey;
          tracker.workingData.checklistLayout = tracker.workingData.checklistLayouts[tracker.selectedLayout];
        } else {
          throw "Missing layout data! Either there is no default layout provided in the JSON data, or it is not formatted properly!";
        }
      }
    }
    
    if (tracker.workingData.checklistLayout) {
      tracker.readyPanels = makePanels();
    } else {
      tracker.readyPanels = [...tracker.workingData.items].filter((entry) => {
        if (entry.hasOwnProperty("segments") && entry.segments.length > 0) {
          entry.segments = entry.segments.filter((segment) => {
            if (segment.hasOwnProperty("disabled") && segment.disabled) {
              // console.log("skipping segment", segment)
              return false;
            }
            return true;
          });
        }
        if (entry.hasOwnProperty("disabled") && entry.disabled) {
          // console.log("skipping classic", entry)
          return false;
        }
        return true;
      });
    }
    
    let itemWidth = 50;
    let hasProperGraphics = true;
    
    if (!nonstandardizedList.includes(tracker.currentGame)) {
      //console.group();
      hasProperGraphics = tracker.readyPanels.map(element => checkIfEveryItemHasProperGraphics(element, false, tracker.currentGame));
      hasProperGraphics = hasProperGraphics.reduce((acc, curr) => acc && curr, true);
      //console.groupEnd();
    }
    
    if ((tracker.useSprites || (tracker.useAllSprites && tracker.useSprites)) && hasProperGraphics) {
      itemWidth = 42;
    }
    if (nonstandardizedList.includes(tracker.currentGame)) {
      itemWidth = 42;
    } else if (!tracker.useAllSprites && tracker.useSprites && ["msr"].includes(tracker.currentGame)) {
      itemWidth = 50;
    } else if (!tracker.useAllSprites && tracker.useSprites && ["md", "mp", "mp2e", "mp3c"].includes(tracker.currentGame)) {
      itemWidth = 64;
    } else if (tracker.useSprites && ["mpff"].includes(tracker.currentGame)) {
      itemWidth = 64;
    } else if (!tracker.useAllSprites && tracker.useSprites && ["mom"].includes(tracker.currentGame)) {
      itemWidth = 60;
    }
    if (!hasProperGraphics) {
      console.warn("improper sprite graphics detected for", tracker.currentGame);
      if (tracker.useAllSprites) {
        console.warn("    recommend visually checking, as some tiles may not be aligned correctly!");
        // This is currently solved by hardcoding some sizes and margins in spriteMapping.css for some games...
        // TODO: solve this issue
        itemWidth = 50;
        if (["m1", "mzm", "m2ros", "sm"].includes(tracker.currentGame)) {
          itemWidth = 42;
        }
      } else if (!tracker.useSprites) {
        itemWidth = 50;
      } else {
        itemWidth = Math.max(itemWidth, 50);
      }
    }
    // console.log(tracker.currentGame, itemWidth, hasProperGraphics);
    
    let setWidth;
    
    if (tracker.isScramble && !tracker.selectedLayout) {
      if (tracker.workingData.hasOwnProperty("scrambleLayout")) {
        setWidth = parseInt(tracker.workingData.scrambleLayout.split('x')[0]);
      } else {
        setWidth = parseInt(tracker.workingData.defaultLayout.split('x')[0]);
      }
    } else {
      setWidth = parseInt(tracker.selectedLayout.split('x')[0]);
    }
    
    let containerWidth = "" + ((setWidth * (itemWidth + 6)) + 2) + "px";
    if (setWidth > 7 || parseInt(containerWidth) > 372) {
      console.warn(`recommend trimming layout width for ${tracker.currentGame}, currently at ${setWidth} (${containerWidth})`);
    }
    destination.style.width = containerWidth;
    //console.groupEnd();
    
    tracker.readyPanels.forEach((element, i) => renderEntry(destination, element, i, element.name || "", false, false, -1));
    
    if (!tracker.isScramble && (tracker.showTotals || tracker.showTimer)) {
      let breakRow = document.createElement("div");
      if (breakRow.classList) {
        breakRow.classList.add("flex-break");
      } else {
        breakRow.className = "flex-break";
      }
      destination.appendChild(breakRow);
    }
    if (!tracker.isScramble && tracker.showTotals) {
      renderPercentage(destination);
    }
    if (!tracker.isScramble && tracker.showTimer) {
      renderTimer(destination, setWidth);
    }
  }
  
  function validateStartup(e) {
    e.preventDefault();
    let gameInput = document.forms["startupMenu"]["selectedGame"].value;
    const masterFilter = [...Object.keys(main.games)];
    
    if (gameInput === "") {
      let error = document.getElementsByClassName("gameError")[0];
      
      if (error.classList) { // browser compatibility logic
        error.classList.remove("hide-error");
      } else {
        error.className += error.className.replace(/\bhide-error\b/g);
      }
      
      return;
    }
    
    let searchString = "?game=";
    
    if (document.forms["startupMenu"]["selectedGame"].value === "scramble") {
      searchString += "scramble";
    } else {
      searchString += main.games[document.forms["startupMenu"]["selectedGame"].value];
      
      if (document.forms["startupMenu"]["layout"].value) {
        searchString += "&l=" + document.forms["startupMenu"]["layout"].value;
      }
    }
    
    if (document.forms["startupMenu"]["useSprites"].checked) {
      searchString += "&s=true";
    }
    if (document.forms["startupMenu"]["useAllSprites"].checked) {
      searchString += "&as=true";
    }
    if (document.forms["startupMenu"]["useDarkMode"].checked) {
      searchString += "&d=true";
    }
    if (document.forms["startupMenu"]["showTotals"].checked) {
      searchString += "&pt=true";
    }
    if (document.forms["startupMenu"]["showTimer"].checked) {
      searchString += "&t=true";
    }
    if (document.forms["startupMenu"]["useKeyslots"].checked) {
      searchString += "&k=true";
    }
    if (document.forms["startupMenu"]["scrambleSync"].checked) {
      searchString += "&sync=true";
    }
    if (document.forms["startupMenu"]["selectedGame"].value === "scramble") {
      let formToFind = document.forms["startupMenu"];
      let selectedGames = [];
      
      for (const foundGame of masterFilter) {
        let formItem = formToFind[foundGame];
        if (formItem && formItem.checked) {
          selectedGames.push(formItem.value);
        }
      }
      if (selectedGames.length) {
        searchString += "&games=" + selectedGames.join(',');
      } else {
        searchString += "&games=" + masterFilter.join(',');
      }
    }
    
    if (document.forms["startupMenu"]["selectedLocale"].value !== "other") {
      searchString += "&loc=" + document.forms["startupMenu"]["selectedLocale"].value.replace(/[^\w\s]/gi, '');
    }
    location.search = searchString;
  }
  
  function start() {
    if (location.search.length) {
      const queryParams = location.search.split('?')[1].split('&');
      let queryDict = {};
      for (const queryParam of queryParams) {
        const kv = queryParam.split('=');
        let k = kv[0];
        let val = kv[1];
        val = decodeURIComponent(val);
        val = val.replace(/\+/g, ' ');
        
        queryDict[k] = val;
      }
      let incomingGame = queryDict.game;
      
      let selectedLayout = queryDict.l || '';
      tracker.selectedLayout = incomingGame !== "scramble" && selectedLayout.length ? selectedLayout : null;
      
      let willUseDarkMode = !!queryDict.d;
      willUseDarkMode = !!JSON.parse(willUseDarkMode);
      if (willUseDarkMode) {
        if (document.body.classList) {
          document.body.classList.add("dark-mode");
        } else {
          document.body.className += "dark-mode";
        }
      }
      let willUseSprites = !!queryDict.s;
      willUseSprites = !!JSON.parse(willUseSprites);
      tracker.useSprites = willUseSprites;
      
      let willUseAllSprites = !!queryDict.as;
      willUseAllSprites = !!JSON.parse(willUseAllSprites);
      tracker.useAllSprites = willUseAllSprites;
      
      let willShowTotals = !!queryDict.pt;
      willShowTotals = !!JSON.parse(willShowTotals);
      tracker.showTotals = willShowTotals;
      
      let willShowTimer = !!queryDict.t;
      willShowTimer = !!JSON.parse(willShowTimer);
      tracker.showTimer = willShowTimer;
      
      let willUseKeyslots = !!queryDict.k;
      willUseKeyslots = !!JSON.parse(willUseKeyslots);
      tracker.useKeyslots = willUseKeyslots;
      
      let selectedLocale = queryDict.loc || '';
      tracker.useLocale = selectedLocale.length ? selectedLocale : null;
      
      if (incomingGame === "scramble") {
        let gamesList = queryDict.games.split(',');
        let willSyncClicks = !!queryDict.sync;
        willSyncClicks = !!JSON.parse(willSyncClicks);
        tracker.scrambleSync = willSyncClicks;
        tracker.scrambleStart(gamesList);
        return;
      }
      
      // add fetch here; can be sync because nothing else depends on it
      fetch(`${main.jsonDir}/${incomingGame}.json`)
        .then(response => response.json())
        .then(data => {
          if (data.hasOwnProperty(incomingGame)) {
            let game = main.findKey(main.games, incomingGame);
            tracker.currentGame = incomingGame;
            if (document.body.classList) {
              document.body.classList.add("game-" + incomingGame);
            } else {
              document.body.className += " game-" + incomingGame;
            }
            tracker.workingData = data[incomingGame];
            let targetingData = document.forms["startupMenu"]["selectedGame"].options;
            // exception, targetingData is HTMLOptionsCollection not array
            let foundItem = null;
            for (let i = 0; i < targetingData.length; i++) {
              if (targetingData[i].value == game) {
                foundItem = targetingData[i];
              }
            }
            if (foundItem) {
              document.title += " - " + foundItem.innerHTML;
            }
            
            let menuPointer = document.getElementById("selection");
            menuPointer.remove();
            
            let target = document.getElementById("itemField");
            if (target.classList) { // browser compatibility logic
              target.classList.remove("hide-section");
            } else {
              target.className += target.className.replace(/\bhide-section\b/g);
            }
            
            tracker.generate("itemField");
          }
        })
        .catch(e => {
          console.error(`failed to fetch JSON for game ${incomingGame}`);
          console.error(e);
        });
    }
  }

  tracker.renderTimer = renderTimer;
  tracker.renderPercentage = renderPercentage;
  tracker.handleTimerSelection = handleTimerSelection;
  tracker.handleSpriteSelection = handleSpriteSelection;
  tracker.handleSpriteTypeSelection = handleSpriteTypeSelection;
  tracker.handleSyncSelection = handleSyncSelection;
  tracker.handleDropdownSelection = handleDropdownSelection;
  tracker.handlePresetSelection = handlePresetSelection;
  tracker.validateStartup = validateStartup;
  tracker.scrambleStart = scrambleStart;
  tracker.generate = generate;
  tracker.start = start;
})();