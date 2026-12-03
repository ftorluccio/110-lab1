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
}