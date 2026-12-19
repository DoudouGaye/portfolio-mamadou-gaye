import { useCallback, useState } from "react";
import "./App.css";
import Loading from "./components/Loading";
import MainContainer from "./components/MainContainer";

const App = () => {
  const [loaded, setLoaded] = useState(false);

  const handleComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <Loading onComplete={handleComplete} />}
      <MainContainer />
    </>
  );
};

export default App;
