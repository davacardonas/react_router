import { Link } from "react-router-dom";

const NavLink = (
    {
        text,
        href,
        classNames
    }
)=>{
    return (
        <li>
            <Link to={href} className={["navlink", ...classNames].join(' ')} >
                {text}
            </Link>
        </li>
    );
};

export default NavLink;