//Feature 3: interactive ingredient checklist component (tap an ingredient to tick/untick)
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../styles/theme";

//shape of one ingredient item
type Ingredient = { name: string; amount: number; unit: string } | string;

//props: ingredients list and scale (1 = original servings; changed in Step 11)
export default function IngredientChecklist({
  ingredients,
  scale = 1,
}: {
  ingredients: Ingredient[];
  scale?: number;
}) {
  //state/var tracking which ingredients are ticked: { "pork ribs": true }
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});

  //tick or untick one ingredient by its name
  function toggleItem(name: string) {
    setChecked((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  //count how many ingredients are currently ticked
  const checkedCount = ingredients.filter((item) =>
    typeof item === "string" ? checked[item] : checked[item.name]
  ).length;

  //format ingredient text and multiply amount by scale (rounded to 1 decimal place)
  function getText(item: Ingredient) {
    if (typeof item === "string") return item;
    const amount = Math.round(item.amount * scale * 10) / 10;
    return `${amount} ${item.unit} ${item.name}`;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.feature}>Feature 3: Ingredient checklist (tap to tick)</Text>
      <Text style={styles.progress}>
        {checkedCount} of {ingredients.length} ingredients ready
      </Text>

      {ingredients.map((item) => {
        const itemKey = typeof item === "string" ? item : item.name;
        const isChecked = !!checked[itemKey];
        return (
          <TouchableOpacity
            key={itemKey}
            style={styles.row}
            onPress={() => toggleItem(itemKey)}
          >
            <View style={[styles.box, isChecked && styles.boxChecked]}>
              {isChecked && <Text style={styles.tick}>✓</Text>}
            </View>
            <Text style={[styles.text, isChecked && styles.textChecked]}>
              {getText(item)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

//external styling
const styles = StyleSheet.create({
  container: { marginTop: 4 },
  feature: { fontSize: 12, color: COLORS.grey, marginBottom: 4 },
  progress: { fontSize: 14, color: COLORS.success, fontWeight: "bold", marginBottom: 6 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 6 },
  box: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: COLORS.grey,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  boxChecked: { backgroundColor: COLORS.success, borderColor: COLORS.success },
  tick: { color: "white", fontWeight: "bold" },
  text: { fontSize: 15, color: COLORS.dark },
  textChecked: { textDecorationLine: "line-through", color: COLORS.grey },
});