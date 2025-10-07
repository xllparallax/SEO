import { useSearchParams } from "react-router-dom";
import Home from "./home";
import HomePosts from "./posts";

export default function Posts() {
  const [params] = useSearchParams();
  const homeParam = params.get("home");

  return (
    <div className="h-full p-4 space-y-4">
      {homeParam && <Home />}
      {!homeParam && <HomePosts />}
    </div>
  );
}
