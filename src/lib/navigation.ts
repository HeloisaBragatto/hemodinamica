interface NavigationProps {
  name: string;
  href: string;
  subitem?: [
    {
      name: string;
      href: string;
    }
  ];
}

const navigation: NavigationProps[] = [
  {
    name: "Agenda",
    href: "/#agenda",
  },
  {
    name: "Procedimentos",
    href: "/#procedimento",
  },
];

export default navigation;
