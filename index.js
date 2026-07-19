class adventureHero {
    constructor (name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

    attack() {
        let attackType = ''

         if(this.type === 'mago'){
            attackType = 'magia'
         } else if(this.type === 'guerreiro'){
            attackType = 'espada'
         } else if(this.type === 'monge'){
            attackType = 'artes marciais'
         } else if(this.type === 'ninja'){
            attackType = 'shuriken'
         }

        return `o ${this.type} atacou usando ${attackType}`
    }
}

const magicHero = new adventureHero('Fern', 22, 'mago')
const warriorHero = new adventureHero('Aizen', 40, 'guerreiro')
const ninjaHero = new adventureHero('Shoko', 19, 'ninja')
const monkHero = new adventureHero('Lutero', 37, 'monge')


console.log(magicHero.attack())
console.log(warriorHero.attack())
console.log(ninjaHero.attack())
console.log(monkHero.attack())

