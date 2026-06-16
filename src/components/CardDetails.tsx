import { Link, useParams } from "react-router";
import Navbar from "./layout/Navbar";
import { useEffect, useState } from "react";
import * as Scry from "scryfall-sdk";

export default function CardDetails() {
  let { id } = useParams();
  const [cardData, setCardData] = useState<any>({});
  const [prints, setPrints] = useState<any[]>([]);

  const fetchData = async (id: string | undefined) => {
    const idCard: string = id ?? "";
    const card = await Scry.Cards.byId(idCard);
    const printings = await card.getPrints();
    setPrints(printings);
    setCardData(card);
    console.log(card);
    console.log(printings);
  };
  const handlePrintChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedPrintId = event.target.value;
    const card = await Scry.Cards.byId(selectedPrintId);
    setCardData(card);
  };
  useEffect(() => {
    fetchData(id);
  }, []);
  return (
    <>
      <Navbar />
      <div className="mx-4">
        {cardData && (
          <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row">
              <div className="hover-3d">
                {/* content */}
                <figure className="w-90 rounded-xl">
                  <img src={cardData.image_uris?.normal} alt={cardData.name} />
                </figure>
                {/* 8 empty divs needed for the 3D effect */}
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div className="mt-8">
                  {prints.length > 0 && (
                    <select
                    defaultValue="Selecciona una versión"
                    className="select select-primary"
                    onChange={handlePrintChange}
                  >
                    <option disabled>Selecciona una versión</option>
                    {prints.map((print) => (
                      <option key={print.id} value={print.id}>
                        {print.set_name}
                      </option>
                    ))}
                  </select>
                  )}
                </div>
              </div>
              <div>
                <h1 className="text-5xl font-bold">{cardData.name}</h1>
                <h2 className="text-2xl my-2 font-semibold">
                  {cardData.type_line}
                </h2>
                <p className="py-6 w-100">{cardData.oracle_text}</p>
                <div className="card-actions justify-end">
                  <Link to="/card-search" className="btn btn-primary">
                    {`<- Volver al buscador`}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
