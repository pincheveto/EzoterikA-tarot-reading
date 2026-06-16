import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function Home() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCards = async () => {
      try {
        const snapshot = await getDocs(collection(db, "card"));

        const cardsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCards(cardsData);
      } catch (error) {
        console.error("Error al cargar cartas:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCards();
  }, []);

  if (loading) {
    return <h2>Cargando cartas...</h2>;
  }

  if (cards.length === 0) {
    return <h2>No hay cartas disponibles.</h2>;
  }

  const card = cards[0];

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-2xl mx-auto bg-gray-900 rounded-xl p-6 shadow-lg">
        <h1 className="text-4xl font-bold mb-4">{card.name}</h1>

        <p>
          <strong>Número:</strong> {card.number}
        </p>
        <p>
          <strong>Arcano:</strong> {card.Arcane}
        </p>
        <p>
          <strong>Astrología:</strong> {card.astrology}
        </p>
        <p>
          <strong>Respuesta:</strong> {card.siNo}
        </p>

        <hr className="my-4" />

        <h2 className="text-xl font-bold">Significado General</h2>
        <p>{card.generalMeaning}</p>

        <h2 className="text-xl font-bold mt-4">Pasado</h2>
        <p>{card.past}</p>

        <h2 className="text-xl font-bold mt-4">Presente</h2>
        <p>{card.present}</p>

        <h2 className="text-xl font-bold mt-4">Futuro</h2>
        <p>{card.future}</p>
      </div>
    </div>
  );
}
