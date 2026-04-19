import { View, Text, TextInput, Button } from 'react-native';
// import CustomButton from '../../components/CustomButton'; // Reusable component

export default function LoginScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Login to Your Account</Text>
      <TextInput placeholder="Email" />
      {/* <CustomButton title="Login" onPress={() => {}} /> */}
    </View>
  );
}