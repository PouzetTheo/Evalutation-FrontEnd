import { useEffect, useState } from 'react';
import MuseumCard from '../components/MuseumCard';
import { getMuseums } from '../Api/museumApi';
import type { Museum } from '../models/museum';

function HomePage() {
    const [museums, setMuseums] = useState<Museum[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        async function loadMuseums() {
            try {
                const data = await getMuseums();
                setMuseums(data);
            } finally {
                setLoading(false);
            }
        }

        loadMuseums();
    }, []);

    const filteredMuseums = museums.filter(
        (museum) =>
            museum.name.toLowerCase().includes(search.toLowerCase()) ||
            museum.city.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <main className="museum-shell">
                <div className="state-message">Chargement des informations...</div>
            </main>
        );
    }

    return (
        <main className="museum-shell">
            <header className="page-header">
                <span className="eyebrow">Collections & patrimoine</span>
                <h1>Musées à découvrir</h1>
                <p>
                    Explorez des lieux culturels d’exception, des expositions
                    remarquables et des trésors du patrimoine à travers la France.
                </p>

                <label className="search-shell" aria-label="Rechercher un musée">
                    <span className="search-icon" aria-hidden="true" />
                    <input
                        type="text"
                        placeholder="Rechercher un musée ou une ville..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </label>
            </header>

            {filteredMuseums.length > 0 ? (
                <section className="museum-grid" aria-label="Liste des musées">
                    {filteredMuseums.map((museum) => (
                        <MuseumCard
                            key={museum.id}
                            museum={museum}
                        />
                    ))}
                </section>
            ) : (
                <p className="state-message">Aucun musée trouvé pour cette recherche.</p>
            )}
        </main>
    );
}

export default HomePage;