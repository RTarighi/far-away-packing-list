export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">Start adding some items to your packing list 🚀</p>
    );
  const itemsNum = items.length;
  const packedItemsNum = items.filter((item) => item.packed).length;
  const packedPercent = Math.round((packedItemsNum / itemsNum) * 100);
  return (
    <footer className="stats">
      <em>
        {packedPercent === 100
          ? "You got everything! Ready to go✈️"
          : `💼 You have ${itemsNum} items on your list and you already packed ${packedPercent}%`}
      </em>
    </footer>
  );
}
