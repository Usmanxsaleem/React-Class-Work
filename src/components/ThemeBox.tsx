type ThemeBoxProps = {
  name: string;
  color: string;
  onClick: () => void;
};

function ThemeBox({ name, color, onClick }: ThemeBoxProps) {
  return (
    <div
      onClick={onClick}
      className="p-4 text-white rounded shadow"
      style={{
        backgroundColor: color,
        cursor: "pointer",
        width: "200px",
        textAlign: "center"
      }}
    >
      {name}
    </div>
  );
}

export default ThemeBox;
