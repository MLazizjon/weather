import { SidebarSection, Item, Title } from "./SideBar.styles";

const cities = [
  { label: "Samarkand", api: "Samarkand" },
  { label: "Tashkent", api: "Tashkent" },
  { label: "Andijan", api: "Andijan" },
  { label: "Bukhara", api: "Bukhara" },
  { label: "Fergana", api: "Fergana" },
  { label: "Namangan", api: "Namangan" },
  { label: "Jizzakh", api: "Jizzakh" },
  { label: "Navoi", api: "Navoi" },
  { label: "Guliston", api: "Guliston" },
  { label: "Termez", api: "Termez" },
  { label: "Qashqadarya", api: "qashqadaryo" },
  { label: "Urgench", api: "Urgench" },
];

const SideBar = ({ setCity, open, close }) => {
  return (
    <SidebarSection open={open}>
      <Title>🌤 Weather</Title>
      <div className="boxs">
        {cities.map((c) => (
          <Item
            key={c.label}
            onClick={() => {
              setCity(c.api);
              close();
            }}
          >
            {c.label}
          </Item>
        ))}
      </div>
    </SidebarSection>
  );
};

export default SideBar;
