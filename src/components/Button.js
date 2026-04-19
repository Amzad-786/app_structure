import { TouchableOpacity, Text } from "react-native";

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{ backgroundColor: "blue", padding: 10, borderRadius: 5 }}
    >
      <Text style={{ color: "white", textAlign: "center" }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}