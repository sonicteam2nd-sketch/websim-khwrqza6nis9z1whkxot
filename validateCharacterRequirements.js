/**
 * Validates that all selected modifiers have their required characters selected.
 * @param {string[]} selectedModifiers - Names of selected modifiers.
 * @param {string[]} checkedCharacters - Names of selected characters.
 * @returns {string|null} Error message or null if valid.
 */
export function validateCharacterRequirements(selectedModifiers, checkedCharacters) {
  const hasOrenSelected = checkedCharacters.includes("EVIL Oren");
  const hasRaddySelected = checkedCharacters.includes("EVIL Raddy");
  const hasClukrSelected = checkedCharacters.includes("EVIL Clukr");
  const hasFunBotSelected = checkedCharacters.includes("EVIL Fun Bot");
  const hasVineriaSelected = checkedCharacters.includes("EVIL Vineria");
  const hasGraySelected = checkedCharacters.includes("EVIL Gray");
  const hasBrudSelected = checkedCharacters.includes("EVIL Brud");
  const hasGarnoldSelected = checkedCharacters.includes("EVIL Garnold");
  const hasOWAKCXSelected = checkedCharacters.includes("EVIL OWAKCX");
  const hasSkySelected = checkedCharacters.includes("EVIL Sky");
  const hasDurpleSelected = checkedCharacters.includes("EVIL Durple");
  const hasMrTreeSelected = checkedCharacters.includes("EVIL Mr. Tree");
  const hasSimonSelected = checkedCharacters.includes("EVIL Simon");
  const hasTunnerSelected = checkedCharacters.includes("EVIL Tunner");
  const hasWendaSelected = checkedCharacters.includes("EVIL Wenda");
  const hasPinkiSelected = checkedCharacters.includes("EVIL Pinki");
  const hasJevinSelected = checkedCharacters.includes("EVIL Jevin");
  const hasBlackSelected = checkedCharacters.includes("EVIL Black");

  // Base Requirements
  if (selectedModifiers.includes("Crazed Gunman") && !hasTunnerSelected) {
    return 'The "Crazed Gunman" modifier requires "EVIL Tunner" to be selected.';
  }
  if (selectedModifiers.includes("Soft Wenda") && !hasWendaSelected) {
    return 'The "Soft Wenda" modifier requires "EVIL Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Lazy Tunner") && !hasTunnerSelected) {
    return 'The "Lazy Tunner" modifier requires "EVIL Tunner" to be selected.';
  }
  if (selectedModifiers.includes("Mortuus Vivus") && !hasJevinSelected) {
    return 'The "Mortuus Vivus" modifier requires "EVIL Jevin" to be selected.';
  }
  if (selectedModifiers.includes("Oops") && !hasBrudSelected) {
    return 'The "Oops" modifier requires "EVIL Brud" to be selected.';
  }
  if (selectedModifiers.includes("De-Slangified") && !hasOrenSelected) {
    return 'The "De-Slangified" modifier requires "EVIL Oren" to be selected.';
  }
  if (selectedModifiers.includes("Rust Away") && !hasFunBotSelected) {
    return 'The "Rust Away" modifier requires "EVIL Fun Bot" to be selected.';
  }
  if (selectedModifiers.includes("Radder") && !hasRaddySelected) {
    return 'The "Radder" modifier requires "EVIL Raddy" to be selected.';
  }
  if (selectedModifiers.includes("Pinkiwave") && !hasPinkiSelected) {
    return 'The "Pinkiwave" modifier requires "EVIL Pinki" to be selected.';
  }
  if (selectedModifiers.includes("One by one") && !hasWendaSelected) {
    return 'The "One by one" modifier requires "EVIL Wenda" to be selected.';
  }
  if (selectedModifiers.includes("FURWAKCX") && !hasOWAKCXSelected) {
    return 'The "FURWAKCX" modifier requires "EVIL OWAKCX" to be selected.';
  }
  if (selectedModifiers.includes("Silly Simon!") && !hasSimonSelected) {
    return 'The "Silly Simon!" modifier requires "EVIL Simon" to be selected.';
  }
  if (selectedModifiers.includes("Bygone Golden Boy") && !hasGarnoldSelected) {
    return 'The "Bygone Golden Boy" modifier requires "EVIL Garnold" to be selected.';
  }
  if (selectedModifiers.includes("Oren Voorhees") && !hasOrenSelected) {
    return 'The "Oren Voorhees" modifier requires "EVIL Oren" to be selected.';
  }
  if (selectedModifiers.includes("Broken Up") && !(hasOrenSelected && hasPinkiSelected)) {
    return 'The "Broken Up" modifier requires both "EVIL Oren" and "EVIL Pinki" to be selected.';
  }
  if (selectedModifiers.includes("DustTunner") && !(hasTunnerSelected && hasWendaSelected)) {
    return 'The "DustTunner" modifier requires both "EVIL Tunner" and "EVIL Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Episode Brud") && !hasBrudSelected) {
    return 'The "Episode Brud" modifier requires "EVIL Brud" to be selected.';
  }
  if (selectedModifiers.includes("Haunted") && !hasBlackSelected) {
    return 'The "Haunted" modifier requires "EVIL Black" to be selected.';
  }
  if (selectedModifiers.includes("Bad Failsons") && !(hasClukrSelected && hasGarnoldSelected)) {
    return 'The "Bad Failsons" modifier requires both "EVIL Clukr" and "EVIL Garnold" to be selected.';
  }
  if (selectedModifiers.includes("Violet Justice") && !hasDurpleSelected) {
    return 'The "Violet Justice" modifier requires "EVIL Durple" to be selected.';
  }
  if (selectedModifiers.includes("What You Deserve") && !(hasGraySelected && hasWendaSelected)) {
    return 'The "What You Deserve" modifier requires both "EVIL Gray" and "EVIL Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Deserved Justice") && !(selectedModifiers.includes("What You Deserve") && hasGraySelected && hasWendaSelected && hasTunnerSelected)) {
    return 'The "Deserved Justice" modifier requires "What You Deserve", "EVIL Gray", "EVIL Wenda", and "EVIL Tunner" to be selected.';
  }
  if (selectedModifiers.includes("NOOOOOOOO") && !hasMrTreeSelected) {
    return 'The "NOOOOOOOO" modifier requires "EVIL Mr. Tree" to be selected.';
  }
  if (selectedModifiers.includes("Keep A Straight Face") && !hasGraySelected) {
    return 'The "Keep A Straight Face" modifier requires "EVIL Gray" to be selected.';
  }

  // Part 11 Character Requirements
  if (selectedModifiers.includes("Oren's Big Break") && !hasOrenSelected) {
    return 'The "Oren\'s Big Break" modifier requires "EVIL Oren" to be selected.';
  }
  if (selectedModifiers.includes("Raddy's Retirement") && !hasRaddySelected) {
    return 'The "Raddy\'s Retirement" modifier requires "EVIL Raddy" to be selected.';
  }
  if (selectedModifiers.includes("Clukr's Masterpiece") && !hasClukrSelected) {
    return 'The "Clukr\'s Masterpiece" modifier requires "EVIL Clukr" to be selected.';
  }
  if (selectedModifiers.includes("Fun Bot's Error 404") && !hasFunBotSelected) {
    return 'The "Fun Bot\'s Error 404" modifier requires "EVIL Fun Bot" to be selected.';
  }
  if (selectedModifiers.includes("Vineria's Overgrowth") && !hasVineriaSelected) {
    return 'The "Vineria\'s Overgrowth" modifier requires "EVIL Vineria" to be selected.';
  }
  if (selectedModifiers.includes("Gray's Grayer Day") && !hasGraySelected) {
    return 'The "Gray\'s Grayer Day" modifier requires "EVIL Gray" to be selected.';
  }
  if (selectedModifiers.includes("Brud's Bucket List") && !hasBrudSelected) {
    return 'The "Brud\'s Bucket List" modifier requires "EVIL Brud" to be selected.';
  }
  if (selectedModifiers.includes("Garnold's Plastic Touch") && !hasGarnoldSelected) {
    return 'The "Garnold\'s Plastic Touch" modifier requires "EVIL Garnold" to be selected.';
  }
  if (selectedModifiers.includes("OWAKCX's Quiet Time") && !hasOWAKCXSelected) {
    return 'The "OWAKCX\'s Quiet Time" modifier requires "EVIL OWAKCX" to be selected.';
  }
  if (selectedModifiers.includes("Sky's Stuffed Army") && !hasSkySelected) {
    return 'The "Sky\'s Stuffed Army" modifier requires "EVIL Sky" to be selected.';
  }
  if (selectedModifiers.includes("Mr. Sun's Day Off") && !checkedCharacters.includes("EVIL Mr. Sun")) {
    return 'The "Mr. Sun\'s Day Off" modifier requires "EVIL Mr. Sun" to be selected.';
  }
  if (selectedModifiers.includes("Durple's Trumpet Terror") && !hasDurpleSelected) {
    return 'The "Durple\'s Trumpet Terror" modifier requires "EVIL Durple" to be selected.';
  }
  if (selectedModifiers.includes("Mr. Tree's Roots") && !hasMrTreeSelected) {
    return 'The "Mr. Tree\'s Roots" modifier requires "EVIL Mr. Tree" to be selected.';
  }
  if (selectedModifiers.includes("Simon's Speed Limit") && !hasSimonSelected) {
    return 'The "Simon\'s Speed Limit" modifier requires "EVIL Simon" to be selected.';
  }
  if (selectedModifiers.includes("Tunner's Traffic Stop") && !hasTunnerSelected) {
    return 'The "Tunner\'s Traffic Stop" modifier requires "EVIL Tunner" to be selected.';
  }
  if (selectedModifiers.includes("The Blue Screen of Death") && !checkedCharacters.includes("EVIL Mr. Fun Computer")) {
    return 'The "The Blue Screen of Death" modifier requires "EVIL Mr. Fun Computer" to be selected.';
  }
  if (selectedModifiers.includes("Wenda's Purr-suasion") && !hasWendaSelected) {
    return 'The "Wenda\'s Purr-suasion" modifier requires "EVIL Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Pinki's Pogo Curse") && !hasPinkiSelected) {
    return 'The "Pinki\'s Pogo Curse" modifier requires "EVIL Pinki" to be selected.';
  }
  if (selectedModifiers.includes("Jevin's Unholy Bake-off") && !hasJevinSelected) {
    return 'The "Jevin\'s Unholy Bake-off" modifier requires "EVIL Jevin" to be selected.';
  }
  if (selectedModifiers.includes("Black's Grandpa Mode") && !hasBlackSelected) {
    return 'The "Black\'s Grandpa Mode" modifier requires "EVIL Black" to be selected.';
  }
  if (selectedModifiers.includes("The Invisible World") && !hasOWAKCXSelected) {
    return 'The "The Invisible World" modifier requires "EVIL OWAKCX" to be selected.';
  }

  return null;
}