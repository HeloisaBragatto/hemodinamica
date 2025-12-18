import { AiOutlineMail } from "react-icons/ai";
import { CiClock2, CiLocationOn } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";

export const hemodinamica = {
  name: "Hemodinamica",
  logoAlt: " | Hemodinamica",
  url: "https://hemodinamica.vercel.app/",
  socialMedia: {
    instagram: {
      // icon: <BiLogoInstagramAlt />,
      link: "https://www.instagram.com/",
      user: "",
    },
    facebook: {
      // icon: <FaFacebookF />,
      link: "",
      user: "",
    },
  },
  contact: {
    phone: {
      icon: <FiPhone />,
      number: "(19) 34576-8095",
      link: "",
    },
    email: { icon: <AiOutlineMail />, text: "hemodinamica@unimed.com.br" },
    whatsapp: {
      link: "https://wa.me/11934152668",
      text: "",
    },
  },
  openingHours: { icon: <CiClock2 />, text: "Atendimento 24H" },
  address: {
    icon: <CiLocationOn />,
    link: "https://maps.app.goo.gl/nXj638YrLUrWeiRc7",
    text: "Av. Brasil, 815 - Jardim Sao Paulo, Americana - SP",
    // icon: <FaLocationDot />,
  },
};
