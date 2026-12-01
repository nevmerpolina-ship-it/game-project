
const readline = require("node:readline/promises");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Базовий клас Character
class Character {
  #name;
  #health;
  #attackPower;

  constructor(name, health, attackPower) {
    if (new.target === Character) {
      throw new Error("Character — базовий клас");
    }

    this.#name = name;
    this.#health = health;
    this.#attackPower = attackPower;
  }

  get name() {
    return this.#name;
  }

  get health() {
    return this.#health;
  }

  get attackPower() {
    return this.#attackPower;
  }

  get isAlive() {
    return this.#health > 0;
  }

  takeDamage(damage) {
    this.#health -= damage;

    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  attack(target) {
    target.takeDamage(this.#attackPower);
  }

  showInfo() {
    console.log(`Ім'я: ${this.#name}`);
    console.log(`Здоров'я: ${this.#health}`);
    console.log(`Сила атаки: ${this.#attackPower}`);
  }
}

// Клас Player успадковує Character
class Player extends Character {
  #gold;

  constructor(name) {
    super(name, 100, 20);
    this.#gold = 0;
  }

  get gold() {
    return this.#gold;
  }

  addGold(amount) {
    this.#gold += amount;
  }

  attack(target) {
    console.log("Ви атакували монстра!");
    super.attack(target);
  }

  showInfo() {
    console.log("\n--- Характеристики героя ---");
    super.showInfo();
    console.log(`Золото: ${this.#gold}`);
  }
}

// Клас Monster успадковує Character
class Monster extends Character {
  constructor() {
    super("Монстр", 60, 10);
  }

  attack(target) {
    console.log("Монстр атакує у відповідь!");
    super.attack(target);
  }

  showInfo() {
    console.log(`Здоров'я монстра: ${this.health}`);
  }
}

// Клас Game керує ігровим процесом
class Game {
  constructor(player) {
    this.player = player;
    this.rooms = [
      "Темний коридор",
      "Кімната монстра",
      "Скарбниця"
    ];
    this.isGameRunning = true;
    this.completedRooms = 0;
  }

  async start() {
    console.log(`\nВітаємо, ${this.player.name}!`);
    console.log("Ваша пригода починається!");

    this.player.showInfo();

    for (
      let i = 0;
      i < this.rooms.length && this.isGameRunning;
      i++
    ) {
      console.log(`\nВи входите в кімнату: ${this.rooms[i]}`);

      switch (i) {
        case 0:
          this.trapRoom();
          break;

        case 1:
          this.monsterRoom();
          break;

        case 2:
          this.treasureRoom();
          break;

        default:
          console.log("У цій кімнаті нічого не відбувається.");
      }

      if (!this.player.isAlive) {
        this.isGameRunning = false;
      } else {
        this.completedRooms++;
        this.player.showInfo();
      }
    }

    this.checkGameResult();
  }

  trapRoom() {
    console.log("Ви знайшли пастку!");

    this.player.takeDamage(15);

    console.log("Ви втратили 15 здоров'я.");
  }

  monsterRoom() {
    console.log("Починається бій із монстром!");

    const monster = new Monster();

    console.log("\nНа вас напав монстр!");

    let round = 1;

    while (this.player.isAlive && monster.isAlive) {
      console.log(`\n--- Раунд ${round} ---`);

      this.player.attack(monster);
      monster.showInfo();

      if (monster.isAlive) {
        monster.attack(this.player);
      }

      console.log(`Ваше здоров'я: ${this.player.health}`);
      monster.showInfo();

      round++;
    }

    if (this.player.isAlive && !monster.isAlive) {
      console.log("\nВи перемогли монстра!");
      this.player.addGold(30);
      console.log("Ви отримали 30 золота!");
    } else {
      console.log("\nВи програли бій!");
      this.isGameRunning = false;
    }
  }

  treasureRoom() {
    console.log("Ви знайшли скарб!");

    this.player.addGold(100);

    console.log("Ви отримали 100 золота!");
  }

  checkGameResult() {
    if (!this.player.isAlive) {
      console.log("\nВи програли! Гру завершено.");
    } else if (
      this.completedRooms === this.rooms.length &&
      this.isGameRunning
    ) {
      console.log("\nВітаємо! Ви пройшли всі кімнати та перемогли!");
    }

    console.log(`\nЗібрано золота: ${this.player.gold}`);
  }
}

// Запуск гри
async function main() {
  let playerName = await rl.question("Введіть ім'я героя: ");

  if (playerName.trim() === "" || playerName.length > 20) {
    console.log("Некоректне ім'я. Використаємо ім'я Герой.");
    playerName = "Герой";
  }

  const player = new Player(playerName);
  const game = new Game(player);

  await game.start();
}

main().catch((error) => {
  console.error("Помилка гри:", error);
}).finally(() => {
  rl.close();
});
