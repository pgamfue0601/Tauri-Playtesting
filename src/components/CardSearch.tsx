import * as Scry from "scryfall-sdk";
import Navbar from "./layout/Navbar";
import { useState } from "react";
import { Link } from "react-router";

export default function CardSearch() {
  const [cards, setCards] = useState<object[]>([]);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const toggleCardFace = (cardId: string) => {
    setFlippedCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    if (cards.length > 0) {
      setCards([]);
    }
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const cardName = formData.get("card-name") as string;
    const searchResults = await Scry.Cards.search(`name:${cardName}`).on(
      "data",
      (card) => {
        setCards((prevCards) => [...prevCards, card]);
        console.log(card);
      },
    );
  };
  return (
    <>
      <Navbar />
      <main className="mx-5 my-5">
        <h1 className="text-4xl font-bold mb-4">Buscador de cartas MTG</h1>
        <div className="flex items-center justify-center mt-2">
          <form
            className="flex flex-col items-center gap-2"
            onSubmit={handleSubmit}
            method="post"
          >
            <label htmlFor="card-name">Nombre de la carta:</label>
            <input
              type="text"
              id="card-name"
              name="card-name"
              className="input"
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary mt-2">
              Buscar
            </button>
          </form>
        </div>
        <div className="mt-4">
          {cards.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
              {cards.map((card: any) => (
                <Link to={`/card-details/${card.id}`}>
                  <div className="hover-3d">
                  <figure className="w-60">
                    {card.card_faces.length > 1 ? (
                      <>
                        <img
                          className="rounded-xl"
                          src={card.card_faces[0].image_uris?.normal}
                          alt={card.name}
                        />
                      </>
                    ) : (
                      <img
                        className="rounded-xl"
                        src={card.image_uris?.normal}
                        alt={card.name}
                      />
                    )}
                  </figure>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <figcaption className="text-center mt-3 mb-5 w-60 text-sm">
                    {card.name} — {card.set_name}
                    <p>{card.prices?.eur ? `${card.prices.eur}€` : ""}</p>
                  </figcaption>
                </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
