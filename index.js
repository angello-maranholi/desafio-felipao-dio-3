class hero {
    constructor(name, age, tipo){
        this.name = name;
        this.age = age;
        this.tipo = tipo;
    }
    
    escrever(){
    let ataque = ''; 
    if (this.tipo === 'mago'){
        ataque = 'magia';
    } else if (this.tipo === 'guerreiro'){
        ataque = 'espada';
    } else if (this.tipo === 'monge'){
        ataque = 'artes marciais';
    } else if (this.tipo === 'ninja'){
        ataque = 'shuriken';
    }
            console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

let heroi1 = new hero('Gandalf', 2019, 'mago');
heroi1.escrever();