const TipOption = ({ percentage, onSelect, isSelected }) => {
  return (
    <button
      onClick={() => onSelect(percentage)}
      className={isSelected ? "tip-btn selected" : "tip-btn"}
    >
      {percentage}%
    </button>
  );
};

export default TipOption;