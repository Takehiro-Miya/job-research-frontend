import Header from "./components/Header";
import PostPage from "./pages/PostPage";

import SearchPage from "./pages/SearchPage";

export default function App(){
  const isPostPage=window.location.pathname==="/post";

  return(
    <>
    <Header currentPage={isPostPage?"post":"search"}></Header>
    {isPostPage? <PostPage/>:<SearchPage/>}
    </>
  );
}