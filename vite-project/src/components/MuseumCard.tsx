import { Link } from 'react-router-dom';
import type { Museum } from '../models/museum';

interface MuseumCardProps {
    museum: Museum;
}

function MuseumCard({ museum }: MuseumCardProps) {
    return (
        <article className="museum-card">
            <img
                className="museum-card__image"
                src={`/${museum.image}`}
                alt={museum.name}
            />

            <div className="museum-card__body">
                <h2>{museum.name}</h2>

                <div className="museum-card__meta">
                    <span className="museum-card__city">
                        <span className="museum-card__location-dot" aria-hidden="true" />
                        {museum.city}
                    </span>
                    <span>{museum.domain}</span>
                </div>

                <Link className="museum-card__link" to={`/details/${museum.id}`}>
                    Découvrir
                </Link>
            </div>
        </article>
    );
}

export default MuseumCard; 
