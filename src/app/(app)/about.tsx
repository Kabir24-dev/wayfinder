import InfoScreen from "../../components/InfoScreen";

export default function About() {
  return (
    <InfoScreen
      title="Wayfinder"
      lines={["A small employee directory.", "Built with React Native and Expo Router."]}
    />
  );
}