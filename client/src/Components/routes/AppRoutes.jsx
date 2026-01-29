import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import {
  LoginPage,
  SignUp,
  ProductInfo,
  UserPosts,
  CreatePost,
  Header,
  Home,
  MarketPlace,
  MyProfile,
  Notification,
  Profile,
  Reels,
  UploadPost,
  UploadStory,
  UserProfile,
} from "./";

function AppRoutes() {

  return (
    <>
       <Header />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/" element={ <Home /> } />
        <Route path="/reels" element={ <Reels /> } />
        <Route path="/profile" element={ <Profile /> } />
        <Route path="/createpost" element={ <CreatePost /> } />
        <Route path="/uploadpost" element={ <UploadPost /> } />
        <Route path="/myprofile" element={ <MyProfile /> } />
        <Route path="/productinfo" element={ <ProductInfo /> } />
        <Route path="/uploadstory" element={ <UploadStory /> } />
        <Route path="/marketplace" element={ <MarketPlace /> } />
        <Route path="/userprofile" element={ <UserProfile /> } />
        <Route path="/notification" element={ <Notification />} />
      </Routes>
    </>
  );
        
}
