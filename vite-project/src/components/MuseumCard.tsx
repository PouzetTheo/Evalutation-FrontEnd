import { Link } from 'react-router-dom';
import type { Museum } from '../models/museum';

interface MuseumCardProps {
    museum: Museum;
}

function MuseumCard({ museum }: MuseumCardProps) {
    return (
        <article>
            <img
                src={`/${museum.image}`}
                alt={museum.name} />
            <h2>{museum.name}</h2>

            <p>
                <strong>Ville :</strong> {museum.city}
            </p>

            <Link to={`/details/${museum.id}`}>
                Voir les détail
            </Link>
        </article >
    );
}

export default MuseumCard; 
