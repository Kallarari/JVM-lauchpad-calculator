import style from "./Navbar.module.css";
import githubIcon from "../../assets/github_original_wordmark_logo_icon_146506.ico";
import tiktok from "../../assets/tiktok_logo_icon_153030.ico";
import Whatsapp from "../../assets/whatsapp_logo_icon_153027.ico";
import Noticias from "../../assets/1492532799-16-news_83227.ico";

export default function Navbar() {
  return (
    <nav className={style.navbar}>
      <div className={style.Navinterna}>
            <div className={style.logo}>
            <a href="https://axiosn-oticias.vercel.app/" target="_blank" rel="noopener noreferrer">

                <img src={Noticias} alt="Noticias do mundo tec" />
                <h1>Noticias</h1>
            </a>
      </div>
        <div className={style.socialIcons}>
            <ul>
                <li><a href="https://github.com/ronaldoreemias" target="_blank" rel="noopener noreferrer"><img src={githubIcon} alt="Github" /></a></li>
                <li><a href="https://www.tiktok.com/@axios_fetch?_r=1&_t=ZM-9241pxUkPca" target="_blank" rel="noopener noreferrer"><img src={tiktok} alt="TikTok" /></a></li>
                <li><a href="https://chat.whatsapp.com/FivMCudmv1wENlalqeIth0" target="_blank" rel="noopener noreferrer"><img src={Whatsapp} alt="Whatsapp" /></a></li>
            </ul>
      </div>
      </div>
    </nav>
  );
}
