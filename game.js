
const readline = require("node:readline/promises");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Завдання 1. Створення персонажа
let playerName = "";
let playerHealth = 100;
let attackPower = 20;
let gold = 0;
let isGameRunning = true;

// Масив кімнат
const rooms = [
  "Темний коридор",
  "Кімната монстра",
  "Скарбниця"
];

// Завдання 2. Інформація про персонажа
function showPlayerInfo() {
  console.log("\n--- Характеристики героя ---");
  console.log(`Ім'я: ${playerName}`);
  console.log(`Здоров'я: ${playerHealth}`);
  console.log(`Сила атаки: ${attackPower}`);
  console.log(`Золото: ${gold}`);
}

// Завдання 5. Бій із монстром
function fightMonster() {
  let monsterHealth = 60;
  const monsterDamage = 10;
  let round = 1;

  console.log("\nНа вас напав монстр!");

  while (playerHealth > 0 && monsterHealth > 0) {
    console.log(`\n--- Раунд ${round} ---`);

    // Атака гравця
    monsterHealth -= attackPower;

    if (monsterHealth < 0) {
      monsterHealth = 0;
    }

    console.log("Ви атакували монстра!");

    // Атака монстра
    if (monsterHealth > 0) {
      playerHealth -= monsterDamage;

      if (playerHealth < 0) {
        playerHealth = 0;
      }

      console.log("Монстр атакує у відповідь!");
    }

    console.log(`Ваше здоров'я: ${playerHealth}`);
    console.log(`Здоров'я монстра: ${monsterHealth}`);

    round++;
  }

  if (playerHealth > 0 && monsterHealth === 0) {
    console.log("\nВи перемогли монстра!");
    gold += 30;
    console.log("Ви отримали 30 золота!");
    return true;
  } else {
    console.log("\nВи програли бій!");
    return false;
  }
}

// Завдання 6. Перевірка результату гри
function checkGameResult(completedRooms) {
  if (playerHealth <= 0) {
    console.log("\nВи програли! Гру завершено.");
    isGameRunning = false;
  } else if (completedRooms === rooms.length && isGameRunning) {
    console.log("\nВітаємо! Ви пройшли всі кімнати та перемогли!");
    isGameRunning = false;
  }

  console.log(`\nЗібрано золота: ${gold}`);
}

// Головна функція гри
async function main() {
  playerName = await rl.question("Введіть ім'я героя: ");

  // Перевірка імені
  if (playerName.trim() === "" || playerName.length > 20) {
    console.log("Некоректне ім'я. Використаємо ім'я Герой.");
    playerName = "Герой";
  }

  console.log(`\nВітаємо, ${playerName}!`);
  console.log("Ваша пригода починається!");

  showPlayerInfo();

  let completedRooms = 0;

  // Завдання 3. Проходження кімнат
  for (let i = 0; i < rooms.length && isGameRunning; i++) {
    console.log(`\nВи входите в кімнату: ${rooms[i]}`);

    // Завдання 4. Події в кімнатах
    switch (i) {
      case 0:
        console.log("Ви знайшли пастку!");
        playerHealth -= 15;

        if (playerHealth < 0) {
          playerHealth = 0;
        }

        console.log("Ви втратили 15 здоров'я.");
        break;

      case 1:
        console.log("Починається бій із монстром!");

        if (!fightMonster()) {
          isGameRunning = false;
        }
        break;

      case 2:
        console.log("Ви знайшли скарб!");
        gold += 100;
        console.log("Ви отримали 100 золота!");
        break;

      default:
        console.log("У цій кімнаті нічого не відбувається.");
    }

    if (playerHealth <= 0) {
      isGameRunning = false;
    } else {
      completedRooms++;
      showPlayerInfo();
    }
  }

  checkGameResult(completedRooms);
}

// Запуск гри
main().finally(() => rl.close());
