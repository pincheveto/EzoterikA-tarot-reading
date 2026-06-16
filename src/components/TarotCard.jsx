export default function TarotCard({ card }) {
  return (
    <div className="max-w-sm bg-gray-900 text-white rounded-2xl overflow-hidden shadow-xl border border-purple-500">
      {/* Imagen */}
      <img
        src={card.image}
        alt={card.name}
        className="w-full h-96 object-cover"
      />

      {/* Información */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-center mb-2">{card.name}</h2>

        <div className="mb-3">
          <span className="font-semibold">Número:</span> {card.number}
        </div>

        <div className="mb-3">
          <span className="font-semibold">Planeta:</span> {card.planet}
        </div>

        <div className="mb-3">
          <span className="font-semibold">Constelación:</span>{" "}
          {card.constellation}
        </div>

        <div className="mb-3">
          <span className="font-semibold">Respuesta Sí / No:</span>
          <span
            className={`ml-2 font-bold ${
              card.yesNo === "Sí" ? "text-green-400" : "text-red-400"
            }`}
          >
            {card.yesNo}
          </span>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Significado</h3>

          <p className="text-gray-300">{card.meaning}</p>
        </div>
      </div>
    </div>
  );
}
