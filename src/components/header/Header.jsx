import { useState } from "react";
import { HeaderBox, SuggestList, SuggestItem, Burger } from "./Header.styles";

const cities = [
  "Samarkand", "Tashkent", "Andijan", "Bukhara", "Fergana",
  "Namangan", "Jizzakh", "Navoi", "Guliston", "Termez",
  "Qarshi", "Urgench",
];

const Header = ({ setCity, toggleSidebar }) => {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);

  const filtered = cities.filter((c) =>
    c.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <HeaderBox>
      <Burger onClick={toggleSidebar}>☰</Burger>

      <input
        placeholder="Search city..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setShow(true);
        }}
      />

      {show && value && (
        <SuggestList>
          {filtered.map((city, i) => (
            <SuggestItem
              key={i}
              onClick={() => {
                setCity(city);
                setValue(city);
                setShow(false);
              }}
            >
              {city}
            </SuggestItem>
          ))}
        </SuggestList>
      )}
    </HeaderBox>
  );
};

export default Header;
