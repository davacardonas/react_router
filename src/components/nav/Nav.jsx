import NavLink from "./NavLinks";
import SearchBar from "../search/SearchBar";

const Nav = ({
    links
})=>{
    return (
        <nav className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <ul>
            { (links ?? []).map((o)=> {
                return (<NavLink
                    key={o.text}
                    text={o.text}
                    href={o.href}
                    classNames={o.classNames ?? []} />);
            }) }
          </ul>
          <SearchBar />
        </nav>
    );
}

export default Nav;