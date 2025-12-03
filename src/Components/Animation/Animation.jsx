import { useEffect, useState } from "react";
import Lottie from "lottie-react";

export default function Animation() {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch("/robotAnimation.json")
      .then((res) => res.json())
      .then((data) => {
        console.log("Loaded JSON:", data);
        setAnimationData(data);
      })
      .catch((err) => console.error("Error loading animation", err));
  }, []);

  if (!animationData) return <p>Loading...</p>;

  return (
    <Lottie
      animationData={animationData}
      loop={true}
      autoplay={true}
      style={{ height: 300, width: 300 }}
    />
  );
}
