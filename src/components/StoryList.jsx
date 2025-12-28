export default function StoryList({ stories, onSelect }) {
  return (
    <div style={{
      display: "flex",
      overflowX: "auto",
      padding: "10px",
      gap: "10px"
    }}>
      {stories.map((story, index) => (
        <img
          key={story.id}
          src={story.image}
          onClick={() => onSelect(index)}
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            border: "2px solid white",
            cursor: "pointer"
          }}
        />
      ))}
    </div>
  );
}
