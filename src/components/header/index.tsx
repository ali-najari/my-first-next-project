import Link from "next/link";
import style from "./style.module.scss"

const Header = () =>{
    return (
        <div className={style.header}>
            <div className={style.headerLinks}>
                <Link href={"/"}>Home</Link>
                <Link href={"/taskmanager"}>Task Manager</Link>
                <Link href={"/login"}>Login</Link>
            </div>
        </div>
    )

}

export default Header;