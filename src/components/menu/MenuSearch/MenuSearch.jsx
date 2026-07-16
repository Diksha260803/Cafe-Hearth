import InputField from "../../forms/InputField/InputField"

function MenuSearch({ value, onChange }) {
  return <InputField label="Search the menu" name="menuSearch" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Coffee, burger, brownie..." />
}

export default MenuSearch
