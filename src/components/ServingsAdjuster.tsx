import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../styles/theme";

/**
 * Feature 4: Servings Adjuster component.
 * Lets the user increase or decrease servings between MIN (1) and MAX (10);
 * disables and greys out the buttons when a limit is reached.
 */
export default function ServingsAdjuster({
  servings,
  onServingsChange,
}: {
  servings: number;
  onServingsChange: (n: number) => void;
}) {
  const MIN = 1;
  const MAX = 10;

  return (
    <View style={styles.container}>
      <Text style={styles.feature}>Feature 4: Servings adjuster</Text>
      <View style={styles.row}>
        {/* minus button - turns grey and stops at 1 */}
        <TouchableOpacity
          style={[styles.button, servings === MIN && styles.disabled]}
          disabled={servings === MIN}
          onPress={() => onServingsChange(servings - 1)}
        >
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>

        <Text style={styles.number}>
          {servings} {servings === 1 ? "serving" : "servings"}
        </Text>

        {/* plus button - turns grey and stops at 10 */}
        <TouchableOpacity
          style={[styles.button, servings === MAX && styles.disabled]}
          disabled={servings === MAX}
          onPress={() => onServingsChange(servings + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

//external styling
const styles = StyleSheet.create({
  container: { marginTop: 15 },
  feature: { fontSize: 12, color: COLORS.grey, marginBottom: 4 },
  row: { flexDirection: "row", alignItems: "center" },
  button: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: { backgroundColor: COLORS.border },
  buttonText: { fontSize: 22, color: "white", fontWeight: "bold" },
  number: { fontSize: 17, fontWeight: "bold", color: COLORS.dark, marginHorizontal: 16 },
});