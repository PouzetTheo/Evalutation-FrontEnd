import { useEffect, useState } from 'react';
import MuseumCard from '../components/MuseumCard';
import { getMuseums } from '../Api/museumApi';
import type { Museum } from '../models/museum';

function HomePage() {
    const [museums, setMuseums] = useState<Museum[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadMuseums() {
            try {
                const data = await getMuseums();
                setMuseums(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        loadMuseums();
    }, []);

    if (loading) {
        return <p>Chargement des informations ...</p>;
    }
    return (
        <main>
            <h1>Liste des musées</h1>
            {museums.map((museum) => (
                <MuseumCard
                    key={museum.id}
                    museum={museum}
                />
            ))}
        </main>
    );
}
export default HomePage;

