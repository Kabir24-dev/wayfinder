import InfoScreen from "../../../components/InfoScreen";

export default function Help() {
  return (
    <InfoScreen
      title="Help"
      lines={[
        "Tap a department on the Dashboard to filter employees.",
        "Tap a person to see their details.",
        "Use the menu button to open Settings or log out.",
      ]}
    />
  );
}