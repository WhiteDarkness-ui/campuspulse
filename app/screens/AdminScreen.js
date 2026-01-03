import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function Admin() {
  const [title, setTitle] = useState("");

  const create = async () => {
    await addDoc(collection(db, "events"), {
      title,
      department: "Computer Science",
      start_time: Timestamp.now(),
      end_time: Timestamp.now(),
      type: "event"
    });
  };

  return (
    <View>
      <TextInput placeholder="Event title" onChangeText={setTitle} />
      <Button title="Add Event" onPress={create} />
    </View>
  );
}
