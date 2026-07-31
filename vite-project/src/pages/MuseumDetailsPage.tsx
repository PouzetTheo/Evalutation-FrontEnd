import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMuseumById } from '../Api/museumApi';
import type { Museum } from '../models/museum';

function MuseumDetailsPage() {
    const { id } = useParams();

    const [museum, setMuseum] = useState<Museum | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadMuseum() {
            if (!id) {
                return;
            }

            try {
                const data = await getMuseumById(id);
                setMuseum(data);
            } finally {
                setLoading(false);
            }
        }

        loadMuseum();
    }, [id]);

    if (loading) {
        return <p>Chargement des infos...</p>;
    }

    if (!museum) {
        return <p>Musée introuvable.</p>;
    }

    return (
        <main>
            <img src={`/${museum.image}`} alt={museum.name}/>
            <h1>{museum.name}</h1>

            <p>{museum.description}</p>

            <p>
                Ville : {museum.city}
            </p>

            <p>
                Adresse : {museum.address}
            </p>
            {museum.accessibilityGuide && (
                <>
                    <h2>Guide d'accessibilité</h2>

                    <p>
                        <strong>Accès :</strong>{' '}
                        {museum.accessibilityGuide.access}
                    </p>

                    <p>
                        <strong>Conditions d'accueil :</strong>{' '}
                        {museum.accessibilityGuide.receptionConditions}
                    </p>

                    <h3>Équipements adaptés</h3>

                    <ul>
                        {museum.accessibilityGuide.adaptedEquipment.map(
                            (equipment) => (
                                <li key={equipment}>{equipment}</li>
                            )
                        )}
                    </ul>
                </>
            )}

            <h2>Expositions</h2>

            {museum.exhibitions && museum.exhibitions.length > 0 ? (
                <ul>
                    {museum.exhibitions.map((exhibition) => (
                        <li key={exhibition.id}>
                            <h3>{exhibition.title}</h3>

                            <p>{exhibition.shortDescription}</p>

                            <p>
                                Thème : {exhibition.theme}
                            </p>

                            <p>
                                Type : {exhibition.type}
                            </p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Aucune expo disponible.</p>
            )}
        </main>
    );
}

export default MuseumDetailsPage;