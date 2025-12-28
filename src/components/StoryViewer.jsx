import { useEffect } from "react";

export default function StoryViewer({
  stories,
  currentIndex,
  setCurrentIndex,
  onClose
}) {

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentIndex < stories.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onClose();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  const handleClick = (e) => {
    const screenWidth = window.innerWidth;

    if (e.clientX < screenWidth / 2) {
      // Left tap
      setCurrentIndex(Math.max(0, currentIndex - 1));
    } else {
      // Right tap
      if (currentIndex < stories.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onClose();
      }
    }
  };
  if (!stories[currentIndex]) {
  return <div style={{ color: "white" }}>Loading...</div>;
}

  return (
    <div
      onClick={handleClick}
      style={{
        position: "fixed",
        inset: 0,
        background: "black"
      }}
    >
      <img
        src={stories[currentIndex].image}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "opacity 0.3s"
        }}
      />
    </div>
  );
}
