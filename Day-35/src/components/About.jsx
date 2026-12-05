import React, { useEffect } from "react";

const About = () => {
  const newInterval = setInterval(() => {
    
    console.log("Hey i am About.....");
    
  }, 1000);

  useEffect(() => {

    console.log("About is Rendering...");

    return () => {
      clearInterval(newInterval);
      console.log("About is Returning....");
    };

  }, []);
  return <div>About</div>;
};

export default About;
