export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1544025162-d76694265947",
    "https://images.unsplash.com/photo-1551887373-4c923f30e7ae",
    "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    "https://images.unsplash.com/photo-1551918120-9739cb430c6f",
  ];

  return (
    <div className="pt-24 max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Gallery</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            className="rounded-xl shadow-lg hover:scale-105 transition"
          />
        ))}
      </div>
    </div>
  );
}
