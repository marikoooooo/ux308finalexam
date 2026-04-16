let currentState = welcoming;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput() {
  currentState = welcoming;
}

function welcoming() {
  let aReturn = [];
  currentState = choosing;
  aReturn.push("Welcome to Petal & Polish 💅");
  aReturn.push("We offer Gel Manicures, Pedicures, and Nail Art. Which service would you like today?");
  return aReturn;
}

function choosing(sInput) {
  let aReturn = [];
  currentState = upselling;
  const input = sInput.toLowerCase();

  if (input.includes('gel') || input.includes('manicure')) {
    aReturn.push("A Gel Manicure — wonderful choice! ✨");
    aReturn.push("Your appointment has been noted. Would you like to add a nourishing cuticle oil to take home with you? (yes / no)");
  } else if (input.includes('pedicure')) {
    aReturn.push("A Pedicure — perfect for some well-deserved relaxation! 🦶");
    aReturn.push("Your appointment has been noted. Would you like to add a nourishing cuticle oil to take home with you? (yes / no)");
  } else if (input.includes('nail art') || input.includes('art')) {
    aReturn.push("Nail Art — let's create something beautiful! 🎨");
    aReturn.push("Your appointment has been noted. Would you like to add a nourishing cuticle oil to take home with you? (yes / no)");
  } else {
    currentState = choosing;
    aReturn.push("We'd love to help! 🌸");
    aReturn.push("Please choose from: Gel Manicure, Pedicure, or Nail Art.");
  }

  return aReturn;
}

function upselling(sInput) {
  let aReturn = [];
  currentState = welcoming;
  const input = sInput.toLowerCase();

  if (input.startsWith('y')) {
    aReturn.push("Lovely! We'll have a cuticle oil ready for you at checkout. 🌿");
    aReturn.push("We look forward to seeing you at Petal & Polish. See you soon! 💕");
  } else {
    aReturn.push("No problem at all!");
    aReturn.push("We look forward to seeing you at Petal & Polish. See you soon! 💕");
  }

  return aReturn;
}