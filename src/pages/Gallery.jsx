function Gallery() {
  const photos = [
    "Bar Interior",
    "Cocktail Night",
    "Live DJ",
    "Signature Drinks",
    "Late Night",
    "Friends & Vibes",
  ];

  return (
    <main className="page">
      <div className="page-header">
        <p>INSIDE NOIR</p>
        <h1>Gallery</h1>
      </div>

      <div className="gallery">
        {photos.map((photo, index) => (
          <div className="gallery-card" key={index}>
            <span>{photo}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Gallery;