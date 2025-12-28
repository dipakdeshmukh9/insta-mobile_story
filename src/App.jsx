import { useState } from "react";
import stories from "./data/stories.json";
import StoryList from "./components/StoryList";
import StoryViewer from "./components/StoryViewer";

function App() {
  const [currentStory, setCurrentStory] = useState(null);

  return (
    <>
      <StoryList
        stories={stories}
        onSelect={(index) => setCurrentStory(index)}
      />

      {currentStory !== null && (
        <StoryViewer
          stories={stories}
          currentIndex={currentStory}
          setCurrentIndex={setCurrentStory}
          onClose={() => setCurrentStory(null)}
        />
      )}
    </>
  );
}

export default App;
