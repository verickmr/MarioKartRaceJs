function createCharacter(choice) {
  switch (choice.toLowerCase()) {
    case "mario":
      return { name: "Mario", speed: 4, handling: 3, power: 3, points: 0 };
    case "peach":
      return { name: "Peach", speed: 3, handling: 4, power: 2, points: 0 };
    case "yoshi":
      return { name: "Yoshi", speed: 2, handling: 4, power: 3, points: 0 };
    case "bowser":
      return { name: "Bowser", speed: 5, handling: 2, power: 5, points: 0 };
    case "luigi":
      return { name: "Luigi", speed: 3, handling: 4, power: 4, points: 0 };
    case "donkey kong":
    case "dk":
      return { name: "Donkey Kong", speed: 2, handling: 2, power: 5, points: 0 };
    default:
      throw new Error(`Character "${choice}" not found!`);
  }
}

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function race(player1, player2) {
  console.log(`🏁 Starting race between ${player1.name} and ${player2.name}!\n`);
  const trackTypes = ["STRAIGHT", "CURVE", "DUEL"];

  for (let round = 1; round <= 5; round++) {
    const block = trackTypes[Math.floor(Math.random() * trackTypes.length)];
    console.log(`Round ${round}: Track type = ${block}`);

    const dice1 = rollDice();
    const dice2 = rollDice();
    let score1 = 0;
    let score2 = 0;

    switch (block) {
      case "STRAIGHT":
        score1 = dice1 + player1.speed;
        score2 = dice2 + player2.speed;
        break;
      case "CURVE":
        score1 = dice1 + player1.handling;
        score2 = dice2 + player2.handling;
        break;
      case "DUEL":
        score1 = dice1 + player1.power;
        score2 = dice2 + player2.power;
        break;
    }

    console.log(
      `${player1.name} rolled ${dice1} (${score1}) | ${player2.name} rolled ${dice2} (${score2})`
    );

    if (block === "DUEL") {
      if (score1 > score2) {
        player2.points = Math.max(0, player2.points - 1);
        console.log(`${player1.name} wins the duel! ${player2.name} loses 1 point.`);
      } else if (score2 > score1) {
        player1.points = Math.max(0, player1.points - 1);
        console.log(`${player2.name} wins the duel! ${player1.name} loses 1 point.`);
      } else {
        console.log("It's a tie — no points lost.");
      }
    } else {
      if (score1 > score2) {
        player1.points++;
        console.log(`${player1.name} wins the round!`);
      } else if (score2 > score1) {
        player2.points++;
        console.log(`${player2.name} wins the round!`);
      } else {
        console.log("It's a tie!");
      }
    }

    console.log(`→ Score: ${player1.name} ${player1.points} x ${player2.points} ${player2.name}\n`);
  }

  console.log("🏆 FINAL RESULT 🏆");
  if (player1.points > player2.points) {
    console.log(`${player1.name} wins with ${player1.points} points!`);
  } else if (player2.points > player1.points) {
    console.log(`${player2.name} wins with ${player
