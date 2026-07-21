const images = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  url: `https://picsum.photos/id/${i * 7 + 10}/400/300`
}));

const Gallery = () => {
  return (
    <section className="flex flex-wrap gap-4 p-4">
      {images.map((img) => (
        <img
          key={img.id}
          src={img.url}
          alt={`Imagen ${img.id}`}
          className="w-60 h-40 object-cover rounded-sm shadow"
        />
      ))}
    </section>
  );
};

export default Gallery;
