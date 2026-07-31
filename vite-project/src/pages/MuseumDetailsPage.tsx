import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import { getMuseumById } from '../Api/museumApi';
import type { Museum } from '../models/museum';

function MuseumDetailsPage() {
    const { id } = useParams();

    const [museum, setMuseum] = useState<Museum | null>(null);
    const [loading, setLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        async function loadMuseum() {
            if (!id) {
                setLoading(false);
                setHasError(true);
                return;
            }

            try {
                const data = await getMuseumById(id);
                setMuseum(data);
            } catch {
                setHasError(true);
            } finally {
                setLoading(false);
            }
        }

        loadMuseum();
    }, [id]);

    if (loading) {
        return (
            <main className="museum-shell">
                <div className="state-message">Chargement...</div>
            </main>
        );
    }

    if (hasError || !museum) {
        return (
            <main className="museum-shell">
                <div className="state-message">Musée introuvable.</div>
            </main>
        );
    }

    const position: LatLngExpression = [
        museum.location.latitude,
        museum.location.longitude,
    ];

    return (
        <main className="detail-page">
            <section className="museum-hero">
                <img
                    className="museum-hero__image"
                    src={`/${museum.image}`}
                    alt={museum.name}
                />

                <div className="museum-hero__content">
                    <span className="eyebrow">{museum.domain}</span>
                    <h1>{museum.name}</h1>
                    <p className="museum-summary">{museum.description}</p>

                    <div className="badge-list">
                        <span className="badge">{museum.city}</span>
                        <span className="badge">{museum.openingHours}</span>
                        <span className="badge">{museum.prices}</span>
                    </div>
                </div>
            </section>

            <div className="detail-layout">
                <section className="detail-panel">
                    <h2>Informations</h2>

                    <div className="meta-list">
                        <div className="meta-item">
                            <strong>Ville</strong>
                            <span>{museum.city}</span>
                        </div>

                        <div className="meta-item">
                            <strong>Adresse</strong>
                            <span>{museum.address}</span>
                        </div>

                        <div className="meta-item">
                            <strong>Horaires</strong>
                            <span>{museum.openingHours}</span>
                        </div>

                        <div className="meta-item">
                            <strong>Tarifs</strong>
                            <span>{museum.prices}</span>
                        </div>
                    </div>
                </section>

                <aside className="map-shell">
                    <h2>Localisation</h2>
                    <MapContainer center={position} zoom={15} scrollWheelZoom={false}>
                        <TileLayer
                            attribution="© OpenStreetMap contributors"
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        <Marker position={position}>
                            <Popup>{museum.name}</Popup>
                        </Marker>
                    </MapContainer>
                </aside>
            </div>

            {museum.accessibilityGuide && (
                <section className="detail-section">
                    <h2>Guide d'accessibilité</h2>

                    <ul className="accessibility-list">
                        <li>
                            <strong>Accès :</strong> {museum.accessibilityGuide.access}
                        </li>
                        <li>
                            <strong>Conditions d'accueil :</strong>{' '}
                            {museum.accessibilityGuide.receptionConditions}
                        </li>
                        {museum.accessibilityGuide.adaptedEquipment.map((equipment) => (
                            <li key={equipment}>{equipment}</li>
                        ))}
                    </ul>
                </section>
            )}

            <section className="detail-section">
                <h2>Expositions</h2>

                {museum.exhibitions && museum.exhibitions.length > 0 ? (
                    <ul className="exhibition-list">
                        {museum.exhibitions.map((exhibition) => (
                            <li className="exhibition-card" key={exhibition.id}>
                                <h3>{exhibition.title}</h3>
                                <p>{exhibition.shortDescription}</p>
                                <p>
                                    <strong>Thème :</strong> {exhibition.theme}
                                </p>
                                <p>
                                    <strong>Type :</strong> {exhibition.type}
                                </p>
                                <p>
                                    <strong>Dates :</strong>{' '}
                                    {exhibition.startDate ?? 'Permanent'} - {exhibition.endDate ?? 'Permanent'}
                                </p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucune exposition disponible.</p>
                )}
            </section>
        </main>
    );
}

export default MuseumDetailsPage;