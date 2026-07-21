import { Outlet } from "react-router-dom";
import Nav from "../components/nav/Nav";

const links = [
  {
    text: "Home",
    href: "/",
    classNames: []
  },
  {
    text: "Galería",
    href: "/galeria",
    classNames: []
  }
];

const RootLayout = () => {
  return (
    <>
      <header>
        <div>
          <h1>Brand Name</h1>
          <Nav links={links} />
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        Todos los derechos Resevados 2026
      </footer>
    </>
  );
};

export default RootLayout;
