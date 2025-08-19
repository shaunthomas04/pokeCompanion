// function to send query to model
export async function queryLlm(query) {
  const response = await fetch(
    `https://api-gwp5jho3na-uc.a.run.app/query_llm/${query}`
  );
  if (!response.ok) {
    console.log("error:", response);
    return null;
  }
  const data = await response.json();
  console.log(data);
  return data;
}

// function to send query to model
export async function queryPokemon(query) {
  const response = await fetch(
    `https://api-gwp5jho3na-uc.a.run.app/query_pokemon/${query}`
  );
  if (response == null) {
    console.log("error:", response);
    return null;
  }
  const data = await response.json();
  console.log(data);
  return data;
}
