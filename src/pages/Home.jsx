import {
  Card,
  CardHeaderWithImage,
  CardBody,
  CardFooter
} from "../components/cards";
import { Counter } from "../components/counter/Counter";
import { useSearch } from "../context/SearchContext";

const items = [
  {
    id: 1,
    title: "Esto es una descripción",
    text: "Lorem Ipsum",
    imgUrl: "https://picsum.photos/id/40/200/300"
  },
  {
    id: 2,
    title: "Segunda tarjeta",
    text: "Dolor sit amet",
    imgUrl: "https://picsum.photos/id/41/200/300"
  },
  {
    id: 3,
    title: "Tercera tarjeta",
    text: "Consectetur adipiscing",
    imgUrl: "https://picsum.photos/id/42/200/300"
  }
];

const Home = () => {
  const { query } = useSearch();

  const filteredItems = items.filter((item) => {
    const search = query.trim().toLowerCase();
    if (!search) return true;
    return (
      item.title.toLowerCase().includes(search) ||
      item.text.toLowerCase().includes(search)
    );
  });

  return (
    <>
      <section className="flex flex-wrap gap-4 p-4">
        {filteredItems.length === 0 && (
          <p>No hay resultados para "{query}"</p>
        )}
        {filteredItems.map((item) => (
          <Card key={item.id}>
            <CardHeaderWithImage
              imgUrl={item.imgUrl}
              altText={item.title}
            />
            <CardBody>
              <strong>{item.title}</strong>
              <br />
              <p>{item.text}</p>
            </CardBody>
            <CardFooter>
              Voila
            </CardFooter>
          </Card>
        ))}
      </section>
      <section className="flex flex-wrap gap-4 p-4">
        <Counter />
        <Counter />
        <Counter />
        <Counter />
        <Counter />
        <Counter />
      </section>
    </>
  );
};

export default Home;
