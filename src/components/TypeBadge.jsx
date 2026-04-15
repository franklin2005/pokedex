import { TYPE_TRANSLATIONS } from '../services/pokeApi';

export default function TypeBadge({ type }) {
  const label = TYPE_TRANSLATIONS[type] || type;
  return (
    <span className={`type-badge type-badge--${type}`}>{label}</span>
  );
}
