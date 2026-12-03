import { question } from "readline-sync";

type Supplies = {
    cups: number;
    ice: number;
    lemons: number;
    sugar: number;
};

class LemonadeStand {
    cash = 100;

    inventory: Supplies = {
        cups: 0,
        ice: 0,
        lemons: 0,
        sugar: 0
    };

    readonly recipe: Supplies = {
        cups: 1,
        ice: 2,
        lemons: 1,
        sugar: 1
    };

    readonly price = 2;

    // stand.buySupplies("lemons", 10, 0.30);
    // stand.buySupplies("sugar", 10, 0.30);
    buySupplies(item: keyof Supplies, quantity: number, price: number): void {
        const cost = quantity * price;

        if (!Number.isInteger(quantity) || quantity < 0 || cost > this.cash) {
            console.log("Invalid purchase");
            return;
        }

        this.cash -= cost;
        this.inventory[item] += quantity;
    }


    sellLemonade(temperature: number): number {
        const demand = Math.max(0, temperature - 15);

        const sold = Math.min(
            demand,
            Math.floor(this.inventory.cups / this.recipe.cups),
            Math.floor(this.inventory.ice / this.recipe.ice),
            Math.floor(this.inventory.lemons / this.recipe.lemons),
            Math.floor(this.inventory.sugar / this.recipe.sugar)
        );

        this.inventory.cups -= sold * this.recipe.cups;
        this.inventory.ice -= sold * this.recipe.ice;
        this.inventory.lemons -= sold * this.recipe.lemons;
        this.inventory.sugar -= sold * this.recipe.sugar;

        this.cash += sold * this.price;

        return sold;
    }
}


// const temperature = 20 + Math.floor(Math.random() * 16);

// const prices: Supplies = {
//     cups: 0.10,
//     ice: 0.10,
//     lemons: 0.30,
//     sugar: 0.20
// };

// console.log(`Temperature: ${temperature}°C`);
// console.log("Supply prices:", prices);
const stand = new LemonadeStand();

while (true) {
    const temperature = 20 + Math.floor(Math.random() * 16);

    console.log("Temperature:", temperature);
    console.log("Prices: cups $0.1, ice $0.1, lemons $0.3, sugar $0.2");

    stand.buySupplies("cups", Number(question("Cups: ")), 0.1);
    stand.buySupplies("ice", Number(question("Ice: ")), 0.1);
    stand.buySupplies("lemons", Number(question("Lemons: ")), 0.3);
    stand.buySupplies("sugar", Number(question("Sugar: ")), 0.2);

    console.log("Cups sold:", stand.sellLemonade(temperature));
    console.log("Inventory:", stand.inventory);
    console.log("Cash:", stand.cash);

    if (question("Next day? (y/n): ") !== "y")
        break;
}