function LocationCard({ title, image }) {
  return (
    <div>
      <img src={image} alt={title} />
      <h3>{title}</h3>
    </div>
  );
}

export default LocationCard; // ← これを追加！