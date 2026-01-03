import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function Onboarding({ navigation }) {
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState("");

  const save = async () => {
    await setDoc(doc(db, "users", auth.currentUser.uid), {
      department,
      level,
      courses: []
    });
    navigation.navigate("Timeline");
  };

  return (
    <View>
      <TextInput placeholder="Department" onChangeText={setDepartment} />
      <TextInput placeholder="Level" onChangeText={setLevel} />
      <Button title="Continue" onPress={save} />
    </View>
  );
}
