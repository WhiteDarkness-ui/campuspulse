import React, { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { httpsCallable } from "firebase/functions";
import { functions } from "../firebase";

export default function Timeline() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const load = async () => {
      const fn = httpsCallable(functions, "getTimeline");
      const res = await fn();
      setEvents(res.data);
    };
    load();
  }, []);

  return (
    <ScrollView>
      {events.map(e => (
        <View key={e.id} style={{ padding: 10 }}>
          <Text>{e.title}</Text>
          {e.conflict && <Text style={{ color: "red" }}>CONFLICT</Text>}
        </View>
      ))}
    </ScrollView>
  );
}
