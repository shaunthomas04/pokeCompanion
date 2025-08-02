// function to send query to model
export async function queryLlm(query){
    const response = await fetch(`http://127.0.0.1:8000/query_llm/${query}`);
    if(!response.ok){
        console.log("error:", response)
        return null;
    }
    const data = await response.json(); 
    console.log(data);
    return data;
}

// function to send query to model
export async function queryPokemon(query){
    const response = await fetch(`http://127.0.0.1:8000/query_pokemon/${query}`);
    if(response == null){
        console.log("error:", response)
        return null;
    }
    const data = await response.json(); 
    console.log(data);
    return data;
}