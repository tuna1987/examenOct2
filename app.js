const prompt = require('prompt-sync')();        
while (true) {                                           
    let input = prompt('Pokémon (o "salir"): ').toLowerCase().trim();  
    if (input === 'salir') { break; }                    
 
    fetch('https://pokeapi.co/api/v2/pokemon/'+ input)                                   
        .then(res => {                                   
            if (!res.ok) throw new Error(`404: ${input} no existe.`); // 
            return res.json();                           
        })
        .then(data => {                                  
            const { name, height, types } = data;        
            const type = types[0].type.name;             
            console.log(`\n✅ ${name.toUpperCase()} (H:${height}, T:${type})\n`);
        })
        .catch(err => console.error(`\n❌ Error: ${err.message}\n`)); 
}