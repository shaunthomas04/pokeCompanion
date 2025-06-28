import { useState } from "react";
import "./screens.css"

const energyTypeImages = {
  Colorless: "https://images.pokemontcg.io/energy/colorless.png",
  Grass: "https://images.pokemontcg.io/energy/grass.png",
  Fire: "https://images.pokemontcg.io/energy/fire.png",
  Water: "https://images.pokemontcg.io/energy/water.png",
  Lightning: "https://images.pokemontcg.io/energy/lightning.png",
  Psychic: "https://images.pokemontcg.io/energy/psychic.png",
  Fighting: "https://images.pokemontcg.io/energy/fighting.png",
  Darkness: "https://images.pokemontcg.io/energy/darkness.png",
  Metal: "https://images.pokemontcg.io/energy/metal.png",
  Fairy: "https://images.pokemontcg.io/energy/fairy.png", // older sets
  Dragon: "https://images.pokemontcg.io/energy/dragon.png", // older sets
  Unknown: "https://images.pokemontcg.io/energy/unknown.png", // fallback
};


export default function CardsDisplay({ pokemonJson, currentCardIndex }) {

    // Get the current card data
    const currentCard = pokemonJson.cards[currentCardIndex];

    return (
        <div className="card-display-container">
           
            <a href={currentCard.market.url} target="_blank" rel="noopener noreferrer">
                <img src={currentCard.imageUrl} alt={currentCard.name} style={{height:"260px"}} href="https://example.com"/>
            </a>



            <div style={{width: "100%", textAlign: "center"}}>
                <h1 style={{textAlign: "center", marginTop: "10px", fontSize:"30px"}}>Attacks</h1>

                {
                
                currentCard.attacks.map((attack, index) => (


                    <div key={index}>
                        <h4 style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0px" }}>{attack.name}</h4>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0px", marginTop: "0px" }}>
                            {/* Damage */}
                            <h4 style={{ marginLeft: "10px",  marginTop: "0px",  marginBottom: "0px" }}>
                            Dmg: {attack.damage ? attack.damage : "-"}
                            </h4>

                            {/* Cost */}
                            <div style={{ display: "flex", alignItems: "center", marginLeft: "20px" }}>
                            <h4 style={{ marginRight: "8px", marginTop: "0px", marginBottom: "0px"}}>Cost:</h4>

                            {/* Group energy by type and count */}
                            {(() => {
                                const counts = attack.cost.reduce((acc, type) => {
                                acc[type] = (acc[type] || 0) + 1;
                                return acc;
                                }, {});

                                return Object.entries(counts).map(([type, count]) => (
                                <div
                                    key={type}
                                    style={{
                                    display: "flex",
                                    alignItems: "center",
                                    marginRight: "12px",
                                    }}
                                    title={`${count}x ${type}`}
                                >
                                    {/* Multiplier if more than 1 */}
                                    {count > 1 && (
                                    <span
                                        style={{
                                        marginRight: "4px",
                                        fontWeight: "bold",
                                        fontSize: "14px",
                                        }}
                                    >
                                        {count}x
                                    </span>
                                    )}
                                    {/* Energy Icon Circle */}
                                    <div
                                    style={{
                                        width: "28px",
                                        height: "28px",
                                        borderRadius: "50%",
                                        overflow: "hidden",
                                        border: "1.5px solid #ccc",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}
                                    >
                                    <img
                                        src={energyTypeImages[type] || energyTypeImages.Unknown}
                                        alt={type}
                                        style={{ width: "24px", height: "24px" }}
                                    />
                                    </div>
                                </div>
                                ));
                            })()}
                            </div>
                        </div>
                        </div>




                    // console.log(attack.name, attack.cost, attack.damage, attack.text)

                ))}




            </div>
        </div>
    );




}